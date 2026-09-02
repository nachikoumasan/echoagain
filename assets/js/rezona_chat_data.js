/**
 * rezona_chat_data.js — カラオケレゾナ案内チャットの検索データ。
 * 読み込み元: contents/rezona_home.html、contents/rezona_cmp_20260520.html、
 * contents/rezona_staff.html。依存: なし。
 */
window.REZONA_CHAT_DATA = [
    {
      keywords: ["料金"],
      response: "料金・プランのページが見つかりました。",
      results: [{ title: "料金・プラン", url: "contents/rezona_home.html?page=price" }],
    },
    {
      keywords: ["ルーム"],
      response: "ルーム・設備のページが見つかりました。",
      results: [{ title: "ルーム・設備", url: "contents/rezona_home.html?page=rooms" }],
    },
    {
      keywords: ["フード", "ドリンク"],
      response: "フード・ドリンクのページが見つかりました。",
      results: [{ title: "フード・ドリンク", url: "contents/rezona_home.html?page=menu" }],
    },
    {
      keywords: ["キャンペーン"],
      response: "キャンペーン一覧が見つかりました。",
      results: [{ title: "キャンペーン一覧", url: "contents/rezona_home.html?page=campaigns" }],
    },
    {
      keywords: ["アクセス"],
      response: "アクセスのページが見つかりました。",
      results: [{ title: "アクセス", url: "contents/rezona_home.html?page=access" }],
    },
    {
      keywords: ["Nachiko"],
      response: "Nachikoの楽曲歌唱キャンペーンが見つかりました。",
      results: [
        {
          title: "楽曲歌唱キャンペーン",
          url: "contents/rezona_home.html?page=campaigns#song-campaign",
        },
        {
          title: "スタッフブログ｜Nachikoさんのキャンペーン始まりました！",
          url: "contents/rezona_staff.html?post=nachiko-song-campaign",
        },
      ],
    },
    {
      keywords: ["One More Song"],
      response: "楽曲歌唱キャンペーンが見つかりました。",
      results: [
        {
          title: "楽曲歌唱キャンペーン",
          url: "contents/rezona_home.html?page=campaigns#song-campaign",
        },
        {
          title: "スタッフブログ｜Nachikoさんのキャンペーン始まりました！",
          url: "contents/rezona_staff.html?post=nachiko-song-campaign",
        },
      ],
    },
    {
      keywords: ["Sing With Me"],
      response: "楽曲歌唱キャンペーンが見つかりました。",
      results: [
        {
          title: "楽曲歌唱キャンペーン",
          url: "contents/rezona_home.html?page=campaigns#song-campaign",
        },
        {
          title: "スタッフブログ｜Nachikoさんのキャンペーン始まりました！",
          url: "contents/rezona_staff.html?post=nachiko-song-campaign",
        },
      ],
    },
    {
      keywords: ["レゾナくん"],
      response: "レゾナくんに関連する情報が見つかりました。",
      results: [
        {
          title: "レゾナくん デビューキャンペーン",
          url: "contents/rezona_home.html?page=rezona_cmp_20260805",
        },
        {
          title: "スタッフブログ｜新しい顔が増えました",
          url: "contents/rezona_staff.html?post=rezona-kun-arrived",
        },
        {
          title: "スタッフブログ｜レゾナくんからの挑戦状！",
          url: "contents/rezona_staff.html?post=rezona-kun-challenge",
        },
      ],
    },
    {
      keywords: ["音声インタラクション技術", "音声インタラクション"],
      response: "音声インタラクション技術に関連する情報が見つかりました。",
      results: [
        {
          title: "ルーム・設備",
          url: "contents/rezona_home.html?page=rooms",
        },
        {
          title: "スタッフブログ｜いつもと違う機械が入りました",
          url: "contents/rezona_staff.html?post=pilot-installation",
        },
      ],
    },
    {
      keywords: ["Echo"],
      response: "Echoに関連する情報が見つかりました。",
      results: [
        {
          title: "Echo Again モニター参加者募集",
          description: "終了したキャンペーンです。",
          url: "contents/rezona_cmp_20260520.html",
        },
        {
          title: "レゾナくんクイズの答え",
          url: "contents/rezona_staff.html?post=rezona-kun-quiz-answer",
        },
      ],
    },
];
