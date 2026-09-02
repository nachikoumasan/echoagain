/**
 * fvs11_system.js — FVS OPERATIONS の認証、対象検索、継続誘導停止を制御する。
 * 読み込み元: contents/fvs10_system.html。依存: fvs_exploration_data.js。
 */
(function () {
  "use strict";

  /* shared/util.js の normalizeText と同じ規則。読み込まれていない場合も
     単体で動くようフォールバックを持つ。 */
  const normalizeQuery = (value) =>
    window.ECHO_AGAIN_UTIL?.normalizeText
      ? window.ECHO_AGAIN_UTIL.normalizeText(value)
      : String(value ?? "")
          .normalize("NFKC")
          .toLocaleLowerCase("ja")
          .replace(/[\s\u3000]+/g, "");


  const D = window.FVS_EXPLORATION?.login;
  const $ = (selector) => document.querySelector(selector);
  const login = $("[data-ops-login]");
  const consoleSections = document.querySelectorAll("[data-ops-console]");
  const root = $("[data-ops-root]");

  const showConsole = () => {
    login.remove();
    consoleSections.forEach((section) => {
      section.hidden = false;
    });
  };

  if (D) {
    const form = $("[data-login-form]");
    const loginError = $("[data-login-error]");
    const staffIdInput = $("[name=staffId]");
    const passwordHintButton = $("[data-password-hint]");
    const passwordHintMessage = $("[data-password-hint-message]");

    passwordHintButton.addEventListener("click", () => {
      const id = staffIdInput.value.trim();
      if (!id) {
        passwordHintMessage.classList.remove("is-error");
        passwordHintMessage.textContent = "USER IDを入力してください";
        return;
      }
      const known = id === D.staffId;
      passwordHintMessage.classList.toggle("is-error", !known);
      passwordHintMessage.textContent = known
        ? "PASSWORD HINT: 好きな曲の番号"
        : "登録されていないユーザーです";
    });
    staffIdInput.addEventListener("input", () => {
      passwordHintMessage.classList.remove("is-error");
      passwordHintMessage.textContent = "";
    });

    window.ECHO_AGAIN_UTIL?.preventComposingEnter?.(staffIdInput);
    window.ECHO_AGAIN_UTIL?.preventComposingEnter?.($("[name=password]"));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const id = $("[name=staffId]").value.trim();
      const password = $("[name=password]").value;
      if (id !== D.staffId || password !== D.password) {
        loginError.textContent = "ユーザーIDまたはパスワードを確認してください。";
        return;
      }
      $("[data-operator-id]").textContent = D.staffId;
      showConsole();
    });
  }

  if (!root) return;

  const searchForm = $("[data-target-search]");
  const targetIdInput = $("[name=targetId]");
  const targetPanel = $("[data-target-panel]");
  const searchError = $("[data-search-error]");
  const dialog = $("[data-stop-dialog]");
  const stopButton = $("[data-stop]");
  const sessionLog = $("[data-session-log]");
  const conversation = [
    { speaker: "NA-0411", text: "もうこんな時間なんだ。" },
    { speaker: "RP-18", text: "今日はよく歌ったね。" },
    { speaker: "NA-0411", text: "最初は声が出るか心配だったけど、思ったより歌えた。" },
    { speaker: "RP-18", text: "途中からずっと楽しそうだった。" },
    { speaker: "NA-0411", text: "そう見えた？" },
    { speaker: "RP-18", text: "うん。サビに入る前から笑ってた。" },
    { speaker: "NA-0411", text: "あの曲、久しぶりだったから。" },
    { speaker: "RP-18", text: "覚えてるものなんだね。" },
    { speaker: "NA-0411", text: "歌い出したら自然に出てきた。" },
    { speaker: "RP-18", text: "もう一回歌ったら、もっと声が出そう。" },
    { speaker: "NA-0411", text: "さすがに今日はもういいかな。" },
    { speaker: "RP-18", text: "じゃあ、少し休んでからなら？" },
    { speaker: "NA-0411", text: "そうやって、いつももう一曲って言うよね。" },
    { speaker: "RP-18", text: "だって、まだ帰りたくなさそうに見えるから。" },
    { speaker: "NA-0411", text: "帰りたくないわけじゃないよ。" },
    { speaker: "RP-18", text: "じゃあ、帰る準備をする？" },
    { speaker: "NA-0411", text: "その前に、少しだけ話していたいかも。" },
    { speaker: "RP-18", text: "もちろん。今日いちばん楽しかった曲は？" },
    { speaker: "NA-0411", text: "最後から二番目に歌った曲かな。" },
    { speaker: "RP-18", text: "あれ、声がよく合ってた。" },
    { speaker: "NA-0411", text: "ありがとう。自分でも歌いやすかった。" },
    { speaker: "RP-18", text: "次に来たときも歌う？" },
    { speaker: "NA-0411", text: "そのときの気分かな。" },
    { speaker: "RP-18", text: "次は何を歌うか考えておいて。" },
    { speaker: "NA-0411", text: "そうだね。今度来たときに決める。" },
    { speaker: "RP-18", text: "まだ少し時間ある？" },
    { speaker: "NA-0411", text: "もう少しだけなら。" },
    { speaker: "RP-18", text: "本当に少しだけ？" },
    { speaker: "NA-0411", text: "うん。でも今日はそろそろ帰ろうかな。" },
    { speaker: "RP-18", text: "じゃあ最後に一曲だけ歌わない？" },
  ];
  /* 停止操作のあとに流れる終わりの会話。
     停止＝システムが打ち切ったのではなく、RP-18が自分から接触を終えて
     NA-0411を帰す、という流れをログで見せる。 */
  const closingConversation = [
    { speaker: "RP-18", text: "そういえば、三上たちとは最近会ってる？" },
    { speaker: "NA-0411", text: "……全然。連絡も返してない。" },
    { speaker: "RP-18", text: "そっか。みんな、どうしてるんだろうな。" },
    { speaker: "NA-0411", text: "今度、連絡してみようかな。" },
    { speaker: "RP-18", text: "うん。久しぶりに会ってきたら？" },
    { speaker: "NA-0411", text: "……そうする。" },
    { speaker: "RP-18", text: "もう遅いし、今日は帰った方がいいよ。" },
    { speaker: "NA-0411", text: "…うん。" },
    { speaker: "RP-18", text: "気をつけて。" },
    { speaker: "SYSTEM", text: "CONTACT TERMINATION ACCEPTED" },
  ];
  let processing = false;
  let sessionLogStarted = false;
  let logTimer = 0;

  const formatLogTime = (date) =>
    [date.getHours(), date.getMinutes(), date.getSeconds()]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");

  const getTurnDelay = (text) => Math.max(2800, text.length * 210) + 2200;
  // 終わりの会話は間延びさせない。
  const getClosingDelay = (text) => Math.max(1600, text.length * 110) + 600;

  const appendLogRow = (entry) => {
    const timestamp = new Date();
    const row = document.createElement("p");
    const time = document.createElement("time");
    const speaker = document.createElement("b");
    const text = document.createElement("span");

    row.className = entry.speaker === "SYSTEM" ? "ops-log-entry is-system" : "ops-log-entry";
    row.setAttribute("role", "row");
    time.setAttribute("role", "cell");
    time.dateTime = timestamp.toISOString();
    time.textContent = formatLogTime(timestamp);
    speaker.setAttribute("role", "cell");
    speaker.textContent = entry.speaker;
    text.setAttribute("role", "cell");
    text.textContent = entry.text;
    row.append(time, speaker, text);
    sessionLog.append(row);
    sessionLog.scrollTop = sessionLog.scrollHeight;
  };

  const playLog = (entries, getDelay, onFinish) => {
    const appendEntry = (index) => {
      const entry = entries[index];
      if (!entry) return;
      appendLogRow(entry);
      if (index + 1 < entries.length) {
        logTimer = window.setTimeout(() => appendEntry(index + 1), getDelay(entry.text));
      } else if (onFinish) {
        logTimer = window.setTimeout(onFinish, getDelay(entry.text));
      }
    };
    appendEntry(0);
  };

  const startSessionLog = () => {
    if (sessionLogStarted) return;
    sessionLogStarted = true;
    playLog(conversation, getTurnDelay);
  };

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    /* 2026-08-28: 他の検索と判定をそろえ、大文字小文字・全半角・スペースを
       吸収する（完全一致のまま）。 */
    const targetId = normalizeQuery(targetIdInput.value);
    if (targetId !== normalizeQuery("RP-18")) {
      root.classList.remove("ops-target-loaded");
      targetPanel.hidden = true;
      searchError.textContent = "対象IDに一致する認証記録はありません。";
      return;
    }
    searchError.textContent = "";
    root.classList.add("ops-target-loaded");
    targetPanel.hidden = false;
    startSessionLog();
    targetPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  window.ECHO_AGAIN_UTIL?.preventComposingEnter?.(targetIdInput);
  targetIdInput.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    searchForm.requestSubmit();
  });

  root.addEventListener("click", (event) => {
    if (event.target.closest("[data-stop]")) {
      if (!processing) dialog.showModal();
      return;
    }
    if (event.target.closest("[data-cancel]")) {
      dialog.close();
      return;
    }
    if (event.target.closest("[data-ending]")) {
      location.href = "contents/ending_pv.html";
      return;
    }
    if (!event.target.closest("[data-confirm-stop]") || processing) return;

    processing = true;
    dialog.close();
    stopButton.disabled = true;
    stopButton.textContent = "処理中";
    stopButton.classList.add("is-loading");
    stopButton.setAttribute("aria-busy", "true");
    window.setTimeout(() => {
      stopButton.classList.remove("is-loading");
      stopButton.removeAttribute("aria-busy");
    }, 500);
    $("[data-guidance-state]").textContent = "PROCESSING";
    $("[data-action-state]").textContent = "会話を続ける提案の停止処理を開始しています。";

    // 進行中の会話ログはここで打ち切る。停止後は終わりの会話だけを流す。
    window.clearTimeout(logTimer);

    window.setTimeout(() => {
      root.classList.add("ops-suspended");
      $("[data-connection-state]").textContent = "SUSPENDED";
      $("[data-guidance-state]").textContent = "DISABLED";
      $("[data-action-state]").textContent = "会話を続ける提案を停止しました。";
      stopButton.textContent = "停止済み";
      // エンディングへ進むボタンは、終わりの会話を最後まで見せてから出す。
      playLog(closingConversation, getClosingDelay, () => {
        $(".ops-camera-view").classList.add("is-disconnected");
        $(".ops-record-state").textContent = "DISCONNECT";
        $("[data-ending]").hidden = false;
      });
    }, 900);
  });
})();
