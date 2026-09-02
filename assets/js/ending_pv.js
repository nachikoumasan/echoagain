/**
 * ending_pv.js — エンディングPVの再生進行を制御する。
 * 読み込み元: contents/ending_pv.html。
 * 依存: ending_pv.html の data 属性付きシーン、音声要素、操作UI。
 * 役割: 音声再生、メッセージ表示、シーン遷移、リプレイ状態を同期する。
 */
(() => {
  "use strict";

  const CONFIG = Object.freeze({
    initialVolume: 0.85,
    audioFadeMs: 3000,
    blogLeadMinutes: 5,
  });
  const TIMELINE = Object.freeze([
    [3000, "scene", "chat"],
    [4200, "typing"],
    [7000, "message", 0],
    [7800, "typing"],
    [13000, "message", 1],
    [13800, "typing"],
    [18000, "message", 2],
    [18800, "typing"],
    [25500, "message", 3],
    [26300, "typing"],
    [29500, "message", 4],
    [31800, "blog-card"],
    [33500, "blackout", true],
    [34500, "scene", "blog"],
    [35700, "blackout", false],
    [46000, "blackout", true],
    [47000, "scene", "clear"],
    [48200, "blackout", false],
    [51000, "clear"],
  ]);
  // メッセージの表示時刻は TIMELINE を正とする。以前は CONFIG 側にも同じ数値が
  // 並んでいて、片方だけ直すと吹き出しの時刻表示がずれる状態だった。
  const messageRevealMs = Object.freeze(
    TIMELINE.filter(([, action]) => action === "message").map(([at]) => at),
  );
  const TIME_FORMAT = Object.freeze({ hour: "2-digit", minute: "2-digit", hour12: false });
  const scenes = new Map(
    [...document.querySelectorAll("[data-scene]")].map((scene) => [scene.dataset.scene, scene]),
  );
  const audio = document.querySelector("[data-ending-audio]");
  const startScreen = document.querySelector("[data-start-screen]");
  const startButton = document.querySelector("[data-start-button]");
  const startError = document.querySelector("[data-start-error]");
  const audioControls = document.querySelector(".audio-controls");
  const muteButton = document.querySelector("[data-mute]");
  const volumeSlider = document.querySelector("[data-volume]");
  const volumeValue = document.querySelector("[data-volume-value]");
  const messageThread = document.querySelector("[data-message-thread]");
  const incomingMessages = [...document.querySelectorAll("[data-message]")];
  const currentTimes = [...document.querySelectorAll("[data-current-time]")];
  const blogPublishedDate = document.querySelector("[data-blog-published-date]");
  const blogPublishedTime = document.querySelector("[data-blog-published-time]");
  const receivedBlogLink = incomingMessages.at(-1)?.querySelector(".message-blog-link");
  const typingIndicator = document.querySelector("[data-typing]");
  const blackout = document.querySelector("[data-blackout]");
  const clearReport = document.querySelector("[data-clear-report]");
  const replayButton = document.querySelector("[data-replay]");
  let started = false;
  let desiredVolume = CONFIG.initialVolume;
  let previousVolume = CONFIG.initialVolume;
  let fadeProgress = 1;
  let sequenceStartedAt = 0;
  const timelineTimers = new Set();
  const later = (callback, delay) => {
    const timer = window.setTimeout(() => {
      timelineTimers.delete(timer);
      callback();
    }, delay);
    timelineTimers.add(timer);
    return timer;
  };
  const clearTimeline = () => {
    timelineTimers.forEach((timer) => window.clearTimeout(timer));
    timelineTimers.clear();
  };
  /* 画面が狭いときは操作パネルをたたんでおき、押したときだけ開く。
     開閉の見た目はCSS（600px以下）で切り替える。 */
  if (audioControls) {
    const panelToggle = document.createElement("button");
    panelToggle.className = "audio-controls-toggle";
    panelToggle.type = "button";
    panelToggle.textContent = "⋯";
    panelToggle.setAttribute("aria-expanded", "false");
    panelToggle.setAttribute("aria-label", "音量とスキップの操作を開く");
    let panelTimer = 0;
    const setPanelOpen = (open) => {
      audioControls.classList.toggle("is-open", open);
      panelToggle.setAttribute("aria-expanded", String(open));
      panelToggle.setAttribute(
        "aria-label",
        open ? "音量とスキップの操作を閉じる" : "音量とスキップの操作を開く",
      );
      window.clearTimeout(panelTimer);
      // 開いたまま5秒さわらなければ、元の丸ボタンに戻す。
      if (open) panelTimer = window.setTimeout(() => setPanelOpen(false), 5000);
    };
    const keepPanelOpen = () => {
      if (audioControls.classList.contains("is-open")) setPanelOpen(true);
    };
    panelToggle.addEventListener("click", () => {
      setPanelOpen(!audioControls.classList.contains("is-open"));
    });
    // パネル内の操作中は閉じない。
    ["pointerdown", "pointermove", "input", "focusin", "keydown"].forEach((type) => {
      audioControls.addEventListener(type, keepPanelOpen);
    });
    // 欄外を触ったら閉じる。
    ["pointerdown", "focusin"].forEach((type) => {
      document.addEventListener(type, (event) => {
        if (!audioControls.classList.contains("is-open")) return;
        if (audioControls.contains(event.target)) return;
        setPanelOpen(false);
      });
    });
    audioControls.prepend(panelToggle);
  }

  const skipButton = document.createElement("button");
  skipButton.className = "replay-button";
  skipButton.type = "button";
  skipButton.textContent = "演出をスキップ";
  skipButton.setAttribute("aria-label", "エンディング演出をスキップして調査完了画面へ進む");
  const formatTime = (date) => date.toLocaleTimeString("ja-JP", TIME_FORMAT);
  const formatDate = (date) => `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  const toLocalDateTime = (date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}T${formatTime(date)}`;
  const setTimeElement = (element, date, text = formatTime(date)) => {
    if (!element) return;
    element.textContent = text;
    element.dateTime = toLocalDateTime(date);
  };
  // 表示していないシーンは opacity:0 と pointer-events:none で伏せているが、
  // それだけではキーボードのフォーカスは素通りしてしまい、開始前でも Tab で
  // クリア画面の「Xに報告する」まで到達して押せてしまう。inert で無効化する。
  const showScene = (name) =>
    scenes.forEach((scene, key) => {
      const active = key === name;
      scene.classList.toggle("show", active);
      scene.inert = !active;
    });
  const revealMessage = (index) => {
    const message = incomingMessages[index];
    if (!message) return;
    typingIndicator.hidden = true;
    message.classList.add("visible");
    window.requestAnimationFrame(() =>
      messageThread.scrollTo({ top: messageThread.scrollHeight, behavior: "smooth" }),
    );
  };
  const showTyping = () => {
    typingIndicator.hidden = false;
    window.requestAnimationFrame(() =>
      messageThread.scrollTo({ top: messageThread.scrollHeight, behavior: "smooth" }),
    );
  };
  const runTimelineAction = ([, action, value]) => {
    if (action === "scene") showScene(value);
    if (action === "typing") showTyping();
    if (action === "message") revealMessage(value);
    if (action === "blackout") blackout.classList.toggle("active", value);
    if (action === "clear") {
      clearReport.classList.add("revealed");
      document.body.classList.add("ending-complete");
      skipButton.remove();
    }
    if (action === "blog-card") {
      receivedBlogLink?.classList.add("auto-pressed");
      receivedBlogLink?.setAttribute("aria-current", "page");
    }
  };
  const updateAudioControls = () => {
    const muted = audio.muted || desiredVolume === 0;
    muteButton.textContent = muted ? "🔇" : desiredVolume < 0.5 ? "🔉" : "🔊";
    muteButton.setAttribute("aria-pressed", String(muted));
    muteButton.setAttribute("aria-label", muted ? "ミュートを解除" : "ミュートにする");
    volumeSlider.value = String(Math.round(desiredVolume * 100));
    volumeValue.value = String(Math.round(desiredVolume * 100));
    volumeValue.textContent = String(Math.round(desiredVolume * 100));
  };
  const fadeAudioIn = (duration) => {
    const startedAt = performance.now();
    fadeProgress = 0;
    audio.volume = 0;
    const step = (now) => {
      fadeProgress = Math.min(1, Math.max(0, (now - startedAt) / duration));
      audio.volume = desiredVolume * fadeProgress;
      if (fadeProgress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const startSequence = () => {
    const startedAt = new Date();
    const publishedDateText = formatDate(startedAt);
    const finalBlogMessageAt = new Date(startedAt.getTime() + messageRevealMs.at(-1));
    const publishedAt = new Date(finalBlogMessageAt.getTime() - CONFIG.blogLeadMinutes * 60 * 1000);
    const publishedOnCurrentDate = new Date(
      startedAt.getFullYear(),
      startedAt.getMonth(),
      startedAt.getDate(),
      publishedAt.getHours(),
      publishedAt.getMinutes(),
    );
    setTimeElement(blogPublishedDate, publishedOnCurrentDate, publishedDateText);
    setTimeElement(blogPublishedTime, publishedOnCurrentDate);
    currentTimes.forEach((time, index) => {
      setTimeElement(time, new Date(startedAt.getTime() + messageRevealMs[index]));
    });
    showScene("");
    TIMELINE.forEach((event) => later(() => runTimelineAction(event), event[0]));
  };
  const beginEnding = () => {
    if (started) return;
    started = true;
    sequenceStartedAt = performance.now();
    document.body.classList.add("ending-active");
    startScreen.classList.add("started");
    startScreen.setAttribute("aria-hidden", "true");
    audioControls?.append(skipButton);
    fadeAudioIn(CONFIG.audioFadeMs);
    startSequence();
  };
  const skipEnding = () => {
    if (!started) return;
    clearTimeline();
    audio.pause();
    typingIndicator.hidden = true;
    blackout.classList.remove("active");
    clearReport.classList.add("revealed");
    document.body.classList.add("ending-complete");
    showScene("clear");
    skipButton.remove();
  };
  const ensureAudioMetadata = () => {
    if (audio.readyState >= 1) return Promise.resolve();
    return new Promise((resolve, reject) => {
      audio.addEventListener("loadedmetadata", resolve, { once: true });
      audio.addEventListener("error", reject, { once: true });
      audio.load();
    });
  };
  scenes.forEach((scene) => {
    scene.inert = true;
  });
  audio.volume = desiredVolume;
  updateAudioControls();
  volumeSlider.addEventListener("input", () => {
    const value = Number(volumeSlider.value) / 100;
    desiredVolume = value;
    audio.volume = desiredVolume * fadeProgress;
    audio.muted = false;
    if (value > 0) previousVolume = value;
    updateAudioControls();
  });
  muteButton.addEventListener("click", () => {
    if (audio.muted || desiredVolume === 0) {
      if (desiredVolume === 0) desiredVolume = previousVolume || CONFIG.initialVolume;
      audio.muted = false;
      audio.volume = desiredVolume * fadeProgress;
    } else {
      previousVolume = desiredVolume;
      audio.muted = true;
    }
    updateAudioControls();
    if (started && audio.paused) {
      const elapsed = Math.max(0, (performance.now() - sequenceStartedAt) / 1000);
      if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(elapsed, audio.duration);
      void audio.play().catch(() => {});
    }
  });
  replayButton.addEventListener("click", () => window.location.reload());
  skipButton.addEventListener("click", skipEnding);
  const requestEndingStart = async () => {
    if (started) return;
    startButton.disabled = true;
    startButton.textContent = "読み込み中…";
    startError.hidden = true;
    audio.addEventListener("playing", beginEnding, { once: true });
    try {
      await ensureAudioMetadata();
      audio.volume = 0;
      await audio.play();
    } catch {
      audio.removeEventListener("playing", beginEnding);
      audio.muted = true;
      updateAudioControls();
      audio.addEventListener("playing", beginEnding, { once: true });
      try {
        await audio.play();
      } catch {
        audio.removeEventListener("playing", beginEnding);
        beginEnding();
      }
    }
  };
  startButton.addEventListener("click", requestEndingStart);
  void requestEndingStart();
})();
