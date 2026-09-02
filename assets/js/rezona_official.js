/**
 * rezona_official.js — カラオケレゾナ公式サイトとキャンペーンページの描画。
 * 読み込み元: contents/rezona_home.html、contents/rezona_cmp_20260520.html。
 * 依存: rezona_home.html 内のテンプレート、rezona_official_data.js、shared/util.js。
 * 役割: ?page= によるページ切替、ナビ、キャンペーン、店舗情報を制御する。
 */
(() => {
  "use strict";

  const officialPage = new URLSearchParams(location.search).get("page");
  const storePanelPages = new Set(["price", "rooms", "menu", "access"]);
  const isStoreHome = !officialPage;
  const campaignDetailPages = new Set([
    "rezona_cmp_20260725",
    "rezona_cmp_20260801",
    "rezona_cmp_20260805",
  ]);
  const songCampaignImage = "media/shared_banner_campaign_song_release.webp?v=20260825";
  const officialNewsItems = window.REZONA_OFFICIAL_NEWS || [];
  const officialContent = window.REZONA_OFFICIAL_CONTENT || {};
  const escapeHtml =
    window.ECHO_AGAIN_UTIL?.escapeHtml ||
    ((value) =>
      String(value ?? "").replace(
        /[&<>"']/g,
        (character) =>
          ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character],
      ));
  if (!officialNewsItems.length) console.warn("[rezona-official] お知らせデータが空です");

  const createMascotCampaignTemplate = () => {
    if (officialPage !== "rezona_cmp_20260805") return;
    const mascotCampaignTemplate = document.createElement("template");
    mascotCampaignTemplate.dataset.officialPage = "rezona_cmp_20260805";
    mascotCampaignTemplate.dataset.pageTitle =
      "レゾナくん デビューキャンペーン｜カラオケレゾナ 鈴森駅前店";
    mascotCampaignTemplate.innerHTML = officialContent.mascotCampaignPage || "";
    document.body.append(mascotCampaignTemplate);
  };

  const applyPageTemplate = () => {
    // 料金・ルーム・メニュー・アクセスも、キャンペーンと同じ独立ページとして表示する。
    const pageTemplate = officialPage
      ? document.querySelector(`template[data-official-page="${CSS.escape(officialPage)}"]`)
      : null;
    if (!pageTemplate) return;
    const currentMain = document.querySelector("main");
    const nextContent = pageTemplate.content.cloneNode(true);
    nextContent.querySelector("main")?.setAttribute("id", "main");
    currentMain?.replaceWith(nextContent);
    if (storePanelPages.has(officialPage)) {
      const storeMain = document.querySelector("main");
      storeMain?.classList.add("store-information-panel", `store-panel-${officialPage}`);
      document.querySelector("main > .page-hero")?.classList.add("store-panel-hero");
    }
    const officialPageLabels = {
      price: "料金・プラン",
      rooms: "ルーム・設備",
      menu: "フード・ドリンク",
      campaigns: "キャンペーン",
      access: "アクセス",
      news: "お知らせ",
    };
    const currentPageLabel = officialPageLabels[officialPage];
    if (currentPageLabel) {
      const pageHeading = document.querySelector(".page-hero .page-title");
      if (pageHeading) pageHeading.textContent = currentPageLabel;
      document.title = `${currentPageLabel}｜カラオケレゾナ 鈴森駅前店`;
    } else {
      document.title = pageTemplate.dataset.pageTitle || document.title;
    }
    const currentNavPage = campaignDetailPages.has(officialPage) ? "campaigns" : officialPage;
    document.querySelectorAll(".global-nav a").forEach((anchor) => {
      const url = new URL(anchor.href, location.href);
      anchor.toggleAttribute("aria-current", url.searchParams.get("page") === currentNavPage);
      if (anchor.hasAttribute("aria-current")) anchor.setAttribute("aria-current", "page");
    });
    if (officialPage === "campaigns" || officialPage === "news") {
      const pageHero = document.querySelector("main > .page-hero");
      const archiveBack = document.createElement("div");
      archiveBack.className = "archive-back container";
      archiveBack.innerHTML = '<a href="contents/rezona_home.html">店舗案内へ戻る</a>';
      pageHero?.after(archiveBack);
    }
    if (location.hash)
      requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
  };

  const enhanceCampaignDetail = () => {
    const campaignDetail = document.querySelector(".campaign-detail");
    if (!campaignDetail) return;
    document.body.classList.add("rezona-subpage", "rezona-campaign-detail-page");
    let campaignBack = campaignDetail.querySelector(".campaign-back");
    if (!campaignBack) {
      campaignBack = document.createElement("p");
      campaignBack.className = "campaign-back";
      campaignBack.innerHTML =
        '<a href="contents/rezona_home.html?page=campaigns">キャンペーン一覧へ戻る</a>';
    }
    const campaignBackLink = campaignBack.querySelector("a");
    campaignBackLink?.classList.remove("button");
    if (campaignBackLink) campaignBackLink.textContent = "キャンペーン一覧へ戻る";
    campaignDetail.prepend(campaignBack);

    const campaignPageHero = document.querySelector("main > .page-hero");
    campaignPageHero?.classList.add("campaign-detail-hero");
    const campaignTitle =
      campaignPageHero?.querySelector(".page-title")?.textContent.trim() ||
      document.title.split("｜")[0];
    const campaignDescription = campaignPageHero?.querySelector("p:last-child")?.textContent.trim();
    const campaignBanner = campaignDetail.querySelector(".campaign-detail-banner");
    const campaignContent = campaignDetail.querySelector(".content-card");
    const campaignLead = campaignContent?.querySelector(".campaign-copy-lead");
    const campaignPeriod = campaignContent?.querySelector(".campaign-start-date");
    const endedStatus = campaignDetail.querySelector(".ended-box");
    if (campaignBanner && campaignContent) {
      const summary = document.createElement("section");
      summary.className = "campaign-summary campaign-summary-card";
      const summaryCopy = document.createElement("div");
      summaryCopy.className = "campaign-summary-copy";
      summaryCopy.innerHTML = `<p class="eyebrow">CAMPAIGN</p><h1 class="campaign-summary-title">${campaignTitle}</h1><p class="campaign-summary-lead">${campaignLead?.textContent.trim() || campaignDescription || ""}</p>`;
      if (campaignPeriod) {
        const periodLabel = campaignPeriod.querySelector("span");
        const periodTime = campaignPeriod.querySelector("time");
        if (periodLabel) periodLabel.textContent = "開催期間";
        if (periodTime && !/[～〜]/.test(periodTime.textContent))
          periodTime.textContent = `${periodTime.textContent}～`;
        summaryCopy.append(campaignPeriod);
      } else if (endedStatus) {
        summaryCopy.append(endedStatus);
      }
      summary.append(campaignBanner, summaryCopy);
      campaignBack.after(summary);
      // 詳細ページでは一覧用の導入文を除き、キャンペーン本文を先頭に見せる。
      campaignLead?.remove();
      const detailHeading = document.createElement("h2");
      detailHeading.className = "campaign-detail-heading";
      detailHeading.textContent = "キャンペーン詳細";
      campaignContent.classList.add("campaign-detail-card");
      campaignContent.prepend(detailHeading);

      const detailIconClasses = [
        [/対象楽曲|楽曲/, "campaign-detail-row--music"],
        [/参加方法|利用方法/, "campaign-detail-row--microphone"],
        [/注意/, "campaign-detail-row--caution"],
        [/期間|時間/, "campaign-detail-row--calendar"],
        [/対象商品|商品|プレゼント/, "campaign-detail-row--gift"],
        [/対象|条件/, "campaign-detail-row--people"],
      ];
      campaignContent.querySelectorAll(".campaign-copy section").forEach((section) => {
        section.classList.add("campaign-detail-row");
        const label = section.querySelector("h2")?.textContent.trim() || "";
        const match = detailIconClasses.find(([pattern]) => pattern.test(label));
        if (match) section.classList.add(match[1]);
      });
      campaignContent
        .querySelectorAll(".campaign-apply a[href]")
        .forEach((anchor) => anchor.classList.add("campaign-detail-action"));

      // 一覧と同じ店舗サイトのヒーローを残し、個別の内容はその下の概要へ集約する。
      const heroTitle = campaignPageHero?.querySelector(".page-title");
      const heroDescription = campaignPageHero?.querySelector("p:last-child");
      if (heroTitle) heroTitle.textContent = "キャンペーン";
      if (heroDescription)
        heroDescription.textContent = "お得に楽しめる期間限定のキャンペーンをご案内します。";

      const relatedCampaigns = [
        {
          page: "rezona_cmp_20260805",
          image: "media/rezona_campaign_rezona_kun_debut.webp?v=20260825",
          title: "レゾナくん デビューキャンペーン",
          lead: "対象商品をご注文いただいた方に、オリジナルステッカーをプレゼントします。",
          alt: "レゾナくん デビューキャンペーン",
        },
        {
          page: "rezona_cmp_20260801",
          image: songCampaignImage,
          title: "楽曲歌唱キャンペーン",
          lead: "対象楽曲で90点以上を獲得した方に、コラボ限定キャンペーングッズをプレゼントします。",
          alt: "楽曲歌唱キャンペーン",
        },
        {
          page: "rezona_cmp_20260725",
          image: "media/rezona_home_campaign_group_discount.jpg?v=20260825",
          title: "みんなで歌おう！グループ割",
          lead: "3名様以上のご利用で室料を割引します。",
          alt: "みんなで歌おう！グループ割",
        },
      ]
        .filter((campaign) => campaign.page !== officialPage)
        .slice(0, 3);

      if (relatedCampaigns.length) {
        const related = document.createElement("section");
        related.className = "section campaign-related-section";
        related.innerHTML = `<div class="container"><div class="section-head"><h2>開催中の他のキャンペーン</h2></div><div class="campaign-related-grid">${relatedCampaigns
          .map(
            (campaign) =>
              `<a class="campaign-card campaign-related-card" href="contents/rezona_home.html?page=${campaign.page}"><img src="${campaign.image}" width="1280" height="720" alt="${campaign.alt}" loading="lazy"><div><h3>${campaign.title}</h3><p>${campaign.lead}</p></div></a>`,
          )
          .join("")}</div></div>`;
        campaignDetail.closest("main > .section")?.after(related);
      }
    }
  };

  const customizeMascotCampaignTarget = () => {
    if (officialPage !== "rezona_cmp_20260805") return;
    const targetSection = [...document.querySelectorAll(".campaign-copy section")].find(
      (section) => section.querySelector("h2")?.textContent.trim() === "対象",
    );
    if (targetSection) {
      targetSection.innerHTML = officialContent.mascotCampaignTarget || "";
    }
  };

  const applySongCampaignImages = () => {
    const applySongImage = (image) => {
      image.src = songCampaignImage;
      image.classList.add("song-campaign-image");
      image.width = 1672;
      image.height = 941;
      image.alt = "新曲リリース記念 楽曲歌唱キャンペーン";
    };
    document.querySelectorAll('a[href*="rezona_cmp_20260801"] img').forEach(applySongImage);
    if (officialPage !== "rezona_cmp_20260801") return;
    const detailBanner = document.querySelector(".campaign-detail-banner");
    if (detailBanner) applySongImage(detailBanner);
  };

  const renderCampaignGrid = () => {
    if (!isStoreHome && officialPage !== "campaigns") return;
    const activeCampaignGrid = document.querySelector(".campaign-grid");
    // 開催中キャンペーンの正本は一覧ページのテンプレートとし、トップも同じカードを複製する。
    // これによりタイトル・画像・期間・矢印UIがページ間でずれない。
    if (isStoreHome && activeCampaignGrid) {
      const campaignTemplate = document.querySelector('template[data-official-page="campaigns"]');
      const sourceGrid = campaignTemplate?.content.querySelector(".campaign-grid");
      if (sourceGrid) activeCampaignGrid.replaceChildren(...sourceGrid.cloneNode(true).children);
    }
    if (
      activeCampaignGrid &&
      !activeCampaignGrid.querySelector('[data-campaign="rezona-kun-debut"]')
    ) {
      activeCampaignGrid.insertAdjacentHTML("beforeend", officialContent.mascotCampaignCard || "");
    }

    const campaignCards = Array.from(
      activeCampaignGrid?.querySelectorAll(":scope > a.campaign-card") || [],
    );
    campaignCards
      .sort((a, b) => {
        const dateA =
          a
            .querySelector(".campaign-period")
            ?.textContent.match(/\d{4}年\d{1,2}月\d{1,2}日/)?.[0] || "";
        const dateB =
          b
            .querySelector(".campaign-period")
            ?.textContent.match(/\d{4}年\d{1,2}月\d{1,2}日/)?.[0] || "";
        return dateB.localeCompare(dateA, "ja", { numeric: true });
      })
      .forEach((card, index) => {
        if (isStoreHome && index >= 3) card.remove();
        else activeCampaignGrid.appendChild(card);
      });

    activeCampaignGrid?.classList.toggle("has-four-campaigns", officialPage === "campaigns");
    activeCampaignGrid?.classList.toggle("has-three-campaigns", isStoreHome);
    if (officialPage === "campaigns") {
      document.body.classList.add("campaign-list-page");
      const campaignHero = document.querySelector("main > .page-hero");
      campaignHero?.classList.add("campaign-list-hero");
      document.querySelectorAll("main > .section").forEach((section, index) => {
        section.classList.add("campaign-section", `campaign-section-${index + 1}`);
        section.querySelector(":scope > .container")?.classList.add("rezona-container");
      });
      document.querySelectorAll(".campaign-card-ended").forEach((card) => {
        card.classList.add("campaign-card--ended");
        if (!card.querySelector(".campaign-status")) {
          const status = document.createElement("span");
          status.className = "campaign-status";
          status.textContent = "終了";
          card.prepend(status);
        }
      });
    }
  };

  const renderRooms = () => {
    document.body.classList.add("rezona-rooms-page");
    const roomsHero = document.querySelector("main > .page-hero");
    roomsHero?.classList.add("rooms-hero");
    const roomsSection = roomsHero?.nextElementSibling;
    roomsSection?.classList.add("page-section", "rooms-page-section");
    const roomsPanel = document.querySelector(".store-panel-rooms");
    const roomsContainer = roomsPanel?.querySelector(":scope > .section > .container");
    roomsContainer?.classList.add("rezona-container", "rooms-overview");
    const roomGrid = roomsPanel?.querySelector(".room-grid");
    const equipmentGrid = roomsPanel?.querySelector(".equipment-grid");

    roomGrid?.querySelectorAll(".room-card").forEach((card, index) => {
      card.classList.add(`room-card-${index + 1}`);
      card.querySelector("dl")?.classList.add("room-spec-list");
      card.querySelectorAll("dl > div").forEach((item, specIndex) => {
        item.dataset.roomSpec = specIndex === 0 ? "capacity" : "equipment";
      });
    });

    const equipmentKinds = [
      "wifi",
      "charger",
      "drink",
      "blanket",
      "payment",
      "accessible",
      "air",
      "phone",
    ];
    equipmentGrid?.querySelectorAll(".equipment-chip").forEach((chip, index) => {
      chip.dataset.equipmentKind = equipmentKinds[index] || "";
    });
    roomsPanel?.querySelector(".note-list")?.classList.add("facility-note");
  };
  const renderMenu = () => {
    document.body.classList.add("rezona-menu-page");
    const menuPageHero = document.querySelector("main > .page-hero");
    menuPageHero?.classList.add("menu-page-hero");
    const menuPageSection = menuPageHero?.nextElementSibling;
    menuPageSection?.classList.add("page-section", "menu-page-section");
    const menuPageContainer = menuPageSection?.querySelector(":scope > .container");
    menuPageContainer?.classList.add("rezona-container", "menu-overview");
    const menuImage = document.querySelector(".menu-hero-image");
    if (menuImage) {
      const feature = document.createElement("div");
      feature.className = "menu-feature";
      feature.innerHTML = officialContent.menuFeature || "";
      menuImage.replaceWith(feature);
    }

    const menuPanel = document.querySelector(".store-panel-menu");
    // パスの ../../ は必須。この配列の値は --menu-item-image というカスタム
    // プロパティに入れ、rezona_official.css の中で url() として使われる。
    // カスタムプロパティ内の相対URLは「var() を使っているCSSファイル」を基準に
    // 解決されるため、assets/css/ から2つ上って media/ に届かせる必要がある。
    // media/... と書くと assets/css/media/... を見にいって404になる。
    const menuItemImages = [
      [
        "../../media/rezona_menu_item_fried_potatoes.webp?v=20260825",
        "../../media/rezona_menu_item_karaage.webp?v=20260825",
        "../../media/rezona_menu_item_appetizer_assortment.webp?v=20260825",
      ],
      [
        "../../media/rezona_menu_item_yaki_napolitan.webp?v=20260825",
        "../../media/rezona_menu_item_fried_rice.webp?v=20260825",
        "../../media/rezona_menu_item_sauce_yakisoba.webp?v=20260825",
      ],
      [
        "../../media/rezona_menu_item_edamame.webp?v=20260825",
        "../../media/rezona_menu_item_chocolate.webp?v=20260825",
        "../../media/rezona_menu_item_vanilla_ice_cream.webp?v=20260825",
      ],
      [
        "../../media/rezona_menu_item_cream_soda.webp?v=20260825",
        "../../media/rezona_menu_item_soft_drink.webp?v=20260825",
        "../../media/rezona_menu_item_draft_beer.webp?v=20260825",
      ],
    ];
    menuPanel?.querySelectorAll(".menu-grid .menu-card").forEach((card, index) => {
      card.classList.add("menu-category-card");
      card.classList.add(`menu-category-card-${index + 1}`);
      card.querySelectorAll("li").forEach((item, itemIndex) => {
        item.classList.add("menu-item-row");
        item.dataset.menuItem = String(itemIndex + 1);
        const image = menuItemImages[index]?.[itemIndex];
        if (image) item.style.setProperty("--menu-item-image", `url("${image}")`);
      });
    });

    const drinkbar = menuPanel?.querySelector(".menu-drinkbar-card");
    drinkbar?.classList.add("drinkbar-card");
    if (drinkbar && !drinkbar.querySelector(".menu-drinkbar-photo")) {
      const photo = document.createElement("img");
      photo.className = "menu-drinkbar-photo";
      photo.src = "media/rezona_menu_products_drinks.webp?v=20260825";
      photo.width = 240;
      photo.height = 126;
      photo.alt = "";
      photo.loading = "lazy";
      drinkbar.append(photo);
    }

    const menuNotes = menuPanel?.querySelector(".menu-page-notes");
    if (menuNotes && !menuNotes.closest(".menu-guidance-grid")) {
      const items = [...menuNotes.children];
      const guidance = document.createElement("div");
      guidance.className = "menu-guidance-grid";
      [items.slice(0, 2), items.slice(2)].forEach((group, index) => {
        const card = document.createElement("section");
        card.className = `menu-guidance-card menu-guidance-card-${index + 1}`;
        const list = document.createElement("ul");
        group.forEach((item) => list.append(item));
        card.append(list);
        guidance.append(card);
      });
      menuNotes.replaceWith(guidance);
    }
    menuPanel?.querySelector(".menu-guidance-grid")?.classList.add("food-notes");
  };
  const renderPrice = () => {
    document.body.classList.add("rezona-price-page");
    const priceHero = document.querySelector("main > .page-hero");
    priceHero?.classList.add("price-page-hero");
    const priceSection = priceHero?.nextElementSibling;
    priceSection?.classList.add("page-section", "price-page-section");
    const priceSummary = document.querySelector(".price-summary");
    const priceContainer = priceSummary?.parentElement;
    priceContainer?.classList.add("rezona-container", "price-overview");
    if (priceSummary && priceContainer) priceContainer.prepend(priceSummary);
    const priceHeadings = priceContainer
      ? [...priceContainer.children].filter((element) => element.matches("h2"))
      : [];
    const priceClasses = ["price-day", "price-night", "price-free"];
    const priceMeta = [
      { icon: "media/rezona_icon_ui_sun.png?v=20260825", note: "お一人様・30分（税込）" },
      { icon: "media/rezona_icon_ui_moon.png?v=20260825", note: "お一人様・30分（税込）" },
      { icon: "media/rezona_icon_deco_time.svg?v=20260825", note: "ワンドリンクオーダー制" },
    ];
    priceHeadings.forEach((heading, index) => {
      const table = heading.nextElementSibling;
      if (!table?.classList.contains("table-wrap")) return;
      const block = document.createElement("section");
      block.className = `price-block ${priceClasses[index] || ""}`;
      priceContainer.insertBefore(block, heading);
      block.append(heading, table);
      heading.removeAttribute("style");

      const meta = priceMeta[index];
      if (!meta) return;
      const period = heading.querySelector("small")?.textContent.trim() || "";
      const rateLabel = document.createElement("div");
      rateLabel.className = "price-rate-label";
      rateLabel.innerHTML = `
        <img src="${meta.icon}" width="48" height="48" alt="" aria-hidden="true" loading="lazy">
        <h2>${escapeHtml(heading.childNodes[0]?.textContent.trim() || "料金")}</h2>
        <p>${escapeHtml(period)}</p>
        <small>${escapeHtml(meta.note)}</small>`;

      heading.remove();
      block.prepend(rateLabel);
    });

    const notes = priceContainer?.querySelector(".note-list");
    if (notes && !notes.closest(".price-information-grid")) {
      const entries = [...notes.children];
      const information = document.createElement("div");
      information.className = "price-information-grid";
      const groups = [
        {
          title: "学生料金について",
          icon: "media/rezona_icon_deco_student.svg?v=20260825",
          items: entries.slice(0, 1),
        },
        {
          title: "ご注意",
          icon: "media/rezona_icon_deco_caution.svg?v=20260825",
          items: entries.slice(1),
        },
      ];
      groups.forEach((group) => {
        const card = document.createElement("section");
        card.className = "price-information-card";
        const list = document.createElement("ul");
        group.items.forEach((item) => list.append(item));
        card.innerHTML = `<div class="price-information-heading"><img src="${group.icon}" width="48" height="48" alt="" aria-hidden="true" loading="lazy"><h2>${group.title}</h2></div>`;
        card.append(list);
        information.append(card);
      });
      notes.replaceWith(information);
    }
  };
  const normalizeInformationLayout = () => {
    // 同じ役割の情報に、ページをまたいで同じ見出し・幅・カード構造を与える。
    const sectionTitle = (heading, icon) => {
      if (!heading) return;
      heading.classList.add("content-section-title");
      heading.removeAttribute("style");
      if (icon) heading.style.setProperty("--rezona-content-icon", `url("${icon}")`);
    };
    if (officialPage === "rooms") {
      const equipmentIntro = document.querySelector(".equipment-grid")?.previousElementSibling;
      sectionTitle(
        equipmentIntro?.querySelector("h2"),
        "../../media/rezona_icon_ui_wifi.png?v=20260825",
      );
    }
    if (officialPage === "menu") {
      document.querySelector(".menu-feature")?.classList.add("feature-card");
      document.querySelector(".menu-grid")?.removeAttribute("style");
    }
    if (officialPage === "access") {
      document.querySelector(".access-grid")?.classList.add("information-grid");
    }
    document
      .querySelectorAll(
        ".campaign-copy section > h2, .news-article-card > h2, .menu-feature-copy > h2",
      )
      .forEach((heading) => {
        heading.classList.add("information-title");
      });
    document.querySelectorAll(".text-link").forEach((link) => {
      link.textContent = link.textContent.replace(/\s*(?:→|＞|›)\s*$/, "").trim();
    });
  };
  const renderAccess = () => {
    document.body.classList.add("rezona-access-page", "access-page");
    const accessPanel = document.querySelector(".store-panel-access");
    document.querySelector("main > .store-panel-hero")?.classList.add("access-page-hero");
    accessPanel?.querySelector(".section.access-page")?.classList.add("access-page-content");
    const accessGrid = accessPanel?.querySelector(".access-grid");
    accessGrid?.classList.add("access-main-grid");
    accessGrid?.querySelector(".access-map")?.classList.add("access-equal-card", "access-map-card");
    accessGrid
      ?.querySelector(".access-facts")
      ?.classList.add("access-equal-card", "access-info-card");

    const route = accessPanel?.querySelector(".access-route");
    const routeList = route?.querySelector("ol");
    if (!routeList || routeList.dataset.routeCards === "true") return;
    routeList.dataset.routeCards = "true";
    route.classList.add("access-route-cards");
    routeList.querySelectorAll(":scope > li").forEach((item, index) => {
      item.classList.add("access-route-step");
      item.dataset.routeStep = String(index + 1);
      const visual = document.createElement("span");
      visual.className = "access-route-visual";
      visual.setAttribute("aria-hidden", "true");
      item.prepend(visual);
    });

    const accessContainer = accessGrid?.parentElement;
    if (accessContainer && !accessContainer.querySelector(".store-gallery")) {
      const gallery = document.createElement("section");
      gallery.className = "content-card store-gallery";
      gallery.setAttribute("aria-labelledby", "store-gallery-title");
      gallery.innerHTML = `
        <h2 id="store-gallery-title">店舗のご紹介</h2>
        <div class="store-gallery-grid">
          <img src="media/rezona_home_room_standard.webp?v=20260825" width="1280" height="800" alt="スタンダードルーム" loading="lazy">
          <img src="media/rezona_home_room_solo.webp?v=20260825" width="1280" height="800" alt="ひとりカラオケルーム" loading="lazy">
          <img src="media/rezona_home_room_party.webp?v=20260825" width="1280" height="800" alt="パーティールーム" loading="lazy">
          <img src="media/rezona_home_room_projector.webp?v=20260825" width="1280" height="800" alt="プロジェクタールーム" loading="lazy">
        </div>
      `;
      const cta = document.createElement("section");
      cta.className = "access-cta";
      cta.innerHTML = `
        <p>仲間と、家族と、恋人と。心に残るカラオケ時間をレゾナで♪</p>
        <a class="button primary" href="contents/rezona_home.html?page=price">料金・プランを見る</a>
      `;
      route.after(gallery, cta);
    }
  };
  const applyBasePageClass = () => {
    if (officialPage) document.body.classList.add("rezona-subpage");
  };

  const applyCampaignPageClass = () => {
    if (officialPage === "campaigns" || campaignDetailPages.has(officialPage))
      document.body.classList.add("rezona-campaign-page", "campaign-page");
  };

  const renderHome = () => {
    if (!isStoreHome) return;
    document.body.classList.add("rezona-home-page");

    const campaignSection = document.querySelector("main > .section.compact.soft");
    campaignSection?.classList.add("home-campaign-section");
    campaignSection
      ?.querySelector(".campaign-grid")
      ?.insertAdjacentHTML(
        "afterend",
        '<div class="home-campaign-all home-news-all"><a href="contents/rezona_home.html?page=campaigns">キャンペーン一覧を見る <span class="ui-link-arrow" aria-hidden="true"></span></a></div>',
      );
    const newsSection = document.querySelector("main > .section.compact.white");
    newsSection?.classList.add("home-news-section");
    const newsSectionHeading = newsSection?.querySelector(".section-head h2");
    if (newsSectionHeading) newsSectionHeading.textContent = "お知らせ";

    const quickFacts = document.createElement("section");
    quickFacts.className = "store-quick-facts";
    quickFacts.setAttribute("aria-label", "店舗の基本情報");
    quickFacts.innerHTML = `<div class="container"><dl>
      <div><dt>営業時間</dt><dd>11:00～翌5:00</dd></div>
      <div><dt>アクセス</dt><dd>鈴森駅東口 徒歩2分</dd></div>
      <div><dt>無料Wi-Fi</dt><dd>全室でご利用いただけます</dd></div>
    </dl></div>`;
    document.querySelector(".shop-hero")?.after(quickFacts);

    const featureSection = document.createElement("section");
    featureSection.className = "section compact home-feature-section";
    featureSection.setAttribute("aria-labelledby", "home-feature-title");
    featureSection.innerHTML = `<div class="container">
      <div class="section-head section-head-centered"><div><p class="eyebrow">STORE FEATURES</p><h2 id="home-feature-title">レゾナのうれしいポイント！</h2></div></div>
      <div class="home-feature-grid">
        <article class="home-feature-card"><img src="media/rezona_home_room_solo.webp?v=20260825" width="640" height="420" alt="ひとりカラオケルーム" loading="lazy"><div><h3>ひとりカラオケ対応</h3><p>1名専用ルームをご用意。練習や録音にもおすすめです。</p></div></article>
        <article class="home-feature-card"><img src="media/rezona_home_room_party.webp?v=20260825" width="640" height="420" alt="グループで利用できる広いルーム" loading="lazy"><div><h3>多彩なルーム</h3><p>少人数からグループ利用まで、用途に合わせて選べます。</p></div></article>
        <article class="home-feature-card"><img src="media/rezona_home_menu_drinks.webp?v=20260825" width="640" height="420" alt="カラオケレゾナのドリンクバー" loading="lazy"><div><h3>ドリンクバー</h3><p>ソフトドリンク約25種類が飲み放題。</p></div></article>
        <article class="home-feature-card home-feature-card-icon"><img src="media/rezona_icon_ui_wifi.png?v=20260825" width="96" height="96" alt="" loading="lazy"><div><h3>無料Wi-Fi・充電器</h3><p>全室Wi-Fi対応。スマートフォン充電器も貸出しています。</p></div></article>
      </div>
    </div>`;
    quickFacts.after(featureSection);
  };

  const renderHomeNews = () => {
    const homeNewsList = document.querySelector(".home-news-section .news-list");
    if (!homeNewsList) return;
    homeNewsList.innerHTML = officialNewsItems
      .slice(0, 3)
      .map((item) => renderNewsItem(item, { wrap: true, idPrefix: "home-" }))
      .join("");
    homeNewsList.insertAdjacentHTML(
      "afterend",
      '<div class="home-news-all"><a href="contents/rezona_home.html?page=news">お知らせ一覧を見る <span class="ui-link-arrow" aria-hidden="true"></span></a></div>',
    );
  };

  const newsCategoryClass = (category) => {
    const categoryMap = {
      設備: "equipment",
      キャンペーン: "campaign",
      料金: "price",
      サービス: "service",
      お知らせ: "notice",
      店舗: "store",
      メニュー: "menu",
    };
    return categoryMap[category] || "default";
  };

  // お知らせ本文の1ブロック。文字列はそのまま段落に、
  // { label, lines } は「対象期間」などのラベル付き、{ label, items } は箇条書きにする。
  const renderNewsBlock = (block) => {
    if (typeof block === "string") return `<p>${escapeHtml(block)}</p>`;
    const lines = (block.lines || []).map((line) => `<p>${escapeHtml(line)}</p>`).join("");
    const items = (block.items || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    const value = `${lines}${items ? `<ul>${items}</ul>` : ""}`;
    return `<div class="news-index-term"><b>${escapeHtml(block.label)}</b><div>${value}</div></div>`;
  };

  // トップページ（wrap）は要約だけを出し、お知らせ一覧は本文を表示する。
  // 要約だけにすると、本文にしか書かれていない案内が読めなくなる。
  const renderNewsItem = (item, { wrap = false, idPrefix = "" } = {}) => {
    const compactBody =
      wrap && item.summary
        ? `<p>${escapeHtml(item.summary)}</p>`
        : (item.body || []).map(renderNewsBlock).join("");
    const article = `<details class="news-index-row${wrap ? " home-news-row" : ""} ui-disclosure" id="${escapeHtml(idPrefix + item.id)}">
      <summary class="ui-list-row">
        <span class="news-index-meta"><time datetime="${escapeHtml(item.date.replaceAll(".", "-"))}">${escapeHtml(item.date)}</time><span class="label news-category-tag news-category-${newsCategoryClass(item.category)}">${escapeHtml(item.category)}</span></span>
        <span class="news-index-title">${escapeHtml(item.title)}</span>
        <span class="news-index-arrow ui-row-arrow" aria-hidden="true"></span>
      </summary>
      <div class="news-index-body ui-disclosure-body">${compactBody}${item.related || ""}</div>
    </details>`;
    return wrap ? `<li>${article}</li>` : article;
  };

  const renderNews = () => {
    const newsArticles = document.querySelector(".news-articles");
    if (!newsArticles) return;
    document.body.classList.add("rezona-news-page", "news-page");
    document.querySelector("main > .page-hero")?.classList.add("news-page-hero");
    newsArticles.closest(".section")?.classList.add("news-page-section");
    newsArticles.classList.add("news-index-list", "rezona-container");
    newsArticles.innerHTML = officialNewsItems.map((item) => renderNewsItem(item)).join("");

    const intro = document.createElement("div");
    intro.className = "container rezona-container news-page-intro";
    intro.innerHTML = `<div class="section-head news-index-heading"><h2>お知らせ一覧</h2></div>`;
    newsArticles.before(intro);

    const related = document.createElement("section");
    related.className = "news-related-section";
    related.innerHTML = `
      <div class="container rezona-container">
        <aside class="news-quick-guide news-chat-guide" aria-label="よくあるご質問">
          <div class="news-chat-guide-copy">
            <h2>ご案内</h2>
            <div class="news-chat-guide-content">
              <p>ご質問は、画面右下のチャットからどうぞ。</p>
            </div>
          </div>
          <img class="news-faq-mascot" src="media/rezona_mascot_face.webp?v=20260825" width="320" height="320" alt="レゾナくん" loading="lazy">
        </aside>
      </div>`;
    newsArticles.after(related);
  };
  const setupGlobalHandlers = () => {
    const body = document.body;
    const menu = document.querySelector("[data-menu-button]");
    const nav = document.querySelector("[data-nav]");

    document.querySelectorAll(".fiction-note").forEach((note) => {
      note.innerHTML =
        '<span class="fiction-line">このWebサイトの内容は考察コンテンツのために作られたフィクションであり、</span><span class="fiction-line">実在の人物・団体とは一切関係がありません。</span>';
    });
    const setMenu = (open) => {
      if (!menu || !nav) return;
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
      nav.classList.toggle("is-open", open);
      body.classList.toggle("nav-open", open);
    };

    menu?.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
    nav
      ?.querySelectorAll("a")
      .forEach((anchor) => anchor.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    document
      .querySelectorAll('a[href*="rezona_staff.html"], a[href*="rezona_cmp_20260520.html"]')
      .forEach((anchor) => {
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
      });

    document.addEventListener("click", (event) => {
      if (
        location.protocol !== "file:" ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = event.target.closest("a[href]");
      if (!anchor || anchor.hasAttribute("download") || anchor.target) return;
      const raw = anchor.getAttribute("href");
      if (!raw || raw.startsWith("#") || /^(?:mailto:|tel:|javascript:)/i.test(raw)) return;
      const destination = new URL(raw, location.href);
      if (destination.protocol === "file:" && destination.pathname.endsWith("/")) {
        event.preventDefault();
        destination.pathname += "index.html";
        location.href = destination.href;
      }
    });
  };
  const applySharedComponentClasses = () => {
    document
      .querySelectorAll(".campaign-card, .room-card, .menu-card, .content-card")
      .forEach((card) => card.classList.add("ui-card"));
    document
      .querySelectorAll(".campaign-card")
      .forEach((card) => card.classList.add("ui-card-media"));
  };
  const revealPageCounterSeparator = () => {
    const separator = document.querySelector("#page-counter .sep");
    if (separator) separator.textContent = " / ";
  };
  // 実行順はDOMの前提関係を表す。テンプレート適用後に詳細ページを加工する。
  applyBasePageClass();
  createMascotCampaignTemplate();
  applyPageTemplate();
  enhanceCampaignDetail();
  customizeMascotCampaignTarget();
  applySongCampaignImages();
  renderCampaignGrid();
  applyCampaignPageClass();
  renderHome();
  renderHomeNews();
  if (officialPage === "rooms") renderRooms();
  if (officialPage === "menu") renderMenu();
  if (officialPage === "price") renderPrice();
  if (officialPage === "access") renderAccess();
  if (officialPage === "news") renderNews();
  normalizeInformationLayout();
  applySharedComponentClasses();
  revealPageCounterSeparator();
  setupGlobalHandlers();
})();
