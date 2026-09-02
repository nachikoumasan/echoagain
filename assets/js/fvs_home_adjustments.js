/**
 * fvs_home_adjustments.js — FVS公式TOPの情報階層とDOM配置を最終調整する。
 * 読み込み元: contents/fvs_home.html。
 * 依存: fvs_home.html の既存セクション、見出し、カード要素。
 */
(() => {
  "use strict";

  const moveAfter = (node, reference) => {
    if (node && reference) reference.after(node);
  };

  // 研究所について: 基本理念 → 所長挨拶 + 組織 → 沿革
  const aboutSection = document.getElementById("director");
  const aboutGrid = aboutSection?.querySelector(".about-top-grid");
  const philosophy = document.getElementById("philosophy");
  const director = aboutGrid?.querySelector(".about-director");
  const organizationSection = document.getElementById("organization");
  const organization = organizationSection?.querySelector(".about-organization");
  const structureGrid = organizationSection?.querySelector(".about-structure-grid");
  if (aboutGrid && philosophy && director && organization && organizationSection && structureGrid) {
    aboutSection.id = "philosophy-section";
    director.id = "director";
    organizationSection.id = "about-structure";
    organization.id = "organization";
    aboutGrid.replaceChildren(philosophy);
    structureGrid.prepend(director);
  }
  const aboutNav = document.querySelector("#about .page-nav-inner");
  if (aboutNav) {
    ["#philosophy", "#director", "#organization", "#history"].forEach((href) => {
      const link = aboutNav.querySelector(`a[href='${href}']`);
      if (link) aboutNav.append(link);
    });
  }
  // 研究領域: 3領域 → Mimoria → 研究環境の順に整える。
  const fieldsNav = document.querySelector("#fields .page-nav-inner");
  const researchAreas = document.getElementById("research-areas");
  const mimoria = document.getElementById("mimoria-overview");
  const environment = document.getElementById("institute-introduction");
  const areaHeading = researchAreas?.querySelector(".block-head h2");
  if (areaHeading) areaHeading.textContent = "研究領域";
  const areaLink = fieldsNav?.querySelector("a[href='#research-areas']");
  if (areaLink) areaLink.textContent = "研究領域";
  if (environment && mimoria) moveAfter(environment, mimoria);
  if (fieldsNav && !fieldsNav.querySelector("a[href='#institute-introduction']")) {
    const link = document.createElement("a");
    link.href = "#institute-introduction";
    link.textContent = "研究環境";
    fieldsNav.append(link);
  }

  // 実証研究: 主要プロジェクトを維持し、一般プロジェクトに歌唱研究を追加。
  const projectGrid = document.querySelector("#projects .research-project-grid");
  const singingProject = projectGrid?.querySelector('[data-project-key="singing"]');
  if (singingProject) {
    const image = singingProject.querySelector(":scope > img");
    const heading = singingProject.querySelector("h3");
    const description = singingProject.querySelector(".stack-body > p:not(.project-record-type)");
    const type = singingProject.querySelector(".project-record-type-label");
    if (image) {
      image.src = "media/fvs_environment_studio.webp?v=20260825";
      image.alt = "歌唱音声の収録スタジオ";
    }
    if (heading) heading.textContent = "歌唱表現研究";
    if (description) description.textContent = "2022〜2023年に収録された歌唱音声を対象に、発声の特徴や感情表現を分析しています。";
    if (type) type.textContent = "歌唱研究";
  }
})();
