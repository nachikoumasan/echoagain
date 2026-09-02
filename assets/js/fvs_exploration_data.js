/**
 * fvs_exploration_data.js — Research Archiveと運用画面で共有する資料書誌・音声資料・認証設定を提供する。
 * 読み込み元: contents/fvs_home.html、contents/fvs10_system.html。
 * 依存: なし（window.FVS_EXPLORATION を公開）。
 */
window.FVS_EXPLORATION = {
  login: {
    staffId: "amamiyash",
    staffName: "雨宮 志帆",
    password: "812321",
    passwordHint: "SONG NO.",
    editable: true,
  },

  /* 資料種別。検索画面の絞り込みと一覧の表示順に使う。 */
  documentTypes: [
    "研究成果報告",
    "研究手法資料",
    "研究概要",
    "技術報告",
    "実証研究報告",
    "実証研究概要",
    "研究資料",
    "分析資料",
    "観察記録",
    "評価報告",
    "計画資料",
    "技術仕様書",
    "通達",
  ],

  hiddenDocuments: [
    {
      id: "REP-22-260830",
      title: "Mimoria応用実証 参加者利用状況分析報告",
      type: "分析報告書",
      dept: "実証運用部",
      date: "2026/08/30",
      summary: "公開区分：███ 限定 ／ 更新者：A█S",
      terms: ["Mimoria"],
      afterId: "PUB-22-260520",
      href: "contents/fvs01_echo_subject.html",
    },
    {
      id: "OBS-13-260831",
      title: "NA-0411経過観察記録",
      type: "個別経過観察記録",
      dept: "人間行動・心理研究センター",
      date: "2026/08/31",
      summary: "対象参加者の長期接触経過に関する観察記録。",
      terms: ["NA-0411"],
      href: "contents/fvs02_subject_na0411.html",
    },
    {
      id: "PLAN-12-201001",
      title: "継人計画 プロジェクト概要",
      type: "研究課題概要",
      dept: "知能・人格研究センター",
      date: "2020/10/01",
      summary: "新規経験に基づく判断変化と、人格の時間的連続性を評価する研究課題概要。",
      terms: ["継人計画"],
      href: "contents/fvs06_tsugubito_plan.html",
    },
    {
      id: "REP-32-260801",
      title: "「RP-01」自律行動観察記録",
      type: "自律創作活動評価記録",
      dept: "研究倫理・安全管理室",
      date: "2026/08/01",
      summary: "先行評価モデルの自律活動および新規創作に関する内部評価記録。",
      terms: ["RP-01"],
      href: "contents/fvs07_rp01_creation.html",
    },
    {
      id: "REP-13-260830",
      title: "長期接触依存症候群に関する報告",
      type: "暫定評価報告",
      dept: "人間行動・心理研究センター",
      date: "2026/08/30",
      summary:
        "長期接触時の利用終了困難傾向を、利用者と接触対象の双方の行動から整理した暫定評価報告。",
      terms: ["LPCD"],
      href: "contents/fvs03_lpcd.html",
    },
    {
      id: "OBS-12-260829",
      title: "「RP-18」自律行動観察記録",
      type: "行動観察記録",
      dept: "知能・人格研究センター",
      date: "2026/08/29",
      summary: "RP-18とNA-0411の長期接触における、接触後記憶・行動・遠隔監視記録を整理した観察資料。",
      terms: ["OBS-12-260829", "OBS-12-260829.pdf"],
      href: "contents/fvs04_rp18_observation.html",
    },
    {
      id: "ES-32-260820",
      title: "対外活動に関する倫理照会と安全措置要請",
      type: "倫理・安全審査記録",
      dept: "研究倫理・安全管理室",
      date: "2026/08/20",
      summary: "RP-01の対外活動に関する倫理照会と、NA-0411・RP-18の長期接触に関する安全措置要請をまとめた記録。",
      terms: ["雨宮志帆"],
      href: "contents/fvs08_safety_request.html",
    },
    {
      id: "OPS-21-260630",
      title: "再生体遠隔監視システム運用手順書",
      type: "運用手順書",
      dept: "AI開発部",
      date: "2026/06/30",
      summary: "人格・記憶・会話履歴を保持したまま、継続誘導を停止してSUSPENDEDへ変更する操作手順。",
      terms: ["OPS-21-260630"],
      href: "contents/fvs09_system_manual.html",
    },
  ],

};
