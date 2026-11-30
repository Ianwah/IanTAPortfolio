const dsxPipelineZh = [
  {
    label: "STEP 01",
    title: "Creo 原生 STEP AP242 建模",
    body: "於 Creo 採用 mmns_abs 公制精度與底部中心 CSYS_OMNIVERSE_DATUM（Y-up、+Z 朝前）建立 19 個組件階層，包含 30 mm 中空機櫃框、2.00 mm 封閉薄殼 2U 機箱（BREP_WITH_VOIDS）與後側 Ø40 mm 液冷分歧管。",
    bullets: [
      "19 個 Creo 原生組件（STEP AP242 直轉）",
      "600 × 2100 × 1200 mm 機櫃框（30 mm 凹槽）",
      "2.00 mm 封閉薄殼 2U 液冷機箱 + 盲插 QD"
    ]
  },
  {
    label: "STEP 02",
    title: "非破壞性 Sublayer：工業材質與凹槽物理",
    body: "不更動原始 CAD 轉檔，以兩層非破壞性 Sublayer 依序疊加：① 自動解除 instanceable=true 並依命名規則綁定 4 組 OmniPBR.mdl 工業材質；② 套用 convexDecomposition 保留中空凹槽並掛載前後門與 2U 滑軌三大關節。",
    bullets: [
      "deinstance_subtree() 並確保 Y-up 正規化",
      "4 組 OmniPBR.mdl + UsdPreviewSurface 規則綁定",
      "Convex Decomposition 保留 540 × 2040 mm 內部淨空"
    ]
  },
  {
    label: "STEP 03",
    title: ".md 規格驅動驗收與兩階段純幾何干涉",
    body: "由 lc_rack_feature_spec.md 驅動無模擬（No-Play）幾何檢核，自動驗證 Datum、2U 包絡、六面薄殼壁厚與盲插 QD 同軸度，並以 UsdGeom.BBoxCache 粗篩搭配精確三角網格相交精篩抓出穿透干涉。",
    bullets: [
      "0.05 mm 平面聚類：六面薄殼實測 avg = 2.000 mm",
      "Supply 0.000 mm / Return 0.050 mm QD 同軸偏心",
      "排除 2U 凹槽 AABB(3) 誤報並抓出後門 CLASH(1)"
    ]
  },
  {
    label: "STEP 04",
    title: "三層 MEP 機房生成與即時熱電監控",
    body: "於自訂 Kit 109 Extension（my_company.dsx_lc_inspector）讀取 2D MEP JSON，以 PointInstancer 與 Sdf.Reference 生成三層液冷機房，並一鍵切換即時藍→綠→黃→紅發光熱電熱圖。",
    bullets: [
      "PointInstancer 鋪設 120 塊地板磚（自動區分穿孔磚）",
      "雙排面對面 8 座 Sdf.Reference 機櫃 + 2 座 In-Row CDU",
      "792.0 kW / PUE 1.08 / 63.8 °C 熱圖告警與無損還原"
    ]
  }
];

const dsxPipelineEn = [
  {
    label: "STEP 01",
    title: "Native Creo STEP AP242",
    body: "Modeled a 19-product Creo assembly in mmns_abs units anchored to a bottom-center CSYS_OMNIVERSE_DATUM (Y-up, +Z front), featuring a 30 mm hollow rack frame, a 2.00 mm shelled 2U server (BREP_WITH_VOIDS), and rear Ø40 mm coolant manifolds.",
    bullets: [
      "19-product Creo native assembly via direct STEP AP242",
      "600 × 2100 × 1200 mm frame with 30 mm hollow walls",
      "2.00 mm shelled 2U chassis + blind-mate QD ports"
    ]
  },
  {
    label: "STEP 02",
    title: "Non-Destructive Sublayers: OmniPBR & Cavity Physics",
    body: "Preserves raw CAD geometry untouched via two non-destructive Sublayers: (1) de-instances CAD prototypes and rule-binds 4 OmniPBR.mdl materials; (2) authors convexDecomposition cavity colliders and 3 articulated rack joints.",
    bullets: [
      "deinstance_subtree() + ensured Z-up to Y-up normalization",
      "4 rule-bound OmniPBR.mdl + UsdPreviewSurface shaders",
      "Convex Decomposition preserves 540 × 2040 mm cavity"
    ]
  },
  {
    label: "STEP 03",
    title: "Spec-Driven .md Audit & Two-Phase Clash Check",
    body: "Spec-driven geometry audit (lc_rack_feature_spec.md) running without rigid-body Play—verifying Datum, 2U envelope, 6-face shell thickness, QD coaxiality, and two-phase BBoxCache + exact triangle-mesh clash detection.",
    bullets: [
      "0.05 mm planar clustering: 2.000 mm shell (0.000 mm max err)",
      "Supply 0.000 mm / Return 0.050 mm QD coaxial offset",
      "Eliminates 2U AABB(3) false positive; flags rear CLASH(1)"
    ]
  },
  {
    label: "STEP 04",
    title: "3-Layer MEP Pod & Kit 109 Live Telemetry",
    body: "Custom Kit 109 Extension (my_company.dsx_lc_inspector) reconstructing a 3-layer liquid-cooled Pod from 2D MEP JSON via PointInstancer and Sdf.Reference, with live emissive thermal/power heatmaps and lossless MDL restore.",
    bullets: [
      "PointInstancer 120 raised-floor & cold-aisle airflow tiles",
      "Dual rows of 8 Sdf.Reference racks + 2 In-Row CDUs",
      "792.0 kW / PUE 1.08 / 63.8 °C heatmap & lossless restore"
    ]
  }
];

const isEnglish = document.documentElement.lang === "en";
const pipelineContent = isEnglish ? dsxPipelineEn : dsxPipelineZh;

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const pipelineTabs = [...document.querySelectorAll("[data-pipeline]")];
const pipelineDetail = document.querySelector("[data-pipeline-detail]");
const imageDialog = document.querySelector("[data-lightbox-dialog]");
const evidenceDialog = document.querySelector("[data-evidence-dialog]");
const sectionNavLinks = [...document.querySelectorAll("[data-section-nav]")];
const trackedSections = sectionNavLinks.map(link => ({
  link,
  section: document.getElementById(link.dataset.sectionNav)
}));

const updateHeader = () => header?.classList.toggle("scrolled", window.scrollY > 12);
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const updateSectionProgress = () => {
  const readingLine = window.scrollY + window.innerHeight * 0.36;
  let activeIndex = -1;
  trackedSections.forEach((item, index) => {
    if (item.section && item.section.offsetTop <= readingLine) activeIndex = index;
  });
  trackedSections.forEach((item, index) => {
    const active = index === activeIndex;
    item.link.classList.toggle("is-active", active);
    item.link.classList.toggle("is-passed", index < activeIndex);
    if (active) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  });
};
updateSectionProgress();
window.addEventListener("scroll", updateSectionProgress, { passive: true });
window.addEventListener("resize", updateSectionProgress);

navToggle?.addEventListener("click", () => {
  const open = nav?.classList.toggle("open") ?? false;
  navToggle.setAttribute("aria-expanded", String(open));
});
nav?.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

const renderPipelineTab = (index) => {
  const item = pipelineContent[index];
  if (!item || !pipelineDetail) return;
  pipelineTabs.forEach((tab, tabIndex) => {
    const active = tabIndex === index;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  pipelineDetail.innerHTML = "";
  const left = document.createElement("div");
  const label = document.createElement("span");
  label.className = "detail-label";
  label.textContent = item.label;
  const heading = document.createElement("h3");
  heading.textContent = item.title;
  const body = document.createElement("p");
  body.textContent = item.body;
  left.append(label, heading, body);

  const list = document.createElement("ul");
  item.bullets.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    list.append(li);
  });
  pipelineDetail.append(left, list);
};

pipelineTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => renderPipelineTab(index));
  tab.addEventListener("keydown", event => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + pipelineTabs.length) % pipelineTabs.length;
    pipelineTabs[nextIndex].focus();
    renderPipelineTab(nextIndex);
  });
});

document.querySelectorAll("[data-lightbox]").forEach(trigger => {
  trigger.addEventListener("click", () => {
    if (!imageDialog) return;
    const source = trigger.dataset.lightbox;
    const preview = trigger.querySelector("img");
    const caption = trigger.dataset.caption || preview?.alt || "";
    const imgEl = imageDialog.querySelector("img");
    imgEl.src = source;
    imgEl.alt = caption || (isEnglish ? "Technical evidence image" : "技術證據圖片");
    imageDialog.querySelector("p").textContent = caption;
    imageDialog.showModal();
  });
});

document.querySelectorAll("[data-svg-lightbox]").forEach(trigger => {
  trigger.addEventListener("click", () => {
    if (!evidenceDialog) return;
    const target = document.querySelector(trigger.dataset.svgLightbox);
    if (!target) return;
    const titleEl = evidenceDialog.querySelector("[data-evidence-title]");
    const bodyEl = evidenceDialog.querySelector("[data-evidence-body]");
    titleEl.textContent = trigger.dataset.modalTitle || (isEnglish ? "Pipeline Architecture" : "管線架構圖");
    bodyEl.innerHTML = "";
    const clone = target.cloneNode(true);
    clone.removeAttribute("id");
    bodyEl.append(clone);
    evidenceDialog.showModal();
  });
});

document.querySelectorAll("[data-evidence-modal]").forEach(trigger => {
  trigger.addEventListener("click", () => {
    if (!evidenceDialog) return;
    const tpl = document.getElementById(trigger.dataset.evidenceModal);
    if (!tpl) return;
    const titleEl = evidenceDialog.querySelector("[data-evidence-title]");
    const bodyEl = evidenceDialog.querySelector("[data-evidence-body]");
    titleEl.textContent = trigger.dataset.modalTitle || (isEnglish ? "Engineering Evidence" : "工程證據");
    bodyEl.innerHTML = "";
    bodyEl.append(tpl.content.cloneNode(true));
    evidenceDialog.showModal();
  });
});

[imageDialog, evidenceDialog].forEach(dlg => {
  if (!dlg) return;
  dlg.querySelector("[data-lightbox-close], [data-dialog-close]")?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", event => {
    const bounds = dlg.getBoundingClientRect();
    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;
    if (outside) dlg.close();
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: "0px 0px -30px" });
document.querySelectorAll(".reveal").forEach(item => observer.observe(item));
