/**
 * nachiko_new_release.js — Nachiko特設ページの試聴プレイヤー制御。
 * 読み込み元: contents/nachiko_new_release.html。
 * 依存: nachiko_new_release.html の audio と data-campaign-player UI。
 * 役割: 再生・停止、シーク、音量、再生時間表示を同期する。
 */
(() => {
  "use strict";
  const format = (value) => {
    const seconds = Math.max(0, Math.floor(Number(value) || 0));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  };
  // スライダーの塗り分け。トラックを細くすると accent-color が効かないため、
  // 現在値の割合を CSS 変数で渡して CSS 側のグラデーションで描く（Chromium系）。
  const paintRange = (input) => {
    const min = Number(input.min) || 0;
    const max = Number(input.max) || 0;
    const ratio = max > min ? ((Number(input.value) - min) / (max - min)) * 100 : 0;
    input.style.setProperty("--range-fill", `${Math.min(100, Math.max(0, ratio))}%`);
  };
  const players = [...document.querySelectorAll("[data-campaign-player]")];
  const pauseOtherPlayers = (currentAudio) => {
    players.forEach((other) => {
      const otherAudio = other.querySelector("audio");
      if (otherAudio && otherAudio !== currentAudio) otherAudio.pause();
    });
  };
  const createPlayer = (player) => {
    const audio = player.querySelector("audio");
    const play = player.querySelector("[data-play]");
    const seek = player.querySelector("[data-seek]");
    const current = player.querySelector("[data-current]");
    const duration = player.querySelector("[data-duration]");
    const mute = player.querySelector("[data-mute]");
    const volume = player.querySelector("[data-volume]");
    if (!audio || !play || !seek || !current || !duration || !mute || !volume) {
      console.warn("[nachiko-release] 試聴プレイヤーの要素が不足しています", player);
      return;
    }
    const playMark = play.querySelector("span");
    // HTMLの aria-label（例「One More Songを再生」）から曲名を取り出しておく。
    // これをしないと sync() が「再生」で上書きし、2つのボタンが同じ読み上げになる。
    const songName = (play.getAttribute("aria-label") || "").replace(/を再生$/, "");
    const label = (text) => (songName ? `${songName}の${text}` : text);
    const sync = () => {
      seek.max = String(Number.isFinite(audio.duration) ? audio.duration : 0);
      seek.value = String(audio.currentTime);
      current.textContent = format(audio.currentTime);
      duration.textContent = format(audio.duration);
      volume.value = String(audio.volume);
      const muted = audio.muted || audio.volume === 0;
      play.classList.toggle("is-playing", !audio.paused);
      play.setAttribute("aria-label", label(audio.paused ? "再生" : "一時停止"));
      if (playMark) playMark.textContent = audio.paused ? "▶" : "Ⅱ";
      mute.classList.toggle("is-muted", muted);
      mute.setAttribute("aria-label", label(muted ? "ミュートを解除" : "ミュート"));
      paintRange(seek);
      paintRange(volume);
    };
    play.addEventListener("click", () => {
      if (audio.paused) {
        pauseOtherPlayers(audio);
        audio.play().catch(() => {});
      } else audio.pause();
    });
    mute.addEventListener("click", () => {
      audio.muted = !audio.muted;
      sync();
    });
    seek.addEventListener("input", () => {
      audio.currentTime = Number(seek.value);
      sync();
    });
    volume.addEventListener("input", () => {
      audio.volume = Number(volume.value);
      audio.muted = false;
      sync();
    });
    [
      "loadedmetadata",
      "durationchange",
      "timeupdate",
      "play",
      "pause",
      "ended",
      "volumechange",
    ].forEach((type) => audio.addEventListener(type, sync));
    sync();
    // ここまで来たら独自UIが機能する。CSSがネイティブ controls と入れ替える。
    audio.removeAttribute("controls");
    player.classList.add("is-ready");
  };
  players.forEach(createPlayer);
})();
