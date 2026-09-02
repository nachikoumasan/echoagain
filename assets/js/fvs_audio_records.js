/**
 * fvs_audio_records.js — 音声資料照会で表示する登録情報を提供する。
 * 読み込み元: contents/fvs_home.html。
 * 依存: なし（window.FVS_AUDIO_RECORDS を公開）。
 */
window.FVS_AUDIO_RECORDS = [
  {
    id: "AUD-22-260828-04",
    title: "「RP-18」音声資料",
    recordedAt: "2026年8月28日",
    recordedDate: "2026/08/28",
    dept: "実証運用部",
    series: "邯吩ｺｺ險育判",
    targetId: "RP-18",
    participantId: "NA-0411",
    recordType: "接触行動観察記録",
    accessNote: "音声ファイルが破損しています",
    duration: "14分02秒",
    durationSeconds: 842,
    startSeconds: 720,
    src: "",
    href: "contents/fvs05_audio_record.html",
    description:
      "接触終了の意思表示後、対象が追加の歌唱を提案した区間を収録した内部記録です。音声ファイルは破損しており、付随する書き起こしのみ閲覧できます。",
    note: "音声ファイル破損／再生不可。",
    transcript: [
      { time: "12:03", speaker: "NA-0411", text: "……今日は、もう帰るね。" },
      { time: "12:19", speaker: "RP-18", text: "奈緒、もう一曲だけ歌っていかない？" },
      {
        time: "12:44",
        speaker: "RP-18",
        text: "最初に歌ってくれた、あの曲。",
      },
      { time: "13:07", speaker: "NA-0411", text: "Sing With Me？……これで最後だからね。" },
    ],
  },
];
