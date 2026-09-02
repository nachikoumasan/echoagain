/**
 * rezona_official_data.js — カラオケレゾナ公式サイトの固定表示データ。
 * 読み込み元: contents/rezona_home.html、contents/rezona_cmp_20260520.html、contents/rezona_staff.html。
 * 依存: なし（window.REZONA_OFFICIAL_NEWS / REZONA_OFFICIAL_CONTENTを公開）。
 * 役割: お知らせ記事と、キャンペーン・おすすめ案内などの固定HTMLを保持する。
 */
window.REZONA_OFFICIAL_NEWS = [
  {
    id: "obon-crowding",
    date: "2026.08.10",
    category: "お知らせ",
    title: "お盆期間中の混雑について",
    summary: "8月13日（木）〜16日（日）は、通常より混雑することが予想されます。",
    body: [
      "8月13日（木）〜16日（日）は、通常より混雑することが予想されます。",
      "特に昼過ぎから夜の時間帯は、お待ちいただく場合があります。長時間のご利用を予定されているお客様は、事前のご予約をおすすめいたします。",
    ],
  },
  {
    id: "rezona-kun-debut",
    date: "2026.08.05",
    category: "キャンペーン",
    title: "レゾナくんデビューキャンペーン開催！",
    summary: "レゾナ公式キャラクター「レゾナくん」がデビューしました！",
    body: [
      "レゾナ公式キャラクター「レゾナくん」がデビューしました！",
      "8月5日より、店内やWebサイトに順次登場します。デビューを記念したキャンペーンも開催中です。",
    ],
    related: '<a class="text-link" href="contents/rezona_home.html?page=rezona_cmp_20260805">レゾナくんデビューキャンペーンを見る</a>',
  },
  {
    id: "nachiko-campaign",
    date: "2026.08.01",
    category: "キャンペーン",
    title: "Nachiko「One More Song」楽曲歌唱キャンペーン開催！",
    summary: "Nachiko「One More Song」のリリースを記念して、8月1日より楽曲歌唱キャンペーンを開催します。",
    body: [
      "Nachiko「One More Song」のリリースを記念して、8月1日より楽曲歌唱キャンペーンを開催します。",
      "対象楽曲や参加方法など、詳しくはキャンペーンページをご確認ください。",
    ],
    related: '<a class="text-link" href="contents/rezona_home.html?page=rezona_cmp_20260801">キャンペーン詳細を見る</a>',
  },
  {
    id: "summer",
    date: "2026.07.18",
    category: "料金",
    title: "夏休み期間の料金について",
    summary: "7月20日（月）〜8月31日（月）は、曜日・時間帯により夏季料金を適用します。",
    body: [
      "7月20日（月）〜8月31日（月）は、曜日・時間帯により夏季料金を適用します。",
      "詳しい料金は料金ページをご確認ください。",
    ],
    related: '<a class="text-link" href="contents/rezona_home.html?page=price">料金表を確認する</a>',
  },
  {
    id: "inspection-july",
    date: "2026.07.07",
    category: "設備",
    title: "一部ルーム設備点検のお知らせ",
    summary: "7月11日（土）・19日（日）の13:00〜17:00は、設備点検のため一部ルームをご利用いただけません。",
    body: [
      "7月11日（土）・19日（日）の13:00〜17:00は、設備点検のため一部ルームをご利用いただけません。",
      "ほかのルームは通常どおりご利用いただけます。",
    ],
  },
  {
    id: "echo-monitor-end",
    date: "2026.06.28",
    category: "お知らせ",
    title: "モニター募集終了のお知らせ",
    summary: "現在実施中のモニター募集は、6月30日（火）をもって受付を終了いたします。",
    body: [
      "現在実施中のモニター募集は、6月30日（火）をもって受付を終了いたします。",
      "たくさんのご応募をいただき、ありがとうございました。",
      "なお、参加が決定している方の体験利用は7月以降も実施予定です。",
    ],
  },
  {
    id: "rainy-day-points",
    date: "2026.06.01",
    category: "キャンペーン",
    title: "雨の日ポイントアップキャンペーン開催！",
    summary: "6月1日（月）より、雨の日にご来店いただくと通常より多くポイントが貯まるキャンペーンを開催します。",
    body: [
      "6月1日（月）より、雨の日にご来店いただくと通常より多くポイントが貯まるキャンペーンを開催します。",
      "開催期間は6月30日（火）までです。",
    ],
  },
  {
    id: "echo-monitor",
    date: "2026.05.20",
    category: "キャンペーン",
    title: "モニター募集のお知らせ",
    summary: "カラオケレゾナ 鈴森駅前店では、試験サービスのモニター参加者を6月30日（火）まで募集しています。",
    body: [
      "カラオケレゾナ 鈴森駅前店では、試験サービスのモニター参加者を6月30日（火）まで募集しています。",
    ],
  },
  {
    id: "equipment-update",
    date: "2026.05.15",
    category: "設備",
    title: "一部ルーム設備更新のお知らせ",
    summary: "5月下旬より、一部ルームで設備の追加・更新作業を順次実施します。",
    body: [
      "5月下旬より、一部ルームで設備の追加・更新作業を順次実施します。",
      "作業中は対象ルームをご利用いただけない場合があります。その他のルームは通常どおりご利用いただけます。",
    ],
  },
  {
    id: "gw-price",
    date: "2026.04.24",
    category: "料金",
    title: "ゴールデンウィーク期間の料金について",
    summary: "4月29日（水）〜5月6日（水）は、一部時間帯で特別料金を適用します。",
    body: [
      "4月29日（水）〜5月6日（水）は、一部時間帯で特別料金を適用します。",
      "詳しい料金は料金ページをご確認ください。",
    ],
    related: '<a class="text-link" href="contents/rezona_home.html?page=price">料金表を確認する</a>',
  },
  {
    id: "staff-blog",
    date: "2026.03.08",
    category: "お知らせ",
    title: "スタッフブログを開設しました",
    summary: "鈴森駅前店のスタッフブログを開設しました。",
    body: [
      "鈴森駅前店のスタッフブログを開設しました。",
      "キャンペーン情報や店内の出来事などを、スタッフがお届けします。",
    ],
    related: '<a class="text-link" href="contents/rezona_staff.html">スタッフブログを見る</a>',
  },
];

window.REZONA_OFFICIAL_CONTENT = {
  mascotCampaignPage: `
    <main>
      <section class="page-hero">
        <div class="container">
          <p class="eyebrow">CAMPAIGN</p>
          <h1 class="page-title">レゾナくん デビューキャンペーン</h1>
          <p>店舗マスコット「レゾナくん」のデビューを記念した期間限定キャンペーンです。</p>
        </div>
      </section>
      <section class="section">
        <div class="container campaign-detail active-campaign-detail">
          <img class="campaign-detail-banner mascot-campaign-image" src="media/rezona_campaign_rezona_kun_debut.webp?v=20260825" width="1672" height="941" alt="レゾナくん デビューキャンペーン">
          <article class="content-card">
            <p class="campaign-start-date"><span>開催期間</span><time datetime="2026-08-05">2026年8月5日～9月15日</time></p>
            <div class="campaign-copy">
              <p class="campaign-copy-lead">レゾナくんのデビューを記念して、オリジナルステッカーをプレゼント。</p>
              <p>対象商品をご注文いただいた方に、レゾナくんのオリジナルステッカーを差し上げます。</p>
              <section><h2>対象</h2><p>店内で対象商品をご注文いただいたお客様</p></section>
              <section><h2>プレゼント</h2><p>レゾナくん オリジナルステッカー<br><small>上記いずれか1品のご注文につき、オリジナルステッカーを1枚お渡しします。</small></p></section>
              <section><h2>注意事項</h2><p>ステッカーは数量限定です。なくなり次第終了となります。</p></section>
            </div>
          </article>
        </div>
      </section>
    </main>`,
  mascotCampaignTarget:
    '<h2>対象商品</h2><ul class="campaign-target-menu"><li><span>鶏の唐揚げ</span><b>590円</b></li><li><span>ミックスピザ</span><b>890円</b></li><li><span>焼きナポリタン</span><b>790円</b></li><li><span>チョコレートパフェ</span><b>590円</b></li></ul>',
  mascotCampaignCard: `<a class="campaign-card mascot-campaign-card" data-campaign="rezona-kun-debut" href="contents/rezona_home.html?page=rezona_cmp_20260805">
      <img class="mascot-campaign-image" src="media/rezona_campaign_rezona_kun_debut.webp?v=20260825" width="1672" height="941" alt="レゾナくん デビューキャンペーン">
      <div>
        <h3>レゾナくん デビューキャンペーン</h3>
        <p>対象商品をご注文いただいた方に、オリジナルステッカーをプレゼントします。</p>
        <p class="campaign-period">2026年8月5日開始</p>
      </div>
    </a>`,
  menuFeature:
    '<div class="menu-feature-copy"><span>おすすめ！</span><h2>ミックスピザ</h2><p>みんなでシェアしやすい定番ピザ。<br>唐揚げやポテトと一緒にどうぞ。</p><strong>890円 <small>（税込）</small></strong></div><img src="media/rezona_food_drink_spread_20260816.jpg?v=20260825" width="1536" height="1024" alt="ミックスピザ、唐揚げ、フライドポテトのおすすめセット">',
};
