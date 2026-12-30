/* Glass Shelf Companion. 빌드 결과물: 원본은 src/ (esbuild) */
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => GlassShelfCompanion
});
module.exports = __toCommonJS(main_exports);
var import_obsidian21 = require("obsidian");

// src/core.ts
var import_obsidian5 = require("obsidian");

// src/util.ts
var import_obsidian = require("obsidian");
var LANG_KO = (() => {
  try {
    return /^ko/i.test((0, import_obsidian.getLanguage)() || "en");
  } catch {
    return false;
  }
})();
var tr = (ko, en) => LANG_KO ? ko : en;
var INJECTED = "lg-injected";
var HIDDEN = "lg-hidden";
var SVG_NS = "http://www.w3.org/2000/svg";
var placeSugg = (pop, x, y, w) => {
  const set = (k, v) => {
    if (pop.style.getPropertyValue(k) !== v) pop.style.setProperty(k, v);
  };
  const left = parseFloat(pop.style.left);
  const top = parseFloat(pop.style.top);
  set("--lg-sx", `${Math.round((x - (isFinite(left) ? left : pop.offsetLeft)) * 10) / 10}px`);
  set("--lg-sy", `${Math.round((y - (isFinite(top) ? top : pop.offsetTop)) * 10) / 10}px`);
  set("--lg-sw", `${w}px`);
};
var newEl = (doc, tag) => doc.win.createEl(tag);
var els = (list) => Array.from(list);
var strs = (list) => Array.from(list);
var menuKey = function(t) {
  return t.closest(".tree-item-self, .nav-file-title, .nav-folder-title, .workspace-tab-header, .metadata-property, .cm-line, .clickable-icon, a, .internal-link") || t;
};
var laidOut = (el) => !!el && el.isConnected && el.offsetWidth > 0 && el.getClientRects().length > 0;
var layoutBottom = function(el) {
  const r = el.getBoundingClientRect();
  return r.top + r.height / 2 + el.offsetHeight / 2;
};
var unitVec = function(fx, fy, tx, ty) {
  const l = Math.hypot(tx - fx, ty - fy) || 1;
  return { ux: (tx - fx) / l, uy: (ty - fy) / l };
};
var isEl = (t) => !!t && t.nodeType === 1 && typeof t.closest === "function";
var tgPad = (cs, win) => {
  const p = parseFloat(cs.getPropertyValue("--lg-tg-pad")) || 2;
  const r = win.devicePixelRatio || 1;
  return Math.round(p * r) / r;
};
var THEME_NAME = "Glass Shelf";
var unscaled = (r, k) => new DOMRect(r.left + (r.width - r.width / k) / 2, r.top + (r.height - r.height / k) / 2, r.width / k, r.height / k);

// src/settings.ts
var DEFAULTS = {
  // 유리 투명도 0~10 단계 (클수록 덜 투명). 0 = 맑은 유리.
  // 1~5: 유리 뒤를 바탕색 쪽으로 바래게 (--lg-fade 0.45~0.7125). 6~10: 바램을 조금 낮추고 유리 뒤를 흐리게 (--lg-pill-blur 4~8px, 메뉴 흐림도 같이).
  // 계산은 applyBodyState
  glassLevel: 5,
  // 탭 줄 첫 줄에 지금 문서의 "폴더 / 파일" 경로를 보이고, 탭은 둘째 줄로 내린다
  showPath: true,
  webTint: true,
  // 편집창 탭 줄을 지금 문서가 든 폴더의 색(Notebook Navigator 가 보이면 그 폴더 배경색)으로 옅게 칠한다
  folderTint: true,
  // 편집창을 아래로 스크롤하면 탭 줄을 접고 문서 제목만 작게 남긴다 (사파리식)
  miniBar: true,
  // Obsidian 팝업(대화상자·명령 팔레트·미리보기·알림 등): false = 메뉴만큼 비침, true = 꽉 채움
  popupOpaque: false,
  // 좌우 패널 뒤로 바탕화면이 흐리게 비치게 (Windows 11 아크릴, 사용자 요청)
  sideAcrylic: false,
  // 굴절(가장자리에서 뒤 배경이 휘어 보이는 효과)
  refraction: true,
  // 컴팩트 모드: 버튼 누름 효과를 줄이는 곳. "off" = 끔, "pc" = PC 만, "pcTablet" = PC·태블릿 (휴대폰은 늘 원래 효과)
  reduceMotion: "pc",
  // 토글·슬라이더 색: "green" = iOS 색(토글 초록, 슬라이더 파랑), "accent" = 둘 다 Obsidian 강조색
  toggleColor: "green",
  // 유리 틴트: "none" = 투명, "accent" = Obsidian 강조색, "obsidian" = Obsidian 기본 보라, "custom" = tintColor
  tint: "none",
  tintColor: "#ffffff",
  // 틴트 세기 1~10 단계 (10 = 색 40%)
  tintLevel: 5,
  // 틴트 때 유리 안 기호·글자를 흰색으로 (라이트 모드용. 다크 모드는 원래 흰색)
  tintWhiteInk: false,
  // 할 일 체크박스: 모양 "check" = 색 원에 체크가 뚫린 모양, "ring" = 테두리 원 안에 띄운 작은 원
  taskStyle: "check",
  // 체크박스 색: "yellow" = 노랑, "accent" = Obsidian 강조색, "custom" = taskColorCustom
  taskColor: "accent",
  taskColorCustom: "#fac800",
  // 파일 탐색기 폴더 기호 색: "blue" = 테마 기본 파랑, "accent" = Obsidian 강조색, "custom" = folderColorCustom
  folderColor: "blue",
  folderColorCustom: "#5fb0eb",
  // 창 제어 버튼(최소화·최대화·닫기)을 평소엔 작은 점으로, 올리면 제 크기로 (Windows·Linux)
  compactWindowControls: true,
  // 패널 탭 전환 효과, 왼쪽·오른쪽 패널 따로 (사용자 요청): "lens" = 렌즈가 옮겨 간다, "none" = 효과 없이 선택한 탭이 강조색 알약,
  // "list" = 탭을 한 줄에 하나씩 세로로 늘어놓는다(휴대폰은 렌즈), "widget" = 탭 묶음마다 둥근 카드(데스크톱만, 그 밖은 렌즈)
  tabAnimLeft: "lens",
  tabAnimRight: "lens",
  // 패널 탭 알약을 좌우 끝까지 넓게 (맨 위 묶음은 한 줄 내려서)
  tabWide: true,
  // 패널 탭 표시 방법 (사용자 요청): "icon" = 기호만, "both" = 기호 오른쪽에 이름, "name" = 이름만.
  // 탭이 하나뿐이면 설정과 상관없이 이름이 붙는다. 렌즈·심플 패널에만 쓰인다(목록·위젯은 제 방식)
  tabLabel: "both",
  // 태블릿 서랍 아래 칸에 함께 볼 보기 종류, 서랍마다 (체험, 사용자 요청, drawer-split.ts)
  drawerBottom: {},
  // 제목(h1~h6) 밑 가로줄 (CSS: body.lg-hrule)
  headingRule: false,
  // 파일 탐색기 줄무늬
  fileStripes: false,
  // 파일 탐색기 들여쓰기 세로줄 (끄면 CSS: body.lg-no-guides)
  fileGuides: true,
  // 파일 탐색기 기호: "none" = 없음, "finder" = 테마의 입체 폴더·문서 기호, "line" = Obsidian 닫힌 폴더 기호(폴더만)
  fileIcons: "finder",
  // 모바일 파일 탐색기 줄 위아래 간격 좁게 (CSS: body.lg-nav-compact)
  navCompact: false
};
var OLD_DEVICE_KEYS = ["liquid-glass-device-only", "liquid-glass-device-settings"];
var OBSIDIAN_PURPLE = "hsl(258 88% 66%)";
var migrateTabAnim = function(o) {
  if (o.tabAnimLeft == null && typeof o.tabAnim === "string") {
    const anim = o.tabAnim;
    const sides = typeof o.tabListSides === "string" ? o.tabListSides : "both";
    const of = (side) => anim !== "list" ? anim : sides === "both" || sides === side ? "list" : "lens";
    o.tabAnimLeft = of("left");
    o.tabAnimRight = of("right");
  }
  delete o.tabAnim;
  delete o.tabListSides;
};
var migrateTabLabel = function(o) {
  if (o.tabLabel == null && typeof o.tabNames === "boolean") o.tabLabel = o.tabNames ? "both" : "icon";
  delete o.tabNames;
};
var migrateGlassLevel = function(o) {
  if (o.glassLevel == null && typeof o.frostLevel === "number") {
    o.glassLevel = Math.min(10, 5 + Math.max(0, Math.round(o.frostLevel)));
  }
  delete o.frostLevel;
};

// src/constants.ts
var HOVER_ICON = ".clickable-icon, .mod-root .workspace-tab-header-inner-close-button, .bases-toolbar .bases-toolbar-item > .text-icon-button, .bases-kanban-column-footer > .text-icon-button";
var HOVER_GLASS = [
  ".clickable-icon",
  ".mod-root .workspace-tab-header-inner-close-button",
  ".workspace-drawer-vault-switcher",
  ".bases-toolbar .bases-toolbar-item > .text-icon-button",
  ".bases-kanban-column-footer > .text-icon-button",
  ".mod-left-split .workspace-tab-header",
  ".mod-right-split .workspace-tab-header",
  // 위젯 조절 표시를 펼쳤을 때의 위아래 화살표 (탭 기호처럼 한 자리)
  ".lg-wg-open > .lg-wg-dots > .lg-wg-arrow",
  "body.lg-wc-compact .titlebar-button-container.mod-right .titlebar-button",
  "input.task-list-item-checkbox"
].join(", ");
var PRESS_POP = [
  ".mod-root .workspace-tab-header-new-tab .clickable-icon",
  ".mod-root .workspace-tab-header-tab-list .clickable-icon",
  ".sidebar-toggle-button .clickable-icon",
  ".view-actions > .clickable-icon",
  ".lg-nav-more",
  ".lg-nav-rest > .clickable-icon",
  ".lg-panel-toggle",
  ".lg-tab-mode",
  ".lg-act-btn",
  ".lg-rib-menu",
  ".workspace-drawer-vault-actions .clickable-icon",
  ".graph-controls.is-close .graph-controls-button",
  // Bases 칸반 목록 아래 추가 버튼 (사용자 요청, 유리가 ::after 라 같은 효과가 그대로 걸린다)
  ".bases-kanban-column-footer > .text-icon-button"
].join(", ");
var MORPH_DASH = 30;
var BASES_MENU_BTN = ":is(.bases-toolbar-views-menu, .bases-toolbar-result-count, .bases-toolbar-sort-menu, .bases-toolbar-group-menu, .bases-toolbar-filter-menu, .bases-toolbar-properties-menu) > .text-icon-button";
var PRESS_ABORT_RATE = 2;
var HOLD_EASE_SPAN = 0.14;
var PRESS_POP_K = 1.2;
var PRESS_GROW_K = 0.6;
var PRESS_SLOP = 10;
var MORPH_OVERSHOOT = 5;
var MORPH_NUDGE = 3;
var MENU_DROP = 6;
var PHONE_VAULT = ".workspace-drawer-header-left";
var PHONE_MORE = ".workspace-drawer-tab-menu";
var ACT_MAX = 5;
var NAV_SEARCH_MAX = 240;
var NAV_SEARCH_MIN = 120;
var EASE = {
  move: "cubic-bezier(0.65, 0, 0.35, 1)",
  settle: "cubic-bezier(0.3, 0, 0.2, 1)",
  pop: "cubic-bezier(0.3, 1.3, 0.5, 1)",
  exit: "cubic-bezier(0.4, 0, 1, 1)",
  burst: "cubic-bezier(0.2, 0.7, 0.3, 1)",
  ret: "cubic-bezier(0.45, 0, 0.35, 1)",
  press: "cubic-bezier(0.3, 0, 0.3, 1)"
};
var STRIPE_FOLLOW_MS = 400;
var DRAG_SCROLL_ZONE = 48;
var DRAG_SCROLL_MAX = 14;
var TASK_PRESS_MS = 260;
var MENU_MOVE_MS = 240;
var PANEL_TOGGLES = ".sidebar-toggle-button .clickable-icon, .lg-panel-toggle";
var RIPPLE_K = 6;
var RIPPLE_HOLD = 0.6;
var MENU_RIPPLE_FROM = 0.5;
var TAB_RIPPLE_K = 16;
var PRESS_RIPPLE = [
  ".lg-kb-group .clickable-icon",
  ".lg-tab-tools .clickable-icon",
  ".lg-tab-nav .clickable-icon",
  ".lg-nav-run .clickable-icon",
  ".lg-path-pill .clickable-icon",
  ".side-dock-actions .side-dock-ribbon-action",
  ".side-dock-settings .side-dock-ribbon-action",
  "body.lg-wc-compact .titlebar-button-container.mod-right .titlebar-button"
].join(", ");
var PRESS_PILL = ".lg-kb-group, .lg-tab-tools, .lg-tab-nav, .lg-nav-run, .lg-path-pill, .side-dock-actions, .side-dock-settings, .workspace-tab-header-container-inner, .titlebar-button-container.mod-right, .workspace-drawer-vault-switcher";
var PRESS_GROUP = ".lg-kb-group, .lg-tab-tools, .lg-tab-nav, .lg-nav-run, .lg-path-pill";
var GROUP_PRESS_K = 0.5;
var PRESS_SCALE = [
  ".lg-kb-group .clickable-icon",
  ".lg-tab-tools .clickable-icon",
  ".lg-tab-nav .clickable-icon",
  ".lg-nav-run .clickable-icon",
  ".lg-path-pill .clickable-icon",
  ".side-dock-actions .side-dock-ribbon-action",
  ".side-dock-settings .side-dock-ribbon-action",
  "body.lg-wc-compact .titlebar-button-container.mod-right .titlebar-button",
  ".mod-left-split .workspace-tab-header-container .workspace-tab-header",
  ".mod-right-split .workspace-tab-header-container .workspace-tab-header",
  ".workspace-drawer-vault-switcher"
].join(", ");
var MOBILE_PRESS_POP = [
  ".sidebar-toggle-button.mod-raised",
  ".workspace-drawer-header-icon.mod-raised",
  ".workspace-drawer-tab-menu",
  ".modal-close-button.mod-raised",
  ".modal-header-button.mod-raised",
  ".modal-setting-back-button.mod-raised",
  ".mobile-toolbar-floating-options",
  ".mobile-tab-switcher-menu-spacer > .clickable-icon"
].join(", ");
var MOBILE_PRESS_PILL = ".is-floating-nav .mobile-navbar.mod-raised, .view-header .view-actions.mod-raised, .mobile-toolbar-options-list-container.mod-raised, .workspace-drawer-tab-options-list, .mobile-tab-switcher-menu-button, body.is-tablet .canvas-menu, body.is-tablet .canvas-controls > .canvas-control-group, body.is-tablet .canvas-controls > .canvas-card-menu";
var MOBILE_PRESS_BTN = ".clickable-icon, button, .mobile-navbar-action, .mobile-toolbar-option, .workspace-tab-header, .mobile-tab-switcher-menu-button, .canvas-control-item, .canvas-card-menu-button";
var MENU_POP = 4;
var MINI_TOP = 40;
var MINI_STEP = 24;
var MINI_HOLD = 400;
var MINI_MS = 280;
var MINI_EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
var MINI_PULL = 0.3;
var KB_GROUP_ICONS = ["lucide-plus-circle", "lucide-archive", "lucide-file-text"];
var KB_LANE_MS = 300;
var KB_PILL_DOT = 1;
var KB_DASH_MS = 300;
var LIFT_KEEP_LIGHT = 0.75;
var LIFT_BLACK = 0.6;
var LIFT_KEEP_DARK = 0.25;
var LIFT_WHITE = 0.45;
var HOST_DOM = [
  ".workspace-split.mod-root",
  ".workspace-tabs .workspace-tab-header-container",
  ".workspace-tab-header-container-inner",
  ".workspace-ribbon",
  ".workspace-leaf-content .view-header .view-actions"
];
var MAGNET_COMPACT = 0.6;
var PANEL_ANIM_MS = 300;
var FIT_SETTLE_MS = 150;
var STARTUP_QUIET_MS = 5e3;

// src/refract.ts
var import_obsidian2 = require("obsidian");
var FILTER_PAD = 4;
var FILTER_SLACK_W = 2e3;
var REFRACT_TARGETS = [
  [".lg-nav-more, .lg-nav-rest > .clickable-icon, .lg-panel-toggle, .lg-tab-mode, .lg-rib-menu", 32],
  [".mod-root .workspace-tab-header-new-tab .clickable-icon, .mod-root .workspace-tab-header-tab-list .clickable-icon", 32],
  [".sidebar-toggle-button .clickable-icon, .workspace-drawer-vault-actions .clickable-icon", 32],
  [".graph-controls.is-close .graph-controls-button", 32],
  [".lg-tab-nav, .lg-nav-run, .lg-path-pill, .side-dock-actions, .workspace-drawer-vault-switcher, .status-bar, .lg-kb-group, .lg-tab-tools", 26],
  [".mod-left-split .workspace-tab-header-container-inner, .mod-right-split .workspace-tab-header-container-inner", 26],
  // 캔버스 알약: 카드 도구 막대, 오른쪽 조작 버튼 묶음, 옮겨 온 카드 추가 버튼 묶음 (사용자 요청)
  [".canvas-menu, .canvas-controls > .canvas-control-group, .canvas-controls > .canvas-card-menu", 26],
  [".mod-root .workspace-tab-header-container .workspace-tab-header.is-active", 23],
  [".titlebar-button-container.mod-right", 26],
  // Bases 툴바 버튼: 알약은 다른 알약, 기호만 있는 원은 다른 원 버튼과 같은 세기 (사용자 지적: 알약과 값이 달랐다)
  [".bases-toolbar .bases-toolbar-item:not(.bases-toolbar-search, .bases-toolbar-new-item-menu) > .text-icon-button", 26],
  // Bases 칸반 목록 아래 추가 버튼도 툴바 원형 버튼과 같다 (사용자 요청)
  [".bases-toolbar :is(.bases-toolbar-search, .bases-toolbar-new-item-menu) > .text-icon-button, .bases-kanban-column-footer > .text-icon-button", 32]
];
var REFRACT_TARGETS_MOBILE = [
  [".mobile-navbar.mod-raised, .view-header .view-actions.mod-raised, .mobile-toolbar-options-list-container.mod-raised", 26],
  [".workspace-drawer-tab-options-list", 26],
  [".view-header .sidebar-toggle-button.mod-raised, .workspace-drawer-header-icon.mod-raised, .workspace-drawer-tab-menu, .modal-close-button.mod-raised, .modal-header-button.mod-raised", 32]
];
var CAN_REFRACT = !import_obsidian2.Platform.isIosApp;
var REFRACT_SPREAD = 0.6;
var BEZEL_RATIO = import_obsidian2.Platform.isMobile ? 0.84 : 0.8;
var BEZEL_MAX = import_obsidian2.Platform.isMobile ? 24 : 14;
var HOVER_REFRACT = { strength: 6, bezel: 0.5, spread: REFRACT_SPREAD, bezelMax: BEZEL_MAX };
var LENS_MINIFY = 1.2;
var LENS_MINIFY_FLAT = 0.7;
var LENS_MINIFY_EDGE = 0.5;
var pillT = function(px, py, ax, ay, rxr) {
  const b = ay;
  const rx = Math.min(rxr * 2 * ay, ax);
  const s = b / rx;
  const X = Math.abs(px) * s;
  const C = (ax - rx) * s;
  const Y = Math.abs(py);
  if (C <= 1e-9) return Math.hypot(px / ax, py / ay);
  const t1 = Y / b;
  if (X <= C * t1) return t1;
  const A = C * C - b * b, B = -2 * X * C, K = X * X + Y * Y;
  if (Math.abs(A) < 1e-9) return K / (2 * X * C);
  const d = Math.sqrt(Math.max(0, B * B - 4 * A * K));
  const r = [(-B - d) / (2 * A), (-B + d) / (2 * A)].filter((v) => v > 0 && X >= C * v - 1e-9).sort((p, q) => p - q);
  return r.length ? r[0] : Math.hypot(px / ax, py / ay);
};
var LENS_DEFAULT = { minify: LENS_MINIFY, flat: LENS_MINIFY_FLAT, edge: LENS_MINIFY_EDGE, reach: 1, shape: 1 };
var LENS_TOGGLE = { minify: 1.2, flat: 0.9, edge: 0.1, reach: 0.86, shape: 1 };
var LENS_SLIDER = { minify: 1, flat: 0.9, edge: 0.2, reach: 0.55, shape: 1 };
var MAP_CACHE = 200;
var WARM_MAX = 40;
var SHADE_SLACK = 12;
var SHADE_PAD = 40;
var LENS_SHADE = 0.04;
var LENS_TAB = { minify: 1.2, flat: 0.94, edge: 2, reach: 1.1, shape: 1, line: true, box: true };
var LENS_TAB_PC = { ...LENS_TAB, minify: 1.25 };
var LENS_TAB_TEXT = { minify: 1, flat: 0.6, edge: 0.2, reach: 0.9, shape: 1 };
var PRESS_WHITE = "var(--lg-press)";
var FILTER_CACHE = import_obsidian2.Platform.isMobile ? 80 : 160;
var PRESS_IMG = "var(--lg-cres-img), none";
var Refractor = class {
  constructor() {
    this.enabled = false;
    this.paused = false;
    this.held = null;
    this.warm = [];
    this.warmIO = null;
    this.warmTimer = 0;
    this.bakeQueue = /* @__PURE__ */ new Set();
    this.bakeIdle = 0;
    this.stores = /* @__PURE__ */ new Map();
    this.maps = /* @__PURE__ */ new Map();
    this.resizeObs = new ResizeObserver((entries) => {
      for (const e of entries) {
        const el = e.target;
        if (!el.lgRefract) continue;
        window.clearTimeout(el.lgRfTimer);
        el.lgRfTimer = window.setTimeout(() => el.lgRefract && this.update(el), 150);
      }
    });
    this.tracked = /* @__PURE__ */ new Set();
  }
  setEnabled(on) {
    this.enabled = on;
    if (!on) {
      this.tracked.forEach((el) => {
        el.style.removeProperty("--lg-refract");
        this.resizeObs.unobserve(el);
        delete el.lgRefract;
      });
      this.tracked.clear();
    }
  }
  // 휴대폰 메뉴 시트·서랍이 보이는 동안 굴절을 멈춘다: 시트·서랍이 움직이는 동안 그 위아래 유리의 굴절 필터(SVG 변위)가
  // 매 프레임 다시 계산돼 끊겼다 (사용자 지적, 휴대폰 녹화 측정: 움직이는 동안 프레임 간격 평균 약 32ms → 굴절을 끄면 약 21ms,
  // 같은 크기의 빈 시트를 올릴 때와 같다). 시트와 어둡게 덮는 층 아래라 굴절이 빠져도 거의 보이지 않는다.
  // 뗀 값은 그대로 들고 있다가 되붙인다: 되붙일 때 다시 재면(update) 요소마다 폭을 읽고 쓰기를 번갈아 해 레이아웃을 여러 번 다시 했다.
  // 값이 없는 요소는 건드리지 않는다(걸 때마다 그 아래 요소 전체의 스타일을 다시 계산한다)
  setPaused(on) {
    if (this.paused === on) return;
    this.paused = on;
    if (on) {
      this.held = /* @__PURE__ */ new Map();
      this.tracked.forEach((el) => {
        const v = el.style.getPropertyValue("--lg-refract");
        if (!v) return;
        this.held.set(el, v);
        el.style.removeProperty("--lg-refract");
      });
    } else {
      const held = this.held || /* @__PURE__ */ new Map();
      this.held = null;
      this.tracked.forEach((el) => {
        if (!el.isConnected || !el.lgRefract) return;
        const v = held.get(el);
        const stale = el.lgRfStale;
        el.lgRfStale = false;
        if (v && !stale && el.ownerDocument.getElementById(v.slice(5, -1))) el.style.setProperty("--lg-refract", v);
        else this.update(el);
      });
    }
  }
  // 휴대폰에서 서랍을 처음 열 때 서랍 안 유리의 지도를 그 자리에서 굽느라 끊겼다 (사용자 지적, 휴대폰을 새로 켠 뒤 측정: 첫 열기에 지도 굽기 약 45ms).
  // 그 지도들의 크기·값을 기억해 두었다가(최근 WARM_MAX 개) 다음에 켤 때 화면이 준비된 뒤 쉬는 틈에 굽는다. 쓰는 곳은 그대로 filterFor 가 캐시에서 찾는다
  noteWarm(sig) {
    if (!this.warmIO) return;
    const i = this.warm.indexOf(sig);
    if (i >= 0) this.warm.splice(i, 1);
    this.warm.push(sig);
    if (this.warm.length > WARM_MAX) this.warm.shift();
    window.clearTimeout(this.warmTimer);
    this.warmTimer = window.setTimeout(() => this.warmIO && this.warmIO.save(this.warm), 2e3);
  }
  warmUp() {
    if (!this.warmIO || !this.enabled) return;
    const v = this.warmIO.load();
    const list = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
    this.warm = list.slice(-WARM_MAX);
    const todo = [...this.warm];
    const idle = (fn) => window.requestIdleCallback ? window.requestIdleCallback(fn, { timeout: 3e3 }) : window.setTimeout(fn, 50);
    const next = () => idle((dl) => {
      while (todo.length && (!dl || dl.timeRemaining() > 8)) {
        const [w, h, bezel, spread, bezelMax] = todo.shift().split("|").map(Number);
        if (!(w >= 4 && h >= 4)) continue;
        const mapKey = `${w}x${h}-b${Math.round(bezel * 100)}-s${Math.round(spread * 100)}-m${Math.round(bezelMax * 10)}`;
        if (this.maps.has(mapKey)) continue;
        try {
          this.maps.set(mapKey, { url: this.bakeMap(w, h, false, bezel, spread, bezelMax) });
        } catch (err) {
          console.error("[glass-shelf] warm", err);
          return;
        }
        if (this.maps.size > MAP_CACHE) this.maps.delete(this.maps.keys().next().value);
      }
      if (todo.length && this.enabled) next();
    });
    next();
  }
  // 문서에서 떨어진 요소는 감시를 끊고 목록에서 뺀다 (닫힌 탭 헤더 등)
  prune() {
    for (const el of this.tracked) {
      if (el.isConnected) continue;
      window.clearTimeout(el.lgRfTimer);
      this.resizeObs.unobserve(el);
      this.tracked.delete(el);
    }
  }
  destroy() {
    this.setEnabled(false);
    this.resizeObs.disconnect();
    this.stores.forEach((st) => st.svg.remove());
    this.stores.clear();
  }
  store(doc) {
    let st = this.stores.get(doc);
    if (st && st.svg.isConnected) return st;
    const svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "lg-svg-defs " + INJECTED);
    svg.setAttribute("color-interpolation-filters", "sRGB");
    const defs = doc.createElementNS(SVG_NS, "defs");
    svg.appendChild(defs);
    doc.body.appendChild(svg);
    st = { svg, defs, filters: /* @__PURE__ */ new Map() };
    this.stores.set(doc, st);
    return st;
  }
  // strength: 휘는 세기(px), chroma: 색수차 여부, w/h를 주면 그 크기로 고정
  // outward: true면 탭 렌즈·토글 렌즈용 축소 렌즈(가운데는 작게, 테두리로 갈수록 크게, bakeLensMap),
  // false면 가장자리에서 안쪽 내용을 끌어와 가장자리가 부풀어 보인다(bakeMap)
  attach(el, strength, chroma, w, h, outward, look) {
    if (!this.enabled) return;
    const o = el.lgRefract;
    const cur = el.style.getPropertyValue("--lg-refract").match(/url\(#([^)]+)\)/);
    if (o && cur && this.tracked.has(el) && o.strength === strength && o.chroma === chroma && o.w === w && o.h === h && o.outward === !!outward && o.look === look && el.ownerDocument.getElementById(cur[1])) return;
    el.lgRefract = { strength, chroma, w, h, outward: !!outward, look };
    if (!this.tracked.has(el)) {
      this.tracked.add(el);
      if (!w) this.resizeObs.observe(el);
    }
    this.update(el);
  }
  // now 가 아니면 아직 없는 지도는 그 자리에서 굽지 않고 쉬는 틈에 굽는다(그동안은 굴절 없이 또는 예전 크기 지도로 둔다).
  // 시작할 때 화면을 처음 맞추며 모든 유리 버튼의 지도를 한꺼번에 굽느라 첫 화면이 늦었다 (사용자 지적, 측정: 한 번에 약 290ms 중 대부분)
  update(el, now = false) {
    if (this.paused) {
      el.lgRfStale = true;
      return;
    }
    if (!el.isConnected) {
      this.tracked.delete(el);
      this.resizeObs.unobserve(el);
      return;
    }
    const o = el.lgRefract;
    const w = o.w || Math.round(el.offsetWidth);
    const h = o.h || Math.round(el.offsetHeight);
    if (w < 4 || h < 4) return;
    if (!now && !this.maps.has(this.mapKeyOf(w, h, o.outward, o.look ? o.look.bezel : BEZEL_RATIO, o.look ? o.look.spread : REFRACT_SPREAD, o.look && o.look.lens || LENS_DEFAULT, BEZEL_MAX))) {
      this.queueBake(el);
      return;
    }
    const id = this.filterFor(w, h, o.strength, o.chroma, o.outward, el.ownerDocument, o.look ? o.look.bezel : BEZEL_RATIO, o.look ? o.look.spread : REFRACT_SPREAD, o.look && o.look.lens);
    const v = `url(#${id})`;
    if (el.style.getPropertyValue("--lg-refract") !== v) el.style.setProperty("--lg-refract", v);
  }
  // 쉬는 틈에 구워 건다 (한 번에 쉬는 시간 안에서만, 남으면 다음 쉬는 틈에)
  queueBake(el) {
    this.bakeQueue.add(el);
    if (this.bakeIdle) return;
    const win = el.ownerDocument.defaultView || window;
    const idle = (fn) => win.requestIdleCallback ? win.requestIdleCallback(fn, { timeout: 1e3 }) : win.setTimeout(fn, 50);
    const run = (dl) => {
      this.bakeIdle = 0;
      if (!this.enabled) return this.bakeQueue.clear();
      const t0 = performance.now();
      for (const e of this.bakeQueue) {
        if (dl && (dl.didTimeout ? performance.now() - t0 > 6 : dl.timeRemaining() < 4)) break;
        this.bakeQueue.delete(e);
        if (e.lgRefract && this.tracked.has(e)) this.update(e, true);
      }
      if (this.bakeQueue.size) this.bakeIdle = 1;
      if (this.bakeQueue.size) idle(run);
    };
    this.bakeIdle = 1;
    idle(run);
  }
  // 지도 캐시 키 (filterFor 와 같은 규칙)
  mapKeyOf(w, h, outward, bezel, spread, lens, bezelMax) {
    if (outward) {
      const lensTag = lens === LENS_DEFAULT ? "lens" : `lens-${[lens.minify, lens.flat, lens.edge, lens.reach, lens.shape || 2].join("-").replace(/\./g, "p")}${lens.line ? "-ln" : ""}${lens.box ? "-bx" : ""}`;
      return `${w}x${h}-${lensTag}`;
    }
    return `${w}x${h}-b${Math.round(bezel * 100)}-s${Math.round(spread * 100)}-m${Math.round(bezelMax * 10)}`;
  }
  // bezel: 굴절이 일어나는 가장자리 폭 (반지름 대비 비율)
  // 지도가 없는 곳은 무변위(회색 128) 바탕으로 채워, 필터 결과에 투명한 곳이 생기지 않게 한다 (안전장치)
  // bezel 을 주지 않으면 기본 비율 (데스크톱 0.6, 모바일은 버튼이 커서 가장자리를 더 넓게 0.75)
  // shadeTag: 탭 렌즈만. 주면 렌즈 안에서 탭 줄 알약 밖(패널 바탕)에서 끌려온 픽셀만 LENS_SHADE 만큼 어둡게 하는 필터를 렌즈마다 따로 만든다.
  // 알약 모양 그림(feImage, 자리는 shadeAt 이 매 프레임 옮긴다)을 렌즈와 같은 지도로 휘게 해, 굴절된 픽셀이 어디서 왔는지 안다
  filterFor(w, h, strength, chroma, outward, doc = document, bezel = BEZEL_RATIO, spread = REFRACT_SPREAD, lens = LENS_DEFAULT, bezelMax = BEZEL_MAX, shadeTag = "") {
    const bz = Math.round(bezel * 100);
    const sp = Math.round(spread * 100);
    const lensTag = lens === LENS_DEFAULT ? "lens" : `lens-${[lens.minify, lens.flat, lens.edge, lens.reach, lens.shape || 2].join("-").replace(/\./g, "p")}${lens.line ? "-ln" : ""}${lens.box ? "-bx" : ""}`;
    const bm = Math.round(bezelMax * 10);
    const shade = outward && !chroma && shadeTag ? shadeTag : "";
    const mapKey = this.mapKeyOf(w, h, outward, bezel, spread, lens, bezelMax);
    let baked = this.maps.get(mapKey);
    if (baked) this.maps.delete(mapKey);
    else {
      baked = outward ? this.bakeLensMap(w, h, lens) : { url: this.bakeMap(w, h, false, bezel, spread, bezelMax) };
      if (!outward) this.noteWarm(`${w}|${h}|${bezel}|${spread}|${bezelMax}`);
    }
    this.maps.set(mapKey, baked);
    if (this.maps.size > MAP_CACHE) this.maps.delete(this.maps.keys().next().value);
    const map = baked.url;
    if (outward) strength = baked.scale;
    const key = outward ? `lg-rf-${w}x${h}-${lensTag}${shade ? `-sh${shade}` : ""}` : `lg-rf-${w}x${h}-${String(strength).replace(/\./g, "p")}${chroma ? "c" : ""}-b${bz}-s${sp}-m${bm}`;
    const st = this.store(doc);
    const kept = st.filters.get(key);
    if (kept) {
      st.filters.delete(key);
      st.filters.set(key, kept);
      return key;
    }
    const f = doc.createElementNS(SVG_NS, "filter");
    f.setAttribute("id", key);
    f.setAttribute("x", "0");
    f.setAttribute("y", "0");
    f.setAttribute("width", String(w + FILTER_PAD + FILTER_SLACK_W));
    f.setAttribute("height", String(h + FILTER_PAD));
    f.setAttribute("filterUnits", "userSpaceOnUse");
    f.setAttribute("color-interpolation-filters", "sRGB");
    const flood = doc.createElementNS(SVG_NS, "feFlood");
    flood.setAttribute("flood-color", "rgb(128,128,128)");
    flood.setAttribute("flood-opacity", "1");
    flood.setAttribute("result", "neutral");
    f.appendChild(flood);
    const img = doc.createElementNS(SVG_NS, "feImage");
    img.setAttribute("href", map);
    img.setAttribute("x", "0");
    img.setAttribute("y", "0");
    img.setAttribute("width", String(w));
    img.setAttribute("height", String(h));
    img.setAttribute("preserveAspectRatio", "none");
    img.setAttribute("result", "mapimg");
    f.appendChild(img);
    const comp = doc.createElementNS(SVG_NS, "feComposite");
    comp.setAttribute("in", "mapimg");
    comp.setAttribute("in2", "neutral");
    comp.setAttribute("operator", "over");
    comp.setAttribute("result", "map");
    f.appendChild(comp);
    const disp = (scale, result, input = "SourceGraphic") => {
      const d = doc.createElementNS(SVG_NS, "feDisplacementMap");
      d.setAttribute("in", input);
      d.setAttribute("in2", "map");
      d.setAttribute("scale", String(scale));
      d.setAttribute("xChannelSelector", "R");
      d.setAttribute("yChannelSelector", "G");
      d.setAttribute("result", result);
      f.appendChild(d);
    };
    const keep = (input, row, result) => {
      const m = doc.createElementNS(SVG_NS, "feColorMatrix");
      m.setAttribute("in", input);
      m.setAttribute("type", "matrix");
      const rows = ["0 0 0 0 0", "0 0 0 0 0", "0 0 0 0 0"];
      rows[row] = ["1 0 0 0 0", "0 1 0 0 0", "0 0 1 0 0"][row];
      m.setAttribute("values", `${rows.join(" ")} 0 0 0 1 0`);
      m.setAttribute("result", result);
      f.appendChild(m);
    };
    const blend = (a, b, result) => {
      const bl = doc.createElementNS(SVG_NS, "feBlend");
      bl.setAttribute("in", a);
      bl.setAttribute("in2", b);
      bl.setAttribute("mode", "screen");
      if (result) bl.setAttribute("result", result);
      f.appendChild(bl);
    };
    if (chroma) {
      disp(strength, "dr");
      disp(strength * 1.02, "dg");
      disp(strength * 1.04, "db");
      keep("dr", 0, "r");
      keep("dg", 1, "g");
      keep("db", 2, "b");
      blend("r", "g", "rg");
      blend("rg", "b");
    } else if (shade && import_obsidian2.Platform.isPhone) {
      const ci = doc.createElementNS(SVG_NS, "feImage");
      ci.setAttribute("preserveAspectRatio", "none");
      ci.setAttribute("result", "cimg");
      ci.setAttribute("data-lg-shade", "1");
      f.setAttribute("data-lg-w", String(w));
      f.setAttribute("data-lg-h", String(h));
      f.appendChild(ci);
      const c = doc.createElementNS(SVG_NS, "feComposite");
      c.setAttribute("in", "cimg");
      c.setAttribute("in2", "SourceGraphic");
      c.setAttribute("operator", "over");
      c.setAttribute("result", "dark");
      f.appendChild(c);
      disp(strength, "out", "dark");
    } else if (shade) {
      disp(strength, "out");
      const ci = doc.createElementNS(SVG_NS, "feImage");
      ci.setAttribute("x", "0");
      ci.setAttribute("y", "0");
      ci.setAttribute("width", String(w));
      ci.setAttribute("height", String(h));
      ci.setAttribute("preserveAspectRatio", "none");
      ci.setAttribute("result", "cimg");
      ci.setAttribute("data-lg-shade", "1");
      f.appendChild(ci);
      const cd = doc.createElementNS(SVG_NS, "feDisplacementMap");
      cd.setAttribute("in", "cimg");
      cd.setAttribute("in2", "map");
      cd.setAttribute("scale", String(strength));
      cd.setAttribute("xChannelSelector", "R");
      cd.setAttribute("yChannelSelector", "G");
      cd.setAttribute("result", "cmask0");
      f.appendChild(cd);
      const cb = doc.createElementNS(SVG_NS, "feGaussianBlur");
      cb.setAttribute("in", "cmask0");
      cb.setAttribute("stdDeviation", "0.7");
      cb.setAttribute("result", "cmask");
      f.appendChild(cb);
      const m = doc.createElementNS(SVG_NS, "feColorMatrix");
      m.setAttribute("in", "cmask");
      m.setAttribute("type", "matrix");
      m.setAttribute("values", "0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 1");
      m.setAttribute("result", "shade");
      f.appendChild(m);
      const c = doc.createElementNS(SVG_NS, "feComposite");
      c.setAttribute("in", "out");
      c.setAttribute("in2", "shade");
      c.setAttribute("operator", "arithmetic");
      c.setAttribute("k1", String(LENS_SHADE));
      c.setAttribute("k2", String(1 - LENS_SHADE));
      c.setAttribute("k3", "0");
      c.setAttribute("k4", "0");
      f.appendChild(c);
    } else {
      disp(strength, "out");
    }
    st.defs.appendChild(f);
    st.filters.set(key, f);
    if (st.filters.size > FILTER_CACHE) this.pruneFilters(doc, st, key);
    return key;
  }
  // 렌즈 그늘 필터의 알약 모양 그림을 지금 자리로 (렌즈 좌표). 같은 값이면 쓰지 않는다 (쓰면 필터를 다시 계산한다)
  // bar: 찌그러뜨리기 전 알약 크기 (휴대폰은 이 크기의 그림 하나를 늘려 쓴다: 그림이 바뀌지 않아 다시 읽지 않는다)
  shadeAt(doc, id, x, y, w, h, rx, bar) {
    const f = this.store(doc).filters.get(id);
    const ci = f && f.querySelector('[data-lg-shade="1"]');
    if (!ci) return;
    if (import_obsidian2.Platform.isPhone) {
      const M = SHADE_PAD, bw = bar.width, bh = bar.height, n = (v) => v.toFixed(2);
      const r = Math.min(bw / 2, rx * bw / w);
      const lw = parseFloat(f.getAttribute("data-lg-w")), lh = parseFloat(f.getAttribute("data-lg-h"));
      const top = Math.round((lh - h) / 2 * 2) / 2;
      const ky = (lh - top * 2) / bh;
      const mid = x + rx < -SHADE_SLACK && x + w - rx > lw + SHADE_SLACK;
      const kx = mid ? 1 : w / bw;
      const left = mid ? (lw - bw) / 2 : x;
      const at = { href: this.shadePic(bw, bh, r), x: n(left - M * kx), y: n(top - M * ky), width: n((bw + M * 2) * kx), height: n((bh + M * 2) * ky) };
      for (const [k, v] of Object.entries(at)) if (ci.getAttribute(k) !== v) ci.setAttribute(k, v);
      return;
    }
    const W = Math.max(1, Math.round(w)), H = Math.max(1, Math.round(h));
    const R = Math.min(W / 2, Math.round(rx)), Ry = H / 2;
    const href = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="${R}" ry="${Ry}" fill="#fff"/></svg>`)}`;
    const set = (k, v) => {
      if (ci.getAttribute(k) !== v) ci.setAttribute(k, v);
    };
    set("href", href);
    set("x", x.toFixed(1));
    set("y", y.toFixed(1));
    set("width", String(W));
    set("height", String(H));
  }
  // 휴대폰 그늘 그림: 알약 자리만 비운 옅은 검정. 벡터(SVG)로 두면 필터 값이 바뀌는 프레임마다 다시 그려 느려서, 한 번 그린 PNG 로 둔다
  shadePic(w, h, r) {
    const key = [w, h, r].map((v) => v.toFixed(1)).join("x");
    const pics = this.shadeImg = this.shadeImg || /* @__PURE__ */ new Map();
    const had = pics.get(key);
    if (had) return had;
    const M = SHADE_PAD, k = 2;
    const cv = createEl("canvas");
    cv.width = Math.round((w + M * 2) * k);
    cv.height = Math.round((h + M * 2) * k);
    const ctx = cv.getContext("2d");
    ctx.scale(cv.width / (w + M * 2), cv.height / (h + M * 2));
    ctx.fillStyle = `rgb(0 0 0 / ${LENS_SHADE})`;
    ctx.beginPath();
    ctx.rect(0, 0, w + M * 2, h + M * 2);
    ctx.moveTo(M + w - r, M);
    ctx.ellipse(M + w - r, M + h / 2, r, h / 2, 0, -Math.PI / 2, Math.PI / 2);
    ctx.ellipse(M + r, M + h / 2, r, h / 2, 0, Math.PI / 2, Math.PI * 3 / 2);
    ctx.closePath();
    ctx.fill("evenodd");
    const url = cv.toDataURL();
    if (pics.size >= 4) pics.delete(pics.keys().next().value);
    pics.set(key, url);
    return url;
  }
  // 필터가 많이 쌓이면 지금 어떤 요소도 쓰지 않는 것을 오래된 것부터 지운다 (예전엔 안 쓰는 것을 모두 지워, 미리 만들어 둔 탭 렌즈 필터를
  // 전환 중에 다시 만들었다)
  pruneFilters(doc, st, keep) {
    const inUse = /* @__PURE__ */ new Set([keep]);
    doc.querySelectorAll('[style*="lg-rf-"]').forEach((el) => {
      const m = (el.getAttribute("style") || "").match(/lg-rf-[^)\s;]+/g);
      if (m) m.forEach((id) => inUse.add(id));
    });
    if (this.held) for (const v of this.held.values()) (v.match(/lg-rf-[^)\s;]+/g) || []).forEach((id) => inUse.add(id));
    for (const [id, node] of st.filters) {
      if (st.filters.size <= FILTER_CACHE * 0.75) break;
      if (inUse.has(id)) continue;
      node.remove();
      st.filters.delete(id);
    }
  }
  bakeMap(w, h, outward, bezelRatio = BEZEL_RATIO, spread = REFRACT_SPREAD, bezelMax = BEZEL_MAX) {
    const cv = createEl("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    const img = ctx.createImageData(w, h);
    const d = img.data;
    const r = Math.min(w, h) / 2;
    const bezel = Math.max(3, Math.min(r * bezelRatio, bezelMax));
    const n = 1.5;
    const bend = (t) => {
      const u = 1 - t;
      const slope = Math.pow(u, 3) / Math.pow(Math.max(1e-4, 1 - Math.pow(u, 4)), 0.75);
      const th1 = Math.atan(slope);
      const th2 = Math.asin(Math.sin(th1) / n);
      return Math.tan(th1 - th2);
    };
    let maxBend = 0;
    for (let i = 1; i <= 64; i++) maxBend = Math.max(maxBend, bend(i / 64));
    const hx = w / 2 - r;
    const hy = h / 2 - r;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - w / 2;
        const py = y + 0.5 - h / 2;
        const qx = Math.abs(px) - hx;
        const qy = Math.abs(py) - hy;
        const ox = Math.max(qx, 0);
        const oy = Math.max(qy, 0);
        const dist = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r;
        const inside = -dist;
        let dx = 0, dy = 0;
        if (inside > 0 && inside < bezel) {
          let nx, ny;
          if (qx > 0 && qy > 0) {
            const l = Math.hypot(ox, oy) || 1;
            nx = ox / l * Math.sign(px);
            ny = oy / l * Math.sign(py);
          } else if (qx > qy) {
            nx = Math.sign(px);
            ny = 0;
          } else {
            nx = 0;
            ny = Math.sign(py);
          }
          const mag = Math.pow(Math.min(1, bend(Math.max(0.02, inside / bezel)) / maxBend), spread);
          const dir = outward ? 1 : -1;
          dx = Math.max(-1, Math.min(1, dir * nx * mag * 1.5));
          dy = dir * ny * mag;
        }
        const i = (y * w + x) * 4;
        d[i] = Math.round(128 + dx * 127);
        d[i + 1] = Math.round(128 + dy * 127);
        d[i + 2] = 128;
        d[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return cv.toDataURL();
  }
  // 축소 렌즈 지도 (탭 렌즈·토글 렌즈). 렌즈 크기의 타원 좌표로 중심에서의 거리 t(0 = 중심, 1 = 테두리)를 잰다.
  // 읽어 오는 자리를 중심 반대쪽으로 (중심에서의 위치) × f(t)/t 만큼 민다:
  // - t ≤ T(LENS_MINIFY_FLAT): f = (M − 1)·t → 평평하게 M 배 작게
  // - T < t ≤ 1: 에르미트 곡선으로 f 가 0 이 된다. T 에서 기울기가 이어지고, 테두리 끝 기울기는 E − 1 → 1/E 배 크게.
  // 띠가 얇아 읽는 자리(t + f)가 뒤로 되돌아가는 곳이 생기면, 테두리 쪽부터 거꾸로 훑으며 그 자리를 뒤쪽 값으로 눌러
  // 늘 앞으로만 가게 한다 (되감기 대신 아주 좁게 늘어나는 곳이 생긴다. 같은 그림이 여러 번 보이지 않는다).
  // 타원 밖(알약 모서리)은 밀지 않는다
  // 반환: { url: 지도, scale: feDisplacementMap 세기(최대 밀림 × 2) }
  bakeLensMap(w, h, lens = LENS_DEFAULT) {
    const M = lens.minify;
    const T = lens.flat;
    const E = lens.edge;
    const R = lens.reach;
    const S = lens.shape || 2;
    if (this.rxr == null) this.rxr = parseFloat(getComputedStyle(document.body).getPropertyValue("--lg-pill-rx")) || 0.5;
    const RXR = this.rxr;
    const L = 1 - T;
    const f = (t) => {
      if (t <= T) return (M - 1) * t;
      const s = (t - T) / L;
      return (2 * s ** 3 - 3 * s ** 2 + 1) * (M - 1) * T + (s ** 3 - 2 * s ** 2 + s) * L * (M - 1) + (-2 * s ** 3 + 3 * s ** 2) * (R - 1) + (s ** 3 - s ** 2) * L * (E - 1);
    };
    const N = 1024;
    const pos = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) pos[i] = i / N + f(i / N);
    for (let i = N - 1; i >= 0; i--) pos[i] = Math.min(pos[i], pos[i + 1]);
    const ratio = (t) => {
      if (t <= T) return M - 1;
      const u = t * N;
      const i = Math.min(N - 1, Math.floor(u));
      const p = pos[i] + (pos[i + 1] - pos[i]) * (u - i);
      return (p - t) / t;
    };
    const ax = w / 2;
    const ay = h / 2;
    const ox = new Float32Array(w * h);
    const oy = new Float32Array(w * h);
    let max = 0;
    const C = Math.max(0, ax - ay);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - ax;
        const py = y + 0.5 - ay;
        const j = y * w + x;
        const qx = lens.line ? Math.max(-C, Math.min(C, px)) : 0;
        const t = lens.line ? Math.hypot(px - qx, py) / ay : S <= 1 ? pillT(px, py, ax, ay, RXR) : S === 2 ? Math.hypot(px / ax, py / ay) : (Math.abs(px / ax) ** S + Math.abs(py / ay) ** S) ** (1 / S);
        if (t >= 1 || t < 1e-6) continue;
        const k = ratio(t);
        ox[j] = (px - qx) * k;
        oy[j] = py * k;
        if (lens.box) {
          ox[j] = Math.max(0.5 - ax, Math.min(ax - 0.5, px + ox[j])) - px;
          oy[j] = Math.max(0.5 - ay, Math.min(ay - 0.5, py + oy[j])) - py;
        }
        max = Math.max(max, Math.abs(ox[j]), Math.abs(oy[j]));
      }
    }
    max = Math.max(max, 0.5);
    const cv = createEl("canvas");
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    const img = ctx.createImageData(w, h);
    const d = img.data;
    for (let j = 0; j < w * h; j++) {
      const i = j * 4;
      d[i] = Math.round(128 + ox[j] / max * 127);
      d[i + 1] = Math.round(128 + oy[j] / max * 127);
      d[i + 2] = 128;
      d[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return { url: cv.toDataURL(), scale: +(max * 2).toFixed(2) };
  }
};

// src/color.ts
var lightCanvas = null;
var canvasOf = (doc) => {
  if (!lightCanvas) lightCanvas = newEl(doc || document, "canvas").getContext("2d", { willReadFrequently: true });
  if (!lightCanvas) throw new Error("canvas");
  return lightCanvas;
};
var colorDim = function(c, k, doc) {
  try {
    const ctx = canvasOf(doc);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    const f = (v) => Math.round(v * (1 - k));
    return `rgb(${f(r)}, ${f(g)}, ${f(b)})`;
  } catch {
    return c;
  }
};
var GLASS_MIX_LO = 0;
var GLASS_MIX_HI = 1;
var colorLightness = function(c, doc) {
  try {
    const ctx = canvasOf(doc);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
    const lin = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    const R = lin(r), G = lin(g), B = lin(b);
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const mm = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    return 0.2104542553 * l + 0.793617785 * mm - 0.0040720468 * s;
  } catch {
    return null;
  }
};
var luminance = (c) => {
  const lin = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
};
var contrastRatio = function(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
var contrastFix = function(fg, bg, min) {
  if (contrastRatio(fg, bg) >= min) return null;
  const lin = (v) => (v /= 255) <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  const enc = (v) => Math.round(255 * Math.min(1, Math.max(0, v <= 31308e-7 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)));
  const [R, G, B] = fg.map(lin);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L0 = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const b = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const toRgb = (L) => {
    const l2 = Math.pow(L + 0.3963377774 * a + 0.2158037573 * b, 3);
    const m2 = Math.pow(L - 0.1055613458 * a - 0.0638541728 * b, 3);
    const s2 = Math.pow(L - 0.0894841775 * a - 1.291485548 * b, 3);
    return [
      enc(4.0767416621 * l2 - 3.3077115913 * m2 + 0.2309699292 * s2),
      enc(-1.2684380046 * l2 + 2.6097574011 * m2 - 0.3413193965 * s2),
      enc(-0.0041960863 * l2 - 0.7034186147 * m2 + 1.707614701 * s2)
    ];
  };
  const dir = luminance(bg) > 0.179 ? -1 : 1;
  let out = fg;
  for (let L = L0; L >= 0 && L <= 1; L += dir * 0.01) {
    out = toRgb(L);
    if (contrastRatio(out, bg) >= min) break;
  }
  return `rgb(${out[0]}, ${out[1]}, ${out[2]})`;
};
var softLight = function(src, dst) {
  const ch = (s, d) => {
    s /= 255;
    d /= 255;
    const D = d <= 0.25 ? ((16 * d - 12) * d + 4) * d : Math.sqrt(d);
    const v = s <= 0.5 ? d - (1 - 2 * s) * d * (1 - d) : d + (2 * s - 1) * (D - d);
    return Math.round(v * 255);
  };
  return `rgb(${ch(src[0], dst[0])}, ${ch(src[1], dst[1])}, ${ch(src[2], dst[2])})`;
};
var resolveRgb = function(doc, value) {
  const h = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(value.trim());
  if (h) return [parseInt(h[1], 16), parseInt(h[2], 16), parseInt(h[3], 16)];
  const flat = /^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/.exec(value.trim());
  if (flat) return [+flat[1], +flat[2], +flat[3]];
  const el = newEl(doc, "div");
  el.style.color = value;
  el.hide();
  doc.body.appendChild(el);
  const c = (doc.defaultView || window).getComputedStyle(el).color;
  el.remove();
  let m = c.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/);
  if (m) return [+m[1], +m[2], +m[3]];
  m = c.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (m) return [+m[1] * 255, +m[2] * 255, +m[3] * 255];
  return null;
};
var folderIconUrl = function(rgb) {
  const mix = (t, k) => "#" + rgb.map((v) => Math.round(v + (t - v) * k).toString(16).padStart(2, "0")).join("");
  const front = mix(0, 0);
  const top = mix(255, 0.22);
  const back = mix(0, 0.15);
  const shine = mix(255, 0.55);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 17.6'><defs><linearGradient id='f' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${top}'/><stop offset='1' stop-color='${front}'/></linearGradient></defs><path d='M1 2.6C1 1.7 1.7 1 2.6 1h4.3c.4 0 .8.2 1.1.5L9.3 2.8h8.1c.9 0 1.6.7 1.6 1.6v10.6c0 .9-.7 1.6-1.6 1.6H2.6C1.7 16.6 1 15.9 1 15z' fill='${back}'/><rect x='1' y='4.6' width='18' height='12' rx='1.5' fill='url(#f)'/><rect x='1.6' y='4.6' width='16.8' height='0.7' rx='0.35' fill='${shine}'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};
var FOLDER_PALETTE = [
  [tr("\uBE68\uAC15", "Red"), "#D85D4D"],
  [tr("\uC8FC\uD669", "Orange"), "#E4A367"],
  [tr("\uB178\uB791", "Yellow"), "#D6B86D"],
  [tr("\uC62C\uB9AC\uBE0C", "Olive"), "#969859"],
  [tr("\uCD08\uB85D", "Green"), "#5CA95F"],
  [tr("\uCCAD\uB85D", "Teal"), "#6AB9B0"],
  [tr("\uD30C\uB791", "Blue"), "#4981D0"],
  [tr("\uB0A8\uC0C9", "Indigo"), "#5D63AF"],
  [tr("\uBD84\uD64D", "Pink"), "#D95D8A"],
  [tr("\uBCF4\uB77C", "Purple"), "#9F6BBD"],
  [tr("\uD68C\uC0C9", "Gray"), "#84848F"]
];
var hexToRgb = function(hex) {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex || "");
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
};
var fileIconUrl = function(rgb) {
  const mix = (k) => "#" + rgb.map((v) => Math.round(v + (255 - v) * k).toString(16).padStart(2, "0")).join("");
  const edge = `rgb(${rgb.map((v) => Math.round(v * 0.6)).join(" ")} / 0.55)`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='-0.3 -0.3 14.6 17.6'><defs><linearGradient id='p' x1='0' y1='1' x2='1' y2='0'><stop offset='0' stop-color='${mix(0.8)}'/><stop offset='0.55' stop-color='${mix(0.62)}'/><stop offset='1' stop-color='${mix(0.2)}'/></linearGradient></defs><path d='M1.5 0h6.9L14 5.6v9.9c0 .8-.7 1.5-1.5 1.5h-11C.7 17 0 16.3 0 15.5v-14C0 .7.7 0 1.5 0z' fill='url(#p)' stroke='${edge}' stroke-width='0.5' stroke-linejoin='round'/><path d='M8.4 0v4.1c0 .8.7 1.5 1.5 1.5H14z' fill='${mix(0.72)}' stroke='${edge}' stroke-width='0.5' stroke-linejoin='round'/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

// src/settings-tab.ts
var import_obsidian4 = require("obsidian");

// src/folder-modal.ts
var import_obsidian3 = require("obsidian");
var ConfirmModal = class extends import_obsidian3.Modal {
  constructor(app, title, message, okText, onOk) {
    super(app);
    this.setTitle(title);
    this.contentEl.createEl("p", { text: message });
    const bar = this.modalEl.createDiv("modal-button-container");
    new import_obsidian3.ButtonComponent(bar).setButtonText(tr("\uCDE8\uC18C", "Cancel")).onClick(() => this.close());
    new import_obsidian3.ButtonComponent(bar).setButtonText(okText).setDestructive().setCta().onClick(() => {
      this.close();
      onOk();
    });
  }
};
var FolderColorModal = class extends import_obsidian3.Modal {
  constructor(app, folder, current, onPick, palette) {
    super(app);
    this.palette = palette || FOLDER_PALETTE;
    this.folder = folder;
    this.current = current ? current.toLowerCase() : null;
    this.onPick = onPick;
  }
  onOpen() {
    const { contentEl } = this;
    this.modalEl.addClass("lg-fc-modal");
    this.titleEl.setText(this.folder.name);
    const grid = contentEl.createDiv("lg-fc-grid");
    for (const [name, hex] of this.palette) {
      const sw = grid.createDiv("lg-fc-swatch");
      sw.style.backgroundColor = hex;
      (0, import_obsidian3.setTooltip)(sw, name);
      if (this.current === hex.toLowerCase()) sw.addClass("is-selected");
      sw.addEventListener("click", () => {
        this.close();
        this.onPick(hex);
      });
    }
    const custom = grid.createEl("label", { cls: "lg-fc-swatch lg-fc-custom" });
    (0, import_obsidian3.setTooltip)(custom, tr("\uC9C1\uC811 \uACE0\uB974\uAE30", "Pick a color"));
    const inPalette = this.palette.some(([, hex]) => hex.toLowerCase() === this.current);
    if (this.current && !inPalette) {
      custom.addClass("is-selected");
      custom.style.setProperty("--lg-fc-pick", this.current);
    }
    const input = custom.createEl("input", { type: "color" });
    input.value = this.current || "#007aff";
    input.addEventListener("change", () => {
      this.close();
      this.onPick(input.value.toUpperCase());
    });
    const clear = contentEl.createEl("button", { text: tr("\uC0C9 \uC9C0\uC6B0\uAE30", "Clear color"), cls: "lg-fc-clear" });
    clear.addEventListener("click", () => {
      this.close();
      this.onPick(null);
    });
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/settings-tab.ts
var OUR_CLS = ["lg-settings-sub", "lg-fc-row", "lg-fc-pal-row", "lg-fc-add-row", "lg-fc-dragging", "lg-pick-row", "lg-gdemo-row", "lg-mdemo-row"];
var fresh = (s) => {
  s.settingEl.removeClass(...OUR_CLS);
  s.settingEl.querySelectorAll(".lg-fc-grip, .lg-fc-count, .lg-pick, .lg-gdemo, .lg-mdemo").forEach((el) => el.remove());
  return s;
};
var SVG_NS2 = "http://www.w3.org/2000/svg";
var svgEl = (parent, tag, attrs) => {
  const el = parent.ownerDocument.createElementNS(SVG_NS2, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  parent.appendChild(el);
  return el;
};
var pill = (g, x, y, w, h, op) => svgEl(g, "rect", { x, y, width: w, height: h, rx: h / 2, fill: "currentColor", "fill-opacity": op });
var drawTabBar = (svg, twoRows) => {
  svgEl(svg, "rect", { x: 1.5, y: 1.5, width: 109, height: 77, rx: 10, fill: "currentColor", "fill-opacity": 0.06, stroke: "currentColor", "stroke-width": 3 });
  const sep = (x, y, h) => svgEl(svg, "rect", { x, y, width: 1.4, height: h, rx: 0.7, fill: "currentColor", "fill-opacity": 0.5 });
  let body;
  if (twoRows) {
    pill(svg, 9, 8, 9, 9, 0.45);
    pill(svg, 22, 8, 18, 9, 0.45);
    pill(svg, 44, 8, 38, 9, 0.3);
    pill(svg, 86, 8, 17, 9, 0.45);
    pill(svg, 9, 21, 94, 9, 0.3);
    svgEl(svg, "rect", { x: 10.5, y: 22.5, width: 30, height: 6, rx: 3, fill: "#fff" });
    sep(71.5, 23, 5);
    body = 38;
  } else {
    pill(svg, 9, 8, 9, 9, 0.45);
    pill(svg, 22, 8, 64, 9, 0.3);
    svgEl(svg, "rect", { x: 23.5, y: 9.5, width: 22, height: 6, rx: 3, fill: "#fff" });
    sep(55.5, 10, 5);
    sep(70.5, 10, 5);
    pill(svg, 90, 8, 13, 9, 0.45);
    body = 26;
  }
  for (const [k, w] of [[0, 70], [1, 82], [2, 58], [3, 76]]) {
    const y = body + k * 9;
    if (y < 70) pill(svg, 14, y, w, 3, 0.18);
  }
};
var animate = (el, attr, values, keyTimes, mode) => {
  const a = svgEl(el, "animate", { attributeName: attr, values, keyTimes, dur: "3.2s", repeatCount: "indefinite", calcMode: mode });
  if (mode === "spline") a.setAttribute("keySplines", keyTimes.split(";").slice(1).map(() => "0.45 0 0.35 1").join(";"));
};
var drawTabAnim = (svg, kind, move) => {
  if (kind === "widget") {
    svgEl(svg, "rect", { x: 1.5, y: 1.5, width: 109, height: 77, rx: 10, fill: "currentColor", "fill-opacity": 0.06, stroke: "currentColor", "stroke-width": 3 });
    svgEl(svg, "rect", { x: 3, y: 3, width: 52, height: 74, fill: "currentColor", "fill-opacity": 0.07 });
    svgEl(svg, "rect", { x: 55, y: 3, width: 1.4, height: 74, fill: "currentColor", "fill-opacity": 0.25 });
    for (const [k, w] of [[0, 30], [1, 24], [2, 34], [3, 20]]) pill(svg, 62, 12 + k * 9, w, 3, 0.18);
    const clip = svgEl(svg, "clipPath", { id: "lg-wg-clip" });
    svgEl(clip, "rect", { x: 3, y: 3, width: 52, height: 74 });
    const track = svgEl(svg, "g", { "clip-path": "url(#lg-wg-clip)" });
    const cards = svgEl(track, "g", {});
    for (const y of [7, 77]) {
      svgEl(cards, "rect", { x: 7, y, width: 38, height: 66, rx: 9, fill: "currentColor", "fill-opacity": 0.14 });
      for (const [k, w] of [[0, 22], [1, 16], [2, 26]]) pill(cards, 13, y + 16 + k * 8, w, 3, 0.3);
    }
    if (move) svgEl(cards, "animateTransform", { attributeName: "transform", type: "translate", values: "0 0;0 0;0 -70;0 -70;0 0", keyTimes: "0;0.3;0.5;0.8;1", dur: "3.2s", repeatCount: "indefinite" });
    for (const [i, y] of [[0, 34], [1, 40], [2, 46]]) {
      const dot = svgEl(svg, "circle", { cx: 50, cy: y, r: 1.6, fill: "currentColor", "fill-opacity": i === 0 ? 0.7 : 0.25 });
      if (move && i < 2) animate(dot, "fill-opacity", i === 0 ? "0.7;0.25;0.7" : "0.25;0.7;0.25", "0;0.4;0.9", "discrete");
    }
    return;
  }
  svgEl(svg, "rect", { x: 1.5, y: 1.5, width: 109, height: 77, rx: 10, fill: "currentColor", "fill-opacity": 0.06, stroke: "currentColor", "stroke-width": 3 });
  svgEl(svg, "rect", { x: 3, y: 3, width: 52, height: 74, fill: "currentColor", "fill-opacity": 0.07 });
  svgEl(svg, "rect", { x: 55, y: 3, width: 1.4, height: 74, fill: "currentColor", "fill-opacity": 0.25 });
  for (const [k, w] of [[0, 30], [1, 24], [2, 34], [3, 20]]) pill(svg, 62, 12 + k * 9, w, 3, 0.18);
  if (kind === "list") {
    const hl = pill(svg, 7, 9, 44, 9, 0.35);
    if (move) animate(hl, "y", "9;31;9", "0;0.5;1", "discrete");
    for (const y of [9, 20, 31]) pill(svg, 12, y + 3, 26, 3, 0.55);
    return;
  }
  pill(svg, 7, 9, 44, 10, 0.25);
  if (kind === "lens") {
    const lens = svgEl(svg, "rect", { x: 33, y: 6.5, width: 20, height: 15, rx: 7.5, fill: "#fff", stroke: "currentColor", "stroke-width": 1.4 });
    if (move) {
      const kt = "0;0.2;0.35;0.5;0.7;0.85;1";
      animate(lens, "x", "33;33;16;5;5;16;33", kt, "spline");
      animate(lens, "width", "20;20;26;20;20;26;20", kt, "spline");
    }
  } else {
    const sel = pill(svg, 35, 10.5, 15, 7, 1);
    if (move) animate(sel, "x", "35;8;35", "0;0.5;1", "discrete");
  }
};
var GlassShelfSettingTab = class extends import_obsidian4.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    // 드롭다운 설정마다 이 기기에서 보여 주는 선택지
    this.options = /* @__PURE__ */ new Map();
    // 유리 미리 보기 문서를 그릴 때 쓰는 수명(설정 화면을 닫거나 다시 그리면 정리한다)
    this.demoComp = null;
    this.demoEl = null;
    // 컴팩트 모드 미리 보기 되풀이를 멈춘다 (설정 화면을 닫거나 다시 그릴 때)
    this.motionStop = null;
    this.plugin = plugin;
    this.containerEl.addClass("lg-settings");
  }
  getControlValue(key) {
    if (key === "iosColors") return this.plugin.settings.toggleColor !== "accent";
    if ((key === "tabAnimLeft" || key === "tabAnimRight") && ["lens", "widget"].includes(super.getControlValue(key)) && this.plugin.sideSeeThrough()) return "none";
    const v = super.getControlValue(key);
    const opts = this.options.get(key);
    if (opts && typeof v === "string" && !(v in opts)) return DEFAULTS[key];
    return v;
  }
  async setControlValue(key, value) {
    const pl = this.plugin;
    const s = pl.settings;
    if (key === "iosColors") s.toggleColor = value ? "green" : "accent";
    else s[key] = value;
    if (key === "miniBar" && !value) document.querySelectorAll(".workspace-tabs.lg-mini").forEach((el) => pl.setMini(el, false));
    if (key === "webTint") pl.webReset(value === true);
    await pl.saveSettings();
    if (key === "folderTint") pl.requestRefresh();
    if (key === "showPath") pl.reloadWebViews();
    if (key === "glassLevel") this.syncDemoDoc();
    if (key === "navCompact") pl.remeasureExplorers();
    if (key === "fileStripes") pl.requestFolderColors(true);
    if (key === "tint" || key === "taskColor" || key === "folderColor" || key === "tabAnimLeft" || key === "tabAnimRight" || key === "sideAcrylic") this.update();
  }
  // 그림으로 고르는 설정 줄: 선택지마다 미리 보기 그림 + 이름 + 동그라미(고르면 강조색 체크). 줄 이름·설명은 위에 그대로 두고
  // 그림 묶음은 줄 아래에 폭 전체로 놓는다 (CSS: .lg-pick-row). 누르면 값을 바꾸고 표시만 바꾼다
  pickRow(s, key, opts) {
    s.setClass("lg-pick-row");
    const box = s.settingEl.createDiv({ cls: "lg-pick" });
    const cur = this.getControlValue(key);
    const items = opts.map((o) => {
      const it = box.createDiv({ cls: "lg-pick-item", attr: { role: "radio", tabindex: "0", "aria-label": o.label } });
      const svg = it.ownerDocument.createElementNS(SVG_NS2, "svg");
      svg.setAttribute("viewBox", "0 0 112 80");
      svg.setAttribute("class", "lg-pick-pic");
      it.appendChild(svg);
      o.draw(svg);
      if (svg.querySelector("animate")) svg.ownerDocument.defaultView?.requestAnimationFrame(() => svg.setCurrentTime(0));
      it.createDiv({ cls: "lg-pick-label", text: o.label });
      const dot = it.createDiv({ cls: "lg-pick-dot" });
      (0, import_obsidian4.setIcon)(dot, "check");
      return it;
    });
    const mark = (v) => items.forEach((it, i) => {
      it.toggleClass("is-picked", opts[i].value === v);
      it.setAttribute("aria-checked", String(opts[i].value === v));
    });
    mark(cur);
    items.forEach((it, i) => {
      const pick = () => {
        mark(opts[i].value);
        void this.setControlValue(key, opts[i].value);
      };
      it.addEventListener("click", pick);
      it.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          pick();
        }
      });
    });
  }
  // 유리 투명도 미리 보기 (사용자 요청: 임시 문서 위에 알약을 띄워 슬라이더를 움직이며 체험). 줄 위쪽에 폭 전체로 둔다.
  // 위에는 실제 편집창 위쪽과 같은 알약(뒤로·앞으로 .lg-tab-nav, 경로 .lg-path-pill, 읽기 모드 .lg-tab-mode)이 같은 클래스로 떠 있어
  // 테마가 그 알약에 거는 유리·테두리·하이라이트·링 그림자·굴절을 그대로 받는다. 그 밑으로 실제 마크다운으로 그린 문서(콜아웃 포함)가 스크롤된다.
  // 알약이 폭 전체에 걸리고, 처음엔 첫 콜아웃이 알약 밑에 오도록 조금 내려 둔다 (사용자 요청: 왼쪽 정렬 글자만으로는 비칠 것이 적다)
  glassDemo(s) {
    s.setClass("lg-gdemo-row");
    const demo = createDiv({ cls: "lg-gdemo" });
    s.settingEl.prepend(demo);
    this.demoEl = demo;
    window.requestAnimationFrame(() => this.syncDemoDoc());
    const doc = demo.createDiv({ cls: "lg-gdemo-doc" });
    const body = doc.createDiv({ cls: "markdown-rendered lg-gdemo-md" });
    const md = tr(["# \uAC08\uBE44\uCC1C", "4\uC778\uBD84 \xB7 \uC57D 2\uC2DC\uAC04 30\uBD84. \uBA85\uC808\uC5D0\uB3C4, \uC8FC\uB9D0 \uC800\uB141\uC5D0\uB3C4 \uC88B\uC740 ==\uB2EC\uD070\uD55C \uAC04\uC7A5 \uC591\uB150== \uAC08\uBE44\uCC1C.", "", "> [!info] \uD55C\uB208\uC5D0 \uBCF4\uAE30", "> \uD54F\uBB3C \uBE7C\uAE30 \u2192 \uB370\uCE58\uAE30 \u2192 \uC7AC\uC6B0\uAE30 \u2192 \uCC0C\uAE30 \u2192 \uC878\uC774\uAE30. \uC774 \uC21C\uC11C\uB9CC \uAE30\uC5B5\uD558\uBA74 \uB429\uB2C8\uB2E4.", "", "## \uAC08\uBE44 \uACE0\uB974\uAE30", "- \uBF08\uC5D0 \uBD99\uC740 \uC0B4\uC774 \uB450\uD23C\uD558\uACE0 \uC9C0\uBC29\uC774 \uACE0\uB974\uAC8C \uBC15\uD78C \uAC83\uC744 \uACE0\uB985\uB2C8\uB2E4.", "- \uCC1C\uC6A9\uC740 \uD55C \uB300\uB97C 5~6cm \uAE38\uC774\uB85C \uC798\uB77C \uB2EC\uB77C\uACE0 \uD558\uBA74 \uD3B8\uD569\uB2C8\uB2E4.", "- \uB0C9\uB3D9 \uAC08\uBE44\uB294 \uD558\uB8E8 \uC804 \uB0C9\uC7A5\uC2E4\uB85C \uC62E\uACA8 \uCC9C\uCC9C\uD788 \uB179\uC785\uB2C8\uB2E4.", "", "## \uC7AC\uB8CC", "- [x] \uC18C\uAC08\uBE44 1.5kg", "- [x] \uBB34 1/3\uAC1C, \uB2F9\uADFC 1\uAC1C", "- [ ] \uD45C\uACE0\uBC84\uC12F 4\uAC1C", "- [ ] \uBC24 8\uC54C, \uB300\uCD94 6\uC54C", "- [ ] \uB300\uD30C 1\uB300, \uC740\uD589 10\uC54C", "- [ ] \uD1B5\uD6C4\uCD94 \uC57D\uAC04, \uC6D4\uACC4\uC218 \uC78E 2\uC7A5", "", "## \uC591\uB150", "| \uC7AC\uB8CC | \uBD84\uB7C9 |", "| --- | --- |", "| \uAC04\uC7A5 | 8\uD070\uC220 |", "| \uC124\uD0D5 | 3\uD070\uC220 |", "| \uAC04 \uBC30 | 1/2\uAC1C |", "| \uAC04 \uC591\uD30C | 1/2\uAC1C |", "| \uB2E4\uC9C4 \uB9C8\uB298 | 2\uD070\uC220 |", "| \uB2E4\uC9C4 \uC0DD\uAC15 | 1\uC791\uC740\uC220 |", "| \uB9DB\uC220 | 3\uD070\uC220 |", "| \uBB3C\uC5FF \xB7 \uCC38\uAE30\uB984 | 2\uD070\uC220 \xB7 1\uD070\uC220 |", "| \uD6C4\uCD94 | \uC57D\uAC04 |", "", "> [!note] \uBBF8\uB9AC \uD560 \uC77C", "> \uAC08\uBE44\uB294 \uCC2C\uBB3C\uC5D0 2\uC2DC\uAC04 \uB2F4\uAC00 \uD54F\uBB3C\uC744 \uBE8D\uB2C8\uB2E4. \uBB3C\uC740 \uB450\uC138 \uBC88 \uAC08\uC544 \uC8FC\uC138\uC694.", "> \uAE30\uB984 \uB369\uC5B4\uB9AC\uC640 \uBF1B\uAC00\uB8E8\uB294 \uCE7C\uB05D\uC73C\uB85C \uC815\uB9AC\uD574 \uB450\uBA74 \uAD6D\uBB3C\uC774 \uB9D1\uC544\uC9D1\uB2C8\uB2E4.", "", "## \uC190\uC9C8", "1. \uBB34\uC640 \uB2F9\uADFC\uC740 \uD07C\uC9C1\uD558\uAC8C \uC370\uACE0 \uBAA8\uC11C\uB9AC\uB97C \uB465\uAE00\uAC8C \uAE4E\uC2B5\uB2C8\uB2E4.", "2. \uD45C\uACE0\uB294 \uAE30\uB465\uC744 \uB5BC\uACE0 \uCE7C\uC9D1\uC744 \uB123\uC2B5\uB2C8\uB2E4.", "3. \uBC24\uC740 \uAECD\uC9C8\uC744 \uBC97\uAE30\uACE0, \uB300\uCD94\uB294 \uC528\uB97C \uBE8D\uB2C8\uB2E4.", "4. \uB300\uD30C\uB294 5cm \uAE38\uC774\uB85C \uC379\uB2C8\uB2E4.", "", "## \uB9CC\uB4E4\uAE30", "1. \uB053\uB294 \uBB3C\uC5D0 \uD1B5\uD6C4\uCD94, \uC6D4\uACC4\uC218 \uC78E\uACFC \uD568\uAED8 \uAC08\uBE44\uB97C 5\uBD84 \uB370\uCE69\uB2C8\uB2E4.", "2. \uAC74\uC838\uC11C \uCC2C\uBB3C\uC5D0 \uD558\uB098\uC529 \uD5F9\uAD88 \uBD88\uC21C\uBB3C\uC744 \uC53B\uC5B4\uB0C5\uB2C8\uB2E4.", "3. \uBB3C\uC5FF\uACFC \uCC38\uAE30\uB984\uC744 \uBE80 \uC591\uB150\uC744 \uBAA8\uB450 \uC11E\uC2B5\uB2C8\uB2E4.", "4. \uAC08\uBE44\uC5D0 \uC591\uB150\uC758 \uC808\uBC18\uC744 \uBC84\uBB34\uB824 30\uBD84 \uC7AC\uC6C1\uB2C8\uB2E4.", "5. \uB0C4\uBE44\uC5D0 \uAC08\uBE44, \uB0A8\uC740 \uC591\uB150, \uBB3C 3\uCEF5\uC744 \uB123\uACE0 \uC13C \uBD88\uB85C \uB053\uC785\uB2C8\uB2E4.", "6. \uB053\uC5B4\uC624\uB974\uBA74 \uC911\uC57D\uBD88\uB85C \uC904\uC774\uACE0 \uB69C\uAED1\uC744 \uB36E\uC5B4 **40\uBD84** \uC775\uD799\uB2C8\uB2E4.", "7. \uBB34, \uB2F9\uADFC, \uD45C\uACE0\uB97C \uB123\uACE0 20\uBD84 \uB354 \uC775\uD799\uB2C8\uB2E4.", "8. \uBC24, \uB300\uCD94, \uC740\uD589, \uBB3C\uC5FF\uC744 \uB123\uACE0 \uB69C\uAED1\uC744 \uC5F4\uC5B4 10\uBD84 \uC878\uC785\uB2C8\uB2E4.", "9. \uB300\uD30C\uB97C \uB123\uACE0 \uD55C\uC18C\uB054 \uB053\uC778 \uB4A4 \uCC38\uAE30\uB984\uC744 \uB450\uB985\uB2C8\uB2E4.", "", "> [!tip] \uD301", "> \uAD6D\uBB3C\uC744 \uD558\uB8FB\uBC24 \uC2DD\uD788\uBA74 \uC704\uC5D0 \uAE30\uB984\uC774 \uAD73\uC2B5\uB2C8\uB2E4. \uAC77\uC5B4 \uB0B4\uACE0 \uB370\uC6B0\uBA74 \uD6E8\uC52C \uAE54\uB054\uD569\uB2C8\uB2E4.", "", "## \uBD88 \uC870\uC808", "| \uB2E8\uACC4 | \uBD88 | \uC2DC\uAC04 |", "| --- | --- | --- |", "| \uCC98\uC74C \uB053\uC774\uAE30 | \uC13C \uBD88 | 10\uBD84 |", "| \uACE0\uAE30 \uC775\uD788\uAE30 | \uC911\uC57D\uBD88 | 40\uBD84 |", "| \uCC44\uC18C \uB123\uAE30 | \uC911\uC57D\uBD88 | 20\uBD84 |", "| \uC878\uC774\uAE30 | \uC911\uBD88 | 10\uBD84 |", "", "> [!warning] \uC8FC\uC758", "> \uBB3C\uC5FF\uC744 \uCC98\uC74C\uBD80\uD130 \uB123\uC73C\uBA74 \uBC14\uB2E5\uC774 \uD0C0\uAE30 \uC27D\uC2B5\uB2C8\uB2E4. \uB9C8\uC9C0\uB9C9\uC5D0 \uB123\uC73C\uC138\uC694.", "> \uC878\uC77C \uB54C\uB294 \uBC14\uB2E5\uC744 \uC790\uC8FC \uAE01\uC5B4 \uC8FC\uC138\uC694.", "", "## \uACC1\uB4E4\uC774\uAE30", "- [ ] \uD770\uC300\uBC25", "- [ ] \uBC30\uCD94\uAE40\uCE58, \uB3D9\uCE58\uBBF8", "- [ ] \uC2DC\uAE08\uCE58\uB098\uBB3C", "- [ ] \uB9D1\uC740 \uBB34\uAD6D"].join("\n"), ["# Galbi-jjim (Braised Short Ribs)", "Serves 4 \xB7 about 2\xBD hours. A dish for holidays or a weekend dinner, in a ==sweet soy glaze==.", "", "> [!info] At a glance", "> Soak \u2192 blanch \u2192 marinate \u2192 braise \u2192 reduce. Remember this order and you are set.", "", "## Choosing the ribs", "- Pick ribs with thick meat on the bone and evenly marbled fat.", "- Ask the butcher to cut them into 5\u20136 cm pieces for braising.", "- Move frozen ribs to the fridge a day ahead and thaw them slowly.", "", "## Ingredients", "- [x] 1.5 kg beef short ribs", "- [x] 1/3 Korean radish, 1 carrot", "- [ ] 4 shiitake mushrooms", "- [ ] 8 chestnuts, 6 jujubes", "- [ ] 1 green onion, 10 ginkgo nuts", "- [ ] A few peppercorns, 2 bay leaves", "", "## Sauce", "| Ingredient | Amount |", "| --- | --- |", "| Soy sauce | 8 tbsp |", "| Sugar | 3 tbsp |", "| Grated pear | 1/2 |", "| Grated onion | 1/2 |", "| Minced garlic | 2 tbsp |", "| Minced ginger | 1 tsp |", "| Cooking wine | 3 tbsp |", "| Rice syrup \xB7 sesame oil | 2 tbsp \xB7 1 tbsp |", "| Black pepper | A pinch |", "", "> [!note] Before you start", "> Soak the ribs in cold water for 2 hours to draw out the blood. Change the water two or three times.", "> Trim off lumps of fat and bone dust with the tip of a knife for a clearer broth.", "", "## Prep", "1. Cut the radish and carrot into large chunks and round off the edges.", "2. Remove the shiitake stems and score the caps.", "3. Peel the chestnuts and pit the jujubes.", "4. Cut the green onion into 5 cm lengths.", "", "## Steps", "1. Blanch the ribs for 5 minutes in boiling water with the peppercorns and bay leaves.", "2. Drain and rinse each piece in cold water to wash off impurities.", "3. Mix all the sauce ingredients except the rice syrup and sesame oil.", "4. Toss the ribs with half the sauce and marinate for 30 minutes.", "5. Put the ribs, the rest of the sauce and 3 cups of water in a pot and bring to a boil over high heat.", "6. Once it boils, lower to medium-low, cover and cook for **40 minutes**.", "7. Add the radish, carrot and shiitake and cook 20 minutes more.", "8. Add the chestnuts, jujubes, ginkgo nuts and rice syrup, uncover and reduce for 10 minutes.", "9. Add the green onion, bring to a boil once more, then drizzle with sesame oil.", "", "> [!tip] Tip", "> Cool the broth overnight and the fat sets on top. Skim it off before reheating for a much cleaner taste.", "", "## Heat guide", "| Stage | Heat | Time |", "| --- | --- | --- |", "| First boil | High | 10 min |", "| Cook the meat | Medium-low | 40 min |", "| Add vegetables | Medium-low | 20 min |", "| Reduce | Medium | 10 min |", "", "> [!warning] Warning", "> Rice syrup added at the start can scorch the bottom of the pot. Add it at the end.", "> Scrape the bottom often while reducing.", "", "## To serve with", "- [ ] Steamed white rice", "- [ ] Napa cabbage kimchi, dongchimi", "- [ ] Seasoned spinach", "- [ ] Clear radish soup"].join("\n"));
    this.demoComp?.unload();
    this.demoComp = new import_obsidian4.Component();
    this.demoComp.load();
    void import_obsidian4.MarkdownRenderer.render(this.app, md, body, "", this.demoComp).then(() => {
      window.requestAnimationFrame(() => {
        const c = body.querySelector(".callout");
        if (c) doc.scrollTop = Math.max(0, c.offsetTop - 24);
      });
    });
    const bar = demo.createDiv({ cls: "lg-gdemo-bar" });
    const icon = (parent, cls, name) => {
      const el = parent.createDiv({ cls: `clickable-icon ${cls}`.trim() });
      (0, import_obsidian4.setIcon)(el, name);
      return el;
    };
    const pills = [];
    if (import_obsidian4.Platform.isPhone) {
      const search = bar.createDiv({ cls: "lg-path-pill lg-gdemo-search" });
      icon(search, "lg-path-menu", "search");
      search.createDiv({ cls: "lg-path-text", text: tr("\uAC80\uC0C9", "Search") });
      pills.push(search, icon(bar, "lg-tab-mode", "arrow-up-narrow-wide"));
    } else {
      const nav = bar.createDiv({ cls: "lg-tab-nav" });
      icon(nav, "lg-tab-back", "arrow-left");
      nav.createSpan({ cls: "lg-nav-sep" });
      icon(nav, "lg-tab-forward", "arrow-right");
      const path = bar.createDiv({ cls: "lg-path-pill" });
      icon(path, "lg-path-menu", "menu");
      path.createDiv({ cls: "lg-path-text", text: tr("Glass Shelf / \uC720\uB9AC \uBBF8\uB9AC \uBCF4\uAE30", "Glass Shelf / Glass preview") });
      pills.push(nav, path, icon(bar, "lg-tab-mode", "book-open"));
    }
    const pl = this.plugin;
    if (pl.refractOn()) for (const el of pills) pl.refractor.attach(el, 26, false);
  }
  // 미리 보기가 있는 문서가 플러그인이 다루는 창이 아니면(따로 뜬 설정 창) 그 문서에도 body 상태를 넣는다
  syncDemoDoc() {
    const doc = this.demoEl && this.demoEl.isConnected ? this.demoEl.ownerDocument : null;
    if (doc && !this.plugin.docs.has(doc)) this.plugin.applyBodyState(doc);
  }
  // 컴팩트 모드 미리 보기 (사용자 요청): 단독 버튼(···)이 눌리고, 메뉴가 열리고, 항목 위를 차례로 지나가고, 다시 눌려 닫히는 것을
  // 되풀이하는 그림. 실제 메뉴·이벤트를 쓰지 않고(실제 메뉴를 띄우니 사용자가 연 메뉴가 닫히는 등 방해가 됐다, 사용자 지적) 카드 안 요소에
  // 애니메이션만 건다. 모양은 실제 메뉴와 같은 변수(--lg-menu-radius·--lg-menu-pad·--lg-menu-item-h·--lg-menu-item-r)를 쓰므로 이 기기의
  // 설정(body.lg-rm)대로 둥근 메뉴 또는 네모난 메뉴가 보이고, 움직임도 그 설정을 따른다. 눌리지 않는다(styles.css pointer-events: none)
  motionDemo(s) {
    s.setClass("lg-mdemo-row");
    this.motionStop?.();
    const pl = this.plugin;
    const demo = createDiv({ cls: "lg-mdemo" });
    s.settingEl.prepend(demo);
    const stage = demo.createDiv({ cls: "lg-mdemo-stage" });
    const state = demo.createDiv({ cls: "lg-mdemo-state" });
    const say = (on) => state.setText(on ? tr("\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 \uCEF4\uD329\uD2B8 \uBAA8\uB4DC\uAC00 \uCF1C\uC838 \uC788\uC2B5\uB2C8\uB2E4: \uBC84\uD2BC\uC774 \uC0B4\uC9DD \uCEE4\uC9C0\uACE0, \uBA54\uB274\uB294 \uC791\uACE0 \uB124\uBAA8\uB098\uAC8C \uBC14\uB85C \uC5F4\uB9BD\uB2C8\uB2E4.", "Compact mode is on for this device: buttons grow slightly and menus open right away as smaller, squarer panels.") : tr("\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 \uCEF4\uD329\uD2B8 \uBAA8\uB4DC\uAC00 \uAEBC\uC838 \uC788\uC2B5\uB2C8\uB2E4: \uBC84\uD2BC\uC774 \uD770\uC0C9\uC73C\uB85C \uBD80\uD480\uACE0, \uBA54\uB274\uB294 \uBC84\uD2BC\uC5D0\uC11C \uB113\uACE0 \uB465\uAE00\uAC8C \uD3BC\uCCD0\uC9C0\uBA70 \uD638\uBC84\uAC00 \uBBF8\uB044\uB7EC\uC838 \uB530\uB77C\uAC11\uB2C8\uB2E4.", "Compact mode is off for this device: buttons puff up in white, menus unfold wide and round from the button, and the hover slides along."));
    say(pl.reduceMotion());
    const btn = stage.createDiv({ cls: "clickable-icon lg-tab-mode lg-mdemo-btn" });
    (0, import_obsidian4.setIcon)(btn, "ellipsis");
    const menu = stage.createDiv({ cls: "lg-mdemo-menu" });
    const hl = menu.createDiv({ cls: "lg-mdemo-hl" });
    const items = [[tr("\uC0C8 \uB178\uD2B8", "New note"), "file-plus"], [tr("\uBCF5\uC0AC", "Copy"), "copy"], [tr("\uC774\uB984 \uBC14\uAFB8\uAE30", "Rename"), "pencil"]].map(([t, ic]) => {
      const it = menu.createDiv({ cls: "lg-mdemo-item" });
      (0, import_obsidian4.setIcon)(it.createSpan({ cls: "lg-mdemo-icon" }), ic);
      it.createSpan({ text: t });
      return it;
    });
    const win = stage.ownerDocument.defaultView || window;
    let timer = 0;
    let alive = true;
    let visible = false;
    const sleep = (ms) => new Promise((res) => timer = win.setTimeout(res, ms));
    const io = new win.IntersectionObserver((es) => visible = es.some((x) => x.isIntersecting));
    io.observe(stage);
    const stop = () => {
      if (!alive) return;
      alive = false;
      win.clearTimeout(timer);
      io.disconnect();
    };
    this.motionStop = stop;
    const EASE_SPRING = "cubic-bezier(0.3, 1.25, 0.5, 1)";
    const press = (rm) => btn.animate(
      rm ? [{ scale: "1" }, { scale: "1.08", offset: 0.4 }, { scale: "1" }] : [{ scale: "1", filter: "brightness(1)" }, { scale: "1.2", filter: "brightness(1.12)", offset: 0.45 }, { scale: "1", filter: "brightness(1)" }],
      { duration: rm ? 260 : 500, easing: "ease-out" }
    );
    const origin = () => {
      const b = btn.getBoundingClientRect();
      const m = menu.getBoundingClientRect();
      return `${(b.left + b.width / 2 - m.left).toFixed(1)}px ${(b.top + b.height / 2 - m.top).toFixed(1)}px`;
    };
    const hover = (i, rm) => {
      items.forEach((it2, k) => it2.classList.toggle("is-hover", rm && k === i));
      if (rm) return;
      const it = items[i];
      const first = !hl.classList.contains("is-on");
      if (first) hl.classList.add("lg-no-tr");
      hl.style.transform = `translateY(${it.offsetTop - menu.clientTop - parseFloat(getComputedStyle(menu).paddingTop)}px)`;
      if (first) {
        void hl.offsetWidth;
        hl.classList.remove("lg-no-tr");
      }
      hl.classList.add("is-on");
    };
    const unhover = () => {
      items.forEach((it) => it.classList.remove("is-hover"));
      hl.classList.remove("is-on");
    };
    const loop = async () => {
      await sleep(500);
      while (alive && demo.isConnected) {
        if (!visible) {
          await sleep(500);
          continue;
        }
        const rm = pl.reduceMotion();
        demo.classList.toggle("lg-mdemo-rm", rm);
        pl.menuHi(menu);
        press(rm);
        await sleep(rm ? 120 : 220);
        menu.style.transformOrigin = rm ? "0 0" : origin();
        menu.animate(
          rm ? [{ opacity: 0, scale: "0.96" }, { opacity: 1, scale: "1" }] : [{ opacity: 0, scale: "0.2" }, { opacity: 1, scale: "1.03", offset: 0.7 }, { opacity: 1, scale: "1" }],
          { duration: rm ? 120 : 380, easing: rm ? "ease-out" : EASE_SPRING, fill: "forwards" }
        );
        await sleep(rm ? 400 : 650);
        menu.classList.add("is-still");
        for (let i = 0; i < items.length && alive; i++) {
          hover(i, rm);
          await sleep(500);
        }
        unhover();
        await sleep(300);
        press(rm);
        await sleep(rm ? 80 : 160);
        menu.classList.remove("is-still");
        menu.animate(
          rm ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, scale: "1" }, { opacity: 0, scale: "0.2" }],
          { duration: rm ? 100 : 220, easing: "ease-in", fill: "forwards" }
        );
        await sleep(1700);
      }
      stop();
    };
    void loop();
    return say;
  }
  hide() {
    super.hide();
    this.demoComp?.unload();
    this.demoComp = null;
    this.motionStop?.();
    this.motionStop = null;
  }
  getSettingDefinitions() {
    const st = this.plugin.settings;
    const toggle = (key, name, desc, visible = true) => ({ name, desc, visible, control: { type: "toggle", key } });
    const allWidget = () => this.plugin.tabAnimOf("left") === "widget" && this.plugin.tabAnimOf("right") === "widget";
    const pillTabs = () => ["left", "right"].some((side) => ["lens", "none"].includes(this.plugin.tabAnimOf(side)));
    const dropdown = (key, name, desc, options, visible = true) => {
      this.options.set(key, options);
      return { name, desc, visible, control: { type: "dropdown", key, options } };
    };
    const sub = (name, desc, visible, fill) => ({
      name,
      desc,
      visible,
      render: (s) => fill(fresh(s).setClass("lg-settings-sub"))
    });
    const color = (key) => (s) => {
      s.addColorPicker((c) => c.setValue(st[key]).onChange((v) => void this.setControlValue(key, v)));
    };
    const defs = [
      {
        type: "group",
        heading: tr("\uC720\uB9AC", "Glass"),
        items: [
          {
            name: tr("\uC720\uB9AC \uD22C\uBA85\uB3C4", "Glass opacity"),
            desc: tr("\uC22B\uC790\uAC00 \uD074\uC218\uB85D \uC720\uB9AC\uAC00 \uB35C \uD22C\uBA85\uD574\uC9D1\uB2C8\uB2E4. 0\uC740 \uB9D1\uC740 \uC720\uB9AC\uC774\uACE0, 1~5\uB294 \uC720\uB9AC \uB4A4\uC758 \uB0B4\uC6A9\uC774 \uBC30\uACBD\uC0C9 \uCABD\uC73C\uB85C \uC810\uC810 \uC605\uC5B4\uC9C0\uBA70, 6~10\uC740 \uADF8 \uC704\uC5D0\uC11C \uC720\uB9AC \uB4A4\uB97C \uC810\uC810 \uD750\uB9AC\uAC8C \uB9CC\uB4ED\uB2C8\uB2E4. \uBC84\uD2BC, \uD3B8\uC9D1\uCC3D \uC704\uCABD \uC720\uB9AC\uD310, \uBA54\uB274\uC5D0 \uC801\uC6A9\uB429\uB2C8\uB2E4. \uD31D\uC5C5\uC740 6~10\uB2E8\uACC4\uC758 \uD750\uB9BC\uB9CC \uB530\uB77C\uAC11\uB2C8\uB2E4.", "Higher values make the glass less transparent. 0 is clear glass; 1\u20135 gradually fade what is behind the glass toward the background color; 6\u201310 also blur what is behind the glass more and more. Applies to buttons, the glass panel above the editor and menus. Popups follow only the blur of levels 6\u201310."),
            render: (s) => {
              this.glassDemo(fresh(s));
              s.addSlider((slider) => slider.setLimits(0, 10, 1).setValue(st.glassLevel).onChange((v) => void this.setControlValue("glassLevel", v))).addExtraButton(
                (btn) => btn.setIcon("rotate-ccw").setTooltip(tr("\uAE30\uBCF8\uAC12\uC73C\uB85C \uB418\uB3CC\uB9AC\uAE30", "Restore default")).onClick(() => void this.setControlValue("glassLevel", DEFAULTS.glassLevel).then(() => this.update()))
              );
            }
          },
          dropdown("tint", tr("\uD2F4\uD2B8", "Tint"), tr("\uC720\uB9AC\uC5D0 \uC605\uC740 \uC0C9\uC744 \uC785\uD799\uB2C8\uB2E4. \uBC84\uD2BC, \uD0ED, \uBA54\uB274, \uD31D\uC5C5\uC5D0 \uD568\uAED8 \uC801\uC6A9\uB429\uB2C8\uB2E4.", "Adds a light color to the glass. Applies to buttons, tabs, menus and popups."), {
            none: tr("\uC5C6\uC74C (\uD22C\uBA85)", "None (clear)"),
            accent: tr("\uAC15\uC870\uC0C9", "Accent color"),
            obsidian: tr("Obsidian \uBCF4\uB77C", "Obsidian purple"),
            custom: tr("\uC0C9\uC0C1 \uC9C0\uC815", "Custom color")
          }),
          sub(tr("\uD2F4\uD2B8 \uC0C9", "Tint color"), void 0, () => st.tint === "custom", color("tintColor")),
          sub(tr("\uD2F4\uD2B8 \uC138\uAE30", "Tint strength"), tr("1\uC740 \uC544\uC8FC \uC605\uAC8C, 10\uC740 \uAC00\uC7A5 \uC9C4\uD558\uAC8C \uC785\uD799\uB2C8\uB2E4.", "1 is very light, 10 is the strongest."), () => st.tint !== "none", (s) => {
            s.addSlider((slider) => slider.setLimits(1, 10, 1).setValue(st.tintLevel).onChange((v) => void this.setControlValue("tintLevel", v)));
          }),
          sub(
            tr("\uD770\uC0C9 \uAE00\uC790", "White text"),
            tr("\uC720\uB9AC \uC704\uC758 \uC544\uC774\uCF58\uACFC \uAE00\uC790\uB97C \uD770\uC0C9\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uC9C4\uD55C \uD2F4\uD2B8\uC640 \uC798 \uC5B4\uC6B8\uB9BD\uB2C8\uB2E4. \uB2E4\uD06C \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uC6D0\uB798 \uD770\uC0C9\uC774\uB77C \uCC28\uC774\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.", "Shows icons and text on glass in white. Works well with strong tints. No difference in dark mode, where they are already white."),
            () => st.tint !== "none",
            (s) => {
              s.addToggle((t) => t.setValue(!!st.tintWhiteInk).onChange((v) => void this.setControlValue("tintWhiteInk", v)));
            }
          ),
          toggle("popupOpaque", tr("\uBD88\uD22C\uBA85\uD55C \uD31D\uC5C5", "Opaque popups"), tr("\uB300\uD654\uC0C1\uC790, \uBA85\uB839 \uD314\uB808\uD2B8, \uB9C1\uD06C \uBBF8\uB9AC\uBCF4\uAE30, \uC54C\uB9BC, \uD234\uD301 \uAC19\uC740 \uD31D\uC5C5\uC758 \uBC30\uACBD\uC785\uB2C8\uB2E4. \uB044\uBA74 \uBA54\uB274\uCC98\uB7FC \uB4A4\uAC00 \uC0B4\uC9DD \uBE44\uCE58\uACE0, \uCF1C\uBA74 \uBD88\uD22C\uBA85\uD558\uAC8C \uCC44\uC6C1\uB2C8\uB2E4.", "Background of popups such as dialogs, the command palette, link previews, notices and tooltips. Off: slightly see-through like menus. On: filled opaque.")),
          toggle("sideAcrylic", tr("\uC88C\uC6B0 \uD328\uB110 \uD22C\uBA85", "See-through side panels"), tr("\uC88C\uC6B0 \uD328\uB110 \uB4A4\uB85C \uBC14\uD0D5\uD654\uBA74\uACFC \uB2E4\uB978 \uCC3D\uC774 \uD750\uB9AC\uAC8C \uBE44\uCE69\uB2C8\uB2E4. Windows 11 22H2 \uC774\uC0C1\uC5D0\uC11C \uB3D9\uC791\uD558\uACE0, Windows \uC124\uC815\uC758 \uD22C\uBA85 \uD6A8\uACFC\uAC00 \uCF1C\uC838 \uC788\uC5B4\uC57C \uD569\uB2C8\uB2E4. \uCF1C\uBA74 \uD0ED \uC804\uD658 \uD6A8\uACFC\uB294 \uB80C\uC988\xB7\uC704\uC82F \uB300\uC2E0 \uC2EC\uD50C\uB85C \uBCF4\uC785\uB2C8\uB2E4. (Windows)", "Your desktop and other windows show through the left and right panels, blurred. Works on Windows 11 22H2 or later with transparency effects turned on in Windows settings. When on, the tab switch effect is shown as Simple instead of Lens or Widget. (Windows)"), import_obsidian4.Platform.isWin && !import_obsidian4.Platform.isMobile),
          toggle("refraction", tr("\uAD74\uC808", "Refraction"), tr("\uC720\uB9AC \uAC00\uC7A5\uC790\uB9AC\uC5D0\uC11C \uB4A4 \uBC30\uACBD\uC774 \uB80C\uC988\uCC98\uB7FC \uD718\uC5B4 \uBCF4\uC785\uB2C8\uB2E4. \uD654\uBA74\uC774 \uB290\uB824\uC9C0\uBA74 \uAEBC \uC8FC\uC138\uC694. iOS\uC640 iPadOS\uC5D0\uC11C\uB294 \uC9C0\uC6D0\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", "Bends the background at the glass edges like a lens. Turn off if the app feels slow. Not supported on iOS and iPadOS.")),
          (() => {
            const opts = { off: tr("\uB054", "Off"), pc: tr("\uB370\uC2A4\uD06C\uD1B1\uB9CC", "Desktop only"), pcTablet: tr("\uB370\uC2A4\uD06C\uD1B1\xB7\uD0DC\uBE14\uB9BF", "Desktop and tablet") };
            this.options.set("reduceMotion", opts);
            return {
              name: tr("\uCEF4\uD329\uD2B8 \uBAA8\uB4DC", "Compact mode"),
              desc: tr("\uCEF4\uD329\uD2B8 \uBAA8\uB4DC\uB97C \uC4F8 \uAE30\uAE30\uC785\uB2C8\uB2E4. \uCF1C\uBA74 \uBA54\uB274\uAC00 \uC791\uACE0 \uB124\uBAA8\uB098\uAC8C \uB204\uB978 \uC790\uB9AC\uC5D0\uC11C \uBC14\uB85C \uC5F4\uB9AC\uACE0, \uB2E8\uB3C5 \uBC84\uD2BC\uC740 \uC0B4\uC9DD \uCEE4\uC84C\uB2E4 \uBC14\uB85C \uC791\uC544\uC9C0\uBA70 \uBC84\uD2BC \uBB36\uC74C\uC740 \uCEE4\uC9C0\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBC84\uD2BC\uC5D0 \uC62C\uB9AC\uBA74 \uD638\uBC84\uC640 \uAE30\uD638\uAC00 \uCEE4\uC11C\uB97C \uB530\uB77C \uC870\uAE08\uB9CC \uC6C0\uC9C1\uC785\uB2C8\uB2E4. \uD3BC\uCCD0\uC9C0\uB294 \uAC80\uC0C9\uCC3D\uC740 \uD3BC\uCCD0\uC9C0\uB294 \uC6C0\uC9C1\uC784\uB9CC \uB0A8\uC2B5\uB2C8\uB2E4. \uB044\uBA74 \uBA54\uB274\uAC00 \uB113\uACE0 \uB465\uAE00\uAC8C \uBC84\uD2BC\uC5D0\uC11C \uD3BC\uCCD0\uC9C0\uACE0, \uBC84\uD2BC\uC774 \uD770\uC0C9\uC73C\uB85C \uD06C\uAC8C \uBD80\uD489\uB2C8\uB2E4. \uD734\uB300\uD3F0\uC740 \uB298 \uB048 \uC0C1\uD0DC\uC785\uB2C8\uB2E4.", "Devices that use compact mode. On: menus are smaller and squarer and open right where you click, single buttons grow slightly and shrink right away, and button groups do not grow. Hover highlights and icons follow the cursor only slightly. Expanding search fields keep only the expanding motion. Off: menus are wider and round and unfold from the button, and buttons puff up in white. Phones always use the off state."),
              visible: !import_obsidian4.Platform.isPhone,
              render: (s) => {
                const say = this.motionDemo(fresh(s));
                s.addDropdown(
                  (d) => d.addOptions(opts).setValue(this.getControlValue("reduceMotion")).onChange((v) => void this.setControlValue("reduceMotion", v).then(() => say(this.plugin.reduceMotion())))
                );
              }
            };
          })(),
          toggle("compactWindowControls", tr("\uCC3D \uC81C\uC5B4 \uBC84\uD2BC \uCD95\uC18C", "Compact window controls"), tr("\uCD5C\uC18C\uD654, \uCD5C\uB300\uD654, \uB2EB\uAE30 \uBC84\uD2BC\uC744 \uD3C9\uC18C\uC5D0\uB294 \uC791\uC740 \uC810\uC73C\uB85C \uC904\uC5EC \uB450\uACE0, \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uBA74 \uC6D0\uB798 \uD06C\uAE30\uB85C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. \uC904\uC5B4\uB4E0 \uB9CC\uD07C \uD0ED \uC904\uC774 \uB113\uC5B4\uC9D1\uB2C8\uB2E4. (Windows, Linux)", "Shrinks the minimize, maximize and close buttons to small dots until you hover them. The tab bar gets the freed space. (Windows, Linux)"), !import_obsidian4.Platform.isMobile)
        ]
      },
      {
        type: "group",
        heading: tr("\uD3B8\uC9D1\uCC3D", "Editor"),
        items: [
          {
            name: tr("\uACBD\uB85C \uD45C\uC2DC", "Show path"),
            desc: tr("\uACBD\uB85C \uD45C\uC2DC\uB97C \uACE0\uB974\uBA74 \uD3B8\uC9D1\uCC3D \uD0ED \uC904 \uC704\uCABD \uAC00\uC6B4\uB370\uC5D0 \uD604\uC7AC \uBB38\uC11C\uC758 \uACBD\uB85C\uB97C \uD45C\uC2DC\uD558\uACE0, \uD0ED\uC740 \uADF8 \uC544\uB798 \uC904\uC5D0 \uC88C\uC6B0 \uD3ED\uC744 \uBAA8\uB450 \uC368\uC11C \uBC30\uCE58\uD569\uB2C8\uB2E4. \uD3F4\uB354 \uC774\uB984\uC744 \uB204\uB974\uBA74 \uD30C\uC77C \uD0D0\uC0C9\uAE30\uC5D0\uC11C \uD574\uB2F9 \uD3F4\uB354\uB97C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1, \uD0DC\uBE14\uB9BF)", "Show path: shows the current note's path at the top center of the editor tab bar and moves the tabs to a full-width row below. Click a folder name to reveal it in the file explorer. (Desktop, tablet)"),
            visible: !import_obsidian4.Platform.isPhone,
            render: (s) => this.pickRow(fresh(s), "showPath", [
              { value: true, label: tr("\uACBD\uB85C \uD45C\uC2DC", "Show path"), draw: (svg) => drawTabBar(svg, true) },
              { value: false, label: tr("\uD55C \uC904", "One row"), draw: (svg) => drawTabBar(svg, false) }
            ])
          },
          toggle("miniBar", tr("\uC2A4\uD06C\uB864 \uC2DC \uD0ED \uC904 \uCD95\uC18C", "Collapse tab bar on scroll"), tr("\uD3B8\uC9D1\uCC3D\uC744 \uC544\uB798\uB85C \uC2A4\uD06C\uB864\uD558\uBA74 \uD0ED \uC904\uC744 \uC811\uACE0 \uD604\uC7AC \uBB38\uC11C \uC81C\uBAA9\uB9CC \uC791\uAC8C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uC704\uB85C \uC2A4\uD06C\uB864\uD558\uAC70\uB098 \uC81C\uBAA9\uC744 \uB204\uB974\uBA74 \uB2E4\uC2DC \uD3BC\uCE69\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1, \uD0DC\uBE14\uB9BF)", "Scrolling down in the editor collapses the tab bar to a small title of the current note. Scroll up or click the title to expand it again. (Desktop, tablet)"), !import_obsidian4.Platform.isPhone),
          toggle("webTint", tr("\uBAB0\uC785\uD615 \uC6F9 \uBCF4\uAE30", "Immersive web view"), tr("\uC6F9 \uBDF0\uC5B4\uC5D0\uC11C \uD398\uC774\uC9C0\uAC00 \uD0ED \uC904 \uB4A4\uB85C \uC9C0\uB098\uAC00\uAC8C \uD558\uACE0, \uD0ED \uC904\uACFC \uBC84\uD2BC\uC744 \uD398\uC774\uC9C0\uC758 \uB300\uD45C \uC0C9\uC73C\uB85C \uCE60\uD569\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1, \uD0DC\uBE14\uB9BF)", "In the web viewer, lets the page scroll behind the tab bar and colors the tab bar and its buttons with the page's theme color. (Desktop, tablet)"), !import_obsidian4.Platform.isPhone),
          toggle("folderTint", tr("\uD3F4\uB354 \uC0C9 \uD0ED \uC904", "Folder-colored tab bar"), tr("\uD3B8\uC9D1\uCC3D \uD0ED \uC904\uC744 \uC9C0\uAE08 \uBB38\uC11C\uAC00 \uB4E0 \uD3F4\uB354\uC758 \uC0C9\uC73C\uB85C \uCE60\uD569\uB2C8\uB2E4. \uC0AC\uC774\uB4DC\uBC14\uC5D0 Notebook Navigator\uAC00 \uBCF4\uC774\uBA74 \uADF8 \uD50C\uB7EC\uADF8\uC778\uC5D0\uC11C \uC815\uD55C \uD3F4\uB354 \uBC30\uACBD\uC0C9\uC744 \uB530\uB985\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1, \uD0DC\uBE14\uB9BF)", "Colors the editor tab bar with the color of the folder the current note is in. When Notebook Navigator is shown in a sidebar, follows the folder background colors set there. (Desktop, tablet)"), !import_obsidian4.Platform.isPhone),
          toggle("headingRule", tr("\uC81C\uBAA9 \uC544\uB798 \uAC00\uB85C\uC904", "Line under headings"), tr("\uC81C\uBAA9(H1~H6) \uC544\uB798\uC5D0 \uC587\uC740 \uAC00\uB85C\uC904\uC744 \uAE0B\uC2B5\uB2C8\uB2E4. \uB77C\uC774\uD2B8 \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uAC80\uC740\uC0C9, \uB2E4\uD06C \uBAA8\uB4DC\uC5D0\uC11C\uB294 \uD770\uC0C9\uC785\uB2C8\uB2E4.", "Draws a thin line under headings (H1\u2013H6). Black in light mode, white in dark mode."))
        ]
      },
      {
        type: "group",
        heading: tr("\uC0AC\uC774\uB4DC\uBC14 \uD0ED", "Sidebar tabs"),
        items: [
          ...(() => {
            const move = true;
            const see = this.plugin.sideSeeThrough();
            const anims = [
              // 좌우 패널 투명이 켜져 있으면 렌즈·위젯은 심플로 보이므로 고를 수 없게 뺀다 (사용자 요청)
              ...see ? [] : [{ value: "lens", label: tr("\uB80C\uC988", "Lens"), draw: (svg) => drawTabAnim(svg, "lens", move) }],
              { value: "none", label: tr("\uC2EC\uD50C", "Simple"), draw: (svg) => drawTabAnim(svg, "none", move) },
              ...import_obsidian4.Platform.isPhone ? [] : [{ value: "list", label: tr("\uBAA9\uB85D", "List"), draw: (svg) => drawTabAnim(svg, "list", move) }],
              ...import_obsidian4.Platform.isPhone || see ? [] : [{ value: "widget", label: tr("\uC704\uC82F", "Widget"), draw: (svg) => drawTabAnim(svg, "widget", move) }]
            ];
            const opts = Object.fromEntries(anims.map((a) => [a.value, a.label]));
            this.options.set("tabAnimLeft", opts);
            this.options.set("tabAnimRight", opts);
            const descs = {
              lens: tr("\uC120\uD0DD \uD45C\uC2DC\uAC00 \uB80C\uC988\uCC98\uB7FC \uBBF8\uB044\uB7EC\uC9C0\uBA70 \uC62E\uACA8 \uAC11\uB2C8\uB2E4.", "The selection slides over like a lens."),
              none: tr("\uD6A8\uACFC \uC5C6\uC774 \uC120\uD0DD\uD55C \uD0ED\uC744 \uAC15\uC870\uC0C9\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4.", "No effect; the selected tab is shown in the accent color."),
              list: tr("\uD0ED\uC744 \uBC84\uD2BC \uC904 \uC544\uB798\uC5D0 \uD55C \uC904\uC5D0 \uD558\uB098\uC529 \uB298\uC5B4\uB193\uACE0, \uC120\uD0DD\uD55C \uD0ED\uC744 \uAC15\uC870\uC0C9\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1, \uD0DC\uBE14\uB9BF)", "Tabs are listed one per row below the button row, and the selected tab is shown in the accent color. (Desktop, tablet)"),
              widget: tr(
                "\uD0ED \uBB36\uC74C\uB9C8\uB2E4 \uB465\uADFC \uCE74\uB4DC\uAC00 \uB418\uACE0, \uCE74\uB4DC \uC606 \uC810 \uD45C\uC2DC\uB85C \uD0ED\uC744 \uB118\uAE41\uB2C8\uB2E4. \uD0ED\uC744 \uBC14\uAFB8\uB294 \uBC29\uBC95\uC740 \uC138 \uAC00\uC9C0\uC785\uB2C8\uB2E4: \uC810 \uD45C\uC2DC\uC5D0 \uB9C8\uC6B0\uC2A4\uB97C \uAC00\uC838\uAC00\uBA74 \uB098\uD0C0\uB098\uB294 \uC704\uC544\uB798 \uD654\uC0B4\uD45C \uB204\uB974\uAE30, \uC810 \uD45C\uC2DC\uB97C \uB20C\uB7EC \uD3BC\uCE5C \uD0ED \uC904\uC5D0\uC11C \uD0ED \uACE0\uB974\uAE30, \uC810 \uD45C\uC2DC\uC5D0 \uB9C8\uC6B0\uC2A4\uB97C \uC62C\uB9AC\uACE0 \uD720 \uB3CC\uB9AC\uAE30. (\uB370\uC2A4\uD06C\uD1B1)",
                "Each tab group becomes a rounded card, with page dots beside it. There are three ways to switch tabs: click the up/down arrows that appear when you hover near the dots, click the dots and pick a tab from the tab bar that opens, or hover over the dots and scroll the wheel. (Desktop)"
              )
            };
            const descOf = (key) => {
              const raw = st[key];
              const note = see && (raw === "lens" || raw === "widget") ? tr(" \uC88C\uC6B0 \uD328\uB110 \uD22C\uBA85\uC774 \uCF1C\uC838 \uC788\uC5B4 \uB80C\uC988\xB7\uC704\uC82F \uB300\uC2E0 \uC2EC\uD50C\uB85C \uBCF4\uC785\uB2C8\uB2E4.", " See-through side panels are on, so Simple is shown instead of Lens or Widget.") : "";
              return (descs[this.getControlValue(key)] || "") + note;
            };
            return [
              { name: tr("\uC67C\uCABD \uD328\uB110 \uD0ED \uC804\uD658 \uD6A8\uACFC", "Left panel tab switch effect"), desc: descOf("tabAnimLeft"), render: (s) => this.pickRow(fresh(s), "tabAnimLeft", anims) },
              { name: tr("\uC624\uB978\uCABD \uD328\uB110 \uD0ED \uC804\uD658 \uD6A8\uACFC", "Right panel tab switch effect"), desc: descOf("tabAnimRight"), render: (s) => this.pickRow(fresh(s), "tabAnimRight", anims) }
            ];
          })()
        ]
      },
      {
        type: "group",
        // 탭 전환 효과와 나누기만 한다 (사용자 요청: 묶음 이름은 두지 않는다)
        items: [
          // 위젯은 탭 줄을 숨기고 늘 넓게 펼쳐 두 패널 다 위젯이면 뺀다 (사용자 요청)
          toggle("tabWide", tr("\uD0ED \uC904 \uB113\uAC8C", "Wide tab bar"), tr("\uC0AC\uC774\uB4DC\uBC14 \uD0ED\uC744 \uC0AC\uC774\uB4DC\uBC14 \uC88C\uC6B0 \uB05D\uAE4C\uC9C0 \uB113\uD788\uACE0, \uBCF4\uAE30\uC758 \uBC84\uD2BC\uB4E4\uC744 \uD3BC\uCCD0\uC11C \uBCF4\uC5EC \uC90D\uB2C8\uB2E4. \uB9E8 \uC704 \uD0ED \uBB36\uC74C\uC740 \uBC84\uD2BC \uC904 \uC544\uB798\uB85C \uD55C \uC904 \uB0B4\uB824 \uBC30\uCE58\uD569\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1)", "Stretches the sidebar tabs across the full sidebar width and shows the view's buttons expanded. The top tab group moves one row down, below the button row. (Desktop)"), () => !import_obsidian4.Platform.isMobile && !allWidget()),
          // 탭 표시 방법 (사용자 요청: 예전 "탭 이름 표시" 켜고 끄기). 데스크톱·태블릿. 렌즈·심플 패널이 없으면 뺀다
          dropdown(
            "tabLabel",
            tr("\uD0ED \uD45C\uC2DC \uBC29\uBC95", "Tab labels"),
            tr("\uC0AC\uC774\uB4DC\uBC14 \uD0ED\uC5D0 \uAE30\uD638\uC640 \uC774\uB984 \uC911 \uBB34\uC5C7\uC744 \uBCF4\uC77C\uC9C0 \uACE0\uB985\uB2C8\uB2E4. \uD0ED\uC774 \uD558\uB098\uBFD0\uC778 \uBB36\uC74C\uC740 \uC774 \uC124\uC815\uACFC \uAD00\uACC4\uC5C6\uC774 \uC774\uB984\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4. (\uB370\uC2A4\uD06C\uD1B1, \uD0DC\uBE14\uB9BF)", "Choose whether sidebar tabs show icons, names, or both. Groups with a single tab always show the name. (Desktop, tablet)"),
            { icon: tr("\uAE30\uD638\uB9CC", "Icons only"), both: tr("\uC774\uB984\uACFC \uAE30\uD638", "Icons and names"), name: tr("\uC774\uB984\uB9CC", "Names only") },
            () => !import_obsidian4.Platform.isPhone && pillTabs()
          ),
          // 태블릿 서랍 아래 칸 (체험, 사용자 요청: 끌어 놓기 대신 설정에서 고른다, drawer-split.ts). 서랍에 있는 보기 중에서 고른다
          ...["left", "right"].map((side) => ({
            name: side === "left" ? tr("\uC67C\uCABD \uC11C\uB78D \uC544\uB798 \uCE78", "Left drawer lower pane") : tr("\uC624\uB978\uCABD \uC11C\uB78D \uC544\uB798 \uCE78", "Right drawer lower pane"),
            desc: tr("\uC11C\uB78D\uC744 \uC704\uC544\uB798\uB85C \uB098\uB220 \uC544\uB798 \uCE78\uC5D0 \uD568\uAED8 \uBCFC \uBCF4\uAE30\uB97C \uACE0\uB985\uB2C8\uB2E4. \uC704 \uCE78\uC740 \uC11C\uB78D\uC5D0\uC11C \uACE0\uB978 \uBCF4\uAE30\uC774\uACE0, \uC544\uB798 \uCE78 \uBCF4\uAE30\uB97C \uC704\uC5D0\uC11C \uACE0\uB974\uBA74 \uADF8\uB3D9\uC548\uC740 \uB098\uB204\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. (\uD0DC\uBE14\uB9BF)", "Splits the drawer and shows the chosen view in the lower pane. The upper pane is the view selected in the drawer; while the lower view is selected above, the drawer is not split. (Tablet)"),
            visible: () => import_obsidian4.Platform.isTablet,
            render: (s) => {
              const drawer = side === "left" ? this.app.workspace.leftSplit : this.app.workspace.rightSplit;
              const leaves = (drawer.children || []).filter((l) => l.view);
              fresh(s).addDropdown((dd) => {
                dd.addOption("", tr("\uB098\uB204\uC9C0 \uC54A\uAE30", "No split"));
                for (const l of leaves) dd.addOption(l.view.getViewType(), l.getDisplayText());
                dd.setValue(this.plugin.settings.drawerBottom[side] || "").onChange((v) => {
                  if (drawer) this.plugin.drawerSplitSet(drawer, side, v);
                });
              });
            }
          }))
        ]
      },
      {
        type: "group",
        heading: tr("\uD1A0\uAE00\uACFC \uCCB4\uD06C\uBC15\uC2A4", "Toggles and checkboxes"),
        items: [
          toggle("iosColors", tr("\uD1A0\uAE00 \uCD08\uB85D\xB7\uC2AC\uB77C\uC774\uB354 \uD30C\uB791", "Green toggles, blue sliders"), tr("\uCF1C\uBA74 \uD1A0\uAE00\uC740 \uCD08\uB85D\uC0C9, \uC2AC\uB77C\uC774\uB354\uB294 \uD30C\uB780\uC0C9\uC73C\uB85C \uD45C\uC2DC\uD569\uB2C8\uB2E4. \uB044\uBA74 \uB458 \uB2E4 \uAC15\uC870\uC0C9\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4.", "On: toggles are green and sliders are blue. Off: both use the accent color.")),
          dropdown("taskStyle", tr("\uD560 \uC77C \uCCB4\uD06C\uBC15\uC2A4 \uBAA8\uC591", "Task checkbox style"), tr("\uCCB4\uD06C: \uC0C9\uC774 \uCC44\uC6CC\uC9C4 \uC6D0\uC5D0 \uCCB4\uD06C \uD45C\uC2DC\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4. \uB9C1: \uD14C\uB450\uB9AC \uC6D0 \uC548\uC5D0 \uC791\uC740 \uC6D0\uC774 \uB098\uD0C0\uB0A9\uB2C8\uB2E4.", "Check: a filled circle with a check mark. Ring: a small dot inside an outlined circle."), {
            check: tr("\uCCB4\uD06C", "Check"),
            ring: tr("\uB9C1", "Ring")
          }),
          dropdown("taskColor", tr("\uD560 \uC77C \uCCB4\uD06C\uBC15\uC2A4 \uC0C9", "Task checkbox color"), void 0, {
            yellow: tr("\uB178\uB791", "Yellow"),
            accent: tr("\uAC15\uC870\uC0C9", "Accent color"),
            custom: tr("\uC0C9\uC0C1 \uC9C0\uC815", "Custom color")
          }),
          sub(tr("\uCCB4\uD06C\uBC15\uC2A4 \uC0C9 \uC9C0\uC815", "Checkbox color"), void 0, () => st.taskColor === "custom", color("taskColorCustom"))
        ]
      },
      {
        type: "group",
        heading: tr("\uD30C\uC77C \uD0D0\uC0C9\uAE30", "File explorer"),
        items: [
          toggle("navCompact", tr("\uC904 \uAC04\uACA9 \uC881\uAC8C", "Compact rows"), tr("\uD30C\uC77C \uBAA9\uB85D \uD56D\uBAA9\uC758 \uC704\uC544\uB798 \uAC04\uACA9\uC744 \uCEF4\uD4E8\uD130\uB9CC\uD07C \uC904\uC5EC \uD55C \uD654\uBA74\uC5D0 \uB354 \uB9CE\uC774 \uBCF4\uC774\uAC8C \uD569\uB2C8\uB2E4. (\uBAA8\uBC14\uC77C)", "Reduces the vertical spacing of file list items to the desktop size so more fit on screen. (Mobile)"), import_obsidian4.Platform.isMobile),
          toggle("fileStripes", tr("\uC904\uBB34\uB2AC \uBC30\uACBD", "Striped rows"), tr("\uD30C\uC77C \uBAA9\uB85D\uC5D0 \uD55C \uC904\uC529 \uBC88\uAC08\uC544 \uC904\uBB34\uB2AC\uB97C \uAE54\uC544 \uD56D\uBAA9\uC744 \uAD6C\uBD84\uD558\uAE30 \uC27D\uAC8C \uD569\uB2C8\uB2E4.", "Alternates row backgrounds in the file list so items are easier to tell apart."), !import_obsidian4.Platform.isMobile),
          toggle("fileGuides", tr("\uB4E4\uC5EC\uC4F0\uAE30 \uC138\uB85C\uC904", "Indentation guides"), tr("\uD3F4\uB354 \uC548 \uD56D\uBAA9 \uC67C\uCABD\uC5D0 \uD3F4\uB354 \uB2E8\uACC4\uB97C \uBCF4\uC5EC \uC8FC\uB294 \uC138\uB85C\uC904\uC744 \uAE0B\uC2B5\uB2C8\uB2E4.", "Draws vertical lines left of the items inside a folder to show the folder levels.")),
          dropdown("fileIcons", tr("\uD30C\uC77C \uD0D0\uC0C9\uAE30 \uC2A4\uD0C0\uC77C", "File explorer style"), tr("\uAE30\uBCF8: \uC785\uCCB4 \uD3F4\uB354\xB7\uBB38\uC11C \uC544\uC774\uCF58. \uC2EC\uD50C: Obsidian\uC758 \uB2EB\uD78C \uD3F4\uB354 \uC544\uC774\uCF58\uC744 \uD3F4\uB354\uC5D0\uB9CC \uBD99\uC774\uACE0 \uBB38\uC11C\uC5D0\uB294 \uBD99\uC774\uC9C0 \uC54A\uC73C\uBA70, \uBAA9\uB85D\uC744 \uC870\uAE08 \uD06C\uAC8C \uD45C\uC2DC\uD569\uB2C8\uB2E4.", "Default: shaded folder and note icons. Simple: Obsidian's closed folder icon on folders only, no icon on notes, and a slightly larger list."), {
            none: tr("\uC5C6\uC74C", "None"),
            finder: tr("\uAE30\uBCF8", "Default"),
            line: tr("\uC2EC\uD50C", "Simple")
          }),
          dropdown("folderColor", tr("\uD3F4\uB354 \uC544\uC774\uCF58 \uC0C9", "Folder icon color"), void 0, {
            blue: tr("\uAE30\uBCF8 \uD30C\uB791", "Default blue"),
            accent: tr("\uAC15\uC870\uC0C9", "Accent color"),
            custom: tr("\uC0C9\uC0C1 \uC9C0\uC815", "Custom color")
          }),
          sub(tr("\uD3F4\uB354 \uC544\uC774\uCF58 \uC0C9 \uC9C0\uC815", "Custom folder icon color"), void 0, () => st.folderColor === "custom", color("folderColorCustom"))
        ]
      },
      {
        type: "group",
        heading: tr("\uD3F4\uB354 \uC0C9", "Folder color"),
        items: this.folderColorItems()
      },
      {
        type: "group",
        // 제목 없이 이름별 색 바로 아래에 따로 묶는다 (사용자 요청: 묶음 이름은 두지 않고 나누기만)
        items: this.paletteItems()
      }
    ];
    for (const d of defs) if ("items" in d && d.type === "group") d.items = d.items.filter((i) => !("visible" in i) || i.visible !== false);
    return defs;
  }
  // 폴더 색 관리: 이름별로 지정된 색(바꾸기·지우기·더하기). 색 고르기 창의 팔레트는 따로 묶음(paletteItems, 사용자 요청).
  // 둘 다 data.json 에 둔다. 줄은 위아래를 줄여 표처럼 쓴다 (CSS: .lg-fc-row, 사용자 요청). 자기 묶음 안이라 하위 항목 들여쓰기는 하지 않는다
  folderColorItems() {
    const pl = this.plugin;
    const map = pl.shared.folderColorsByName || (pl.shared.folderColorsByName = {});
    const row = (s, ...cls) => {
      fresh(s).setClass("lg-fc-row");
      for (const c of cls) s.setClass(c);
      return s;
    };
    const items = [
      {
        name: tr("\uC774\uB984\uBCC4 \uC0C9", "Colors by name"),
        desc: tr("\uD3F4\uB354 \uC774\uB984\uBCC4\uB85C \uC0C9\uC744 \uC9C0\uC815\uD569\uB2C8\uB2E4. \uC774\uB984\uC774 \uAC19\uC740 \uD3F4\uB354\uB294 \uC704\uCE58\uC640 \uAD00\uACC4\uC5C6\uC774 \uAC19\uC740 \uC0C9\uC774 \uB418\uACE0, \uD558\uC704 \uD3F4\uB354\uC640 \uBB38\uC11C\uB294 \uB530\uB85C \uC9C0\uC815\uD558\uC9C0 \uC54A\uC73C\uBA74 \uC0C1\uC704 \uD3F4\uB354\uC758 \uC0C9\uC744 \uB530\uB985\uB2C8\uB2E4. \uD30C\uC77C \uD0D0\uC0C9\uAE30\uC5D0\uC11C \uD3F4\uB354\uB97C \uC6B0\uD074\uB9AD\uD55C \uB4A4 '\uD3F4\uB354 \uC0C9'\uC744 \uC120\uD0DD\uD574\uB3C4 \uC9C0\uC815\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", "Assigns colors by folder name. Folders with the same name get the same color wherever they are, and subfolders and notes follow their parent's color unless set separately. You can also right-click a folder in the file explorer and choose 'Folder color'.")
      }
    ];
    const names = Object.keys(map).sort((x, y) => x.localeCompare(y, (0, import_obsidian4.getLanguage)()));
    if (!names.length) items.push({ name: tr("\uC9C0\uC815\uB41C \uC0C9 \uC5C6\uC74C", "No colors assigned"), searchable: false, render: (s) => void row(s) });
    for (const name of names) {
      items.push({
        name,
        aliases: [tr("\uD3F4\uB354 \uC0C9", "Folder color")],
        render: (s) => {
          const n = pl.folderCount(name);
          row(s).addColorPicker(
            (c) => c.setValue(map[name]).onChange((value) => {
              map[name] = value.toUpperCase();
              void pl.saveFolderColors();
            })
          ).addExtraButton(
            (btn) => btn.setIcon("trash-2").setTooltip(tr("\uC0C9 \uC9C0\uC6B0\uAE30", "Clear color")).onClick(() => {
              delete map[name];
              void pl.saveFolderColors().then(() => this.update());
            })
          );
          s.controlEl.prepend(createSpan({ cls: "lg-fc-count", text: n ? tr(`\uD3F4\uB354 ${n}\uAC1C`, `${n} folder${n === 1 ? "" : "s"}`) : tr("\uD574\uB2F9 \uD3F4\uB354 \uC5C6\uC74C", "No matching folders") }));
        }
      });
    }
    items.push({
      name: tr("\uC0C9 \uCD94\uAC00", "Add color"),
      render: (s) => {
        let newName = "";
        let newHex = (pl.folderPalette()[0] || ["", "#4981D0"])[1];
        row(s, "lg-fc-add-row").addText((t) => t.setPlaceholder(tr("\uD3F4\uB354 \uC774\uB984", "Folder name")).onChange((v) => newName = v.trim())).addColorPicker((c) => c.setValue(newHex).onChange((v) => newHex = v.toUpperCase())).addButton(
          (btn) => btn.setButtonText(tr("\uCD94\uAC00", "Add")).onClick(() => {
            if (!newName) return;
            map[newName] = newHex;
            void pl.saveFolderColors().then(() => this.update());
          })
        );
      }
    });
    return items;
  }
  // 색 고르기 창의 팔레트(고치기·끌어서 순서·더하기·빼기·기본으로)
  paletteItems() {
    const pl = this.plugin;
    const row = (s, ...cls) => {
      fresh(s).setClass("lg-fc-row");
      for (const c of cls) s.setClass(c);
      return s;
    };
    const items = [];
    items.push({
      name: tr("\uD314\uB808\uD2B8", "Palette"),
      desc: tr("\uD3F4\uB354 \uC0C9 \uC120\uD0DD \uCC3D\uC5D0 \uD45C\uC2DC\uB418\uB294 \uC0C9\uC785\uB2C8\uB2E4. \uC624\uB978\uCABD \uC190\uC7A1\uC774\uB97C \uB04C\uC5B4 \uC21C\uC11C\uB97C \uBC14\uAFC0 \uC218 \uC788\uACE0, \uC0C9 \uCF54\uB4DC \uCE78\uC5D0 HEX \uAC12\uC744 \uBD99\uC5EC \uB123\uC744 \uC218\uB3C4 \uC788\uC2B5\uB2C8\uB2E4. \uD314\uB808\uD2B8\uB97C \uBC14\uAFD4\uB3C4 \uC774\uBBF8 \uC9C0\uC815\uD55C \uD3F4\uB354 \uC0C9\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", "Colors shown in the folder color picker. Drag the handle on the right to reorder, or paste a HEX value into the color code field. Changing the palette does not change colors already assigned to folders."),
      render: (s) => {
        fresh(s).addExtraButton(
          (btn) => btn.setIcon("rotate-ccw").setTooltip(tr("\uAE30\uBCF8 \uD314\uB808\uD2B8\uB85C \uB418\uB3CC\uB9AC\uAE30", "Restore default palette")).onClick(() => {
            new ConfirmModal(
              this.app,
              tr("\uAE30\uBCF8 \uD314\uB808\uD2B8\uB85C \uB418\uB3CC\uB9B4\uAE4C\uC694?", "Restore the default palette?"),
              tr("\uD314\uB808\uD2B8\uC5D0\uC11C \uACE0\uCE58\uAC70\uB098 \uB354\uD55C \uC0C9\uC774 \uBAA8\uB450 \uC0AC\uB77C\uC9D1\uB2C8\uB2E4. \uC774\uBBF8 \uD3F4\uB354\uC5D0 \uC9C0\uC815\uD55C \uC0C9\uC740 \uBC14\uB00C\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.", "All colors you edited or added to the palette will be lost. Colors already assigned to folders stay the same."),
              tr("\uB418\uB3CC\uB9AC\uAE30", "Restore"),
              () => {
                delete pl.shared.folderPalette;
                void pl.saveData(pl.shared).then(() => this.update());
              }
            ).open();
          })
        );
      }
    });
    const edit = async (fn) => {
      if (!Array.isArray(pl.shared.folderPalette)) pl.shared.folderPalette = FOLDER_PALETTE.map(([n, h]) => [n, h]);
      fn(pl.shared.folderPalette);
      await pl.saveData(pl.shared);
    };
    const rows = [];
    pl.folderPalette().forEach(([name, hex], i) => {
      items.push({
        name: "",
        aliases: [name],
        render: (s) => this.paletteRow(row(s, "lg-fc-pal-row"), name, hex, i, rows, edit)
      });
    });
    items.push({
      name: "",
      searchable: false,
      render: (s) => {
        row(s).addButton(
          (btn) => btn.setButtonText(tr("\uD314\uB808\uD2B8\uC5D0 \uC0C9 \uCD94\uAC00", "Add color to palette")).onClick(() => {
            void edit((p) => p.push([tr("\uC0C8 \uC0C9", "New color"), "#888888"])).then(() => this.update());
          })
        );
      }
    });
    return items;
  }
  // 팔레트 한 줄: [이름 | 색 코드 | 색 | 빼기 | 손잡이]
  paletteRow(st, name, hex, i, rows, edit) {
    const pl = this.plugin;
    let picker = null;
    let code = null;
    const setHex = (v) => {
      void edit((p) => {
        p[i][1] = v;
      });
    };
    st.addText(
      (t) => t.setValue(name).setPlaceholder(tr("\uC774\uB984", "Name")).onChange((v) => {
        void edit((p) => {
          p[i][0] = v.trim() || name;
        });
      })
    ).addText((t) => {
      code = t;
      t.inputEl.addClass("lg-fc-hex");
      t.inputEl.spellcheck = false;
      t.setValue(hex.toUpperCase()).onChange((v) => {
        const m = /^#?([0-9a-f]{6})$/i.exec(v.trim());
        if (!m) return;
        const h = "#" + m[1].toUpperCase();
        if (picker !== null) picker.setValue(h.toLowerCase());
        setHex(h);
      });
      t.inputEl.addEventListener("blur", () => {
        const cur = (pl.folderPalette()[i] || [])[1];
        if (cur) t.setValue(cur.toUpperCase());
      });
    }).addColorPicker((c) => {
      picker = c;
      c.setValue(hex.toLowerCase()).onChange((v) => {
        if (code !== null) code.setValue(v.toUpperCase());
        setHex(v.toUpperCase());
      });
    }).addExtraButton(
      (btn) => btn.setIcon("trash-2").setTooltip(tr("\uD314\uB808\uD2B8\uC5D0\uC11C \uBE7C\uAE30", "Remove from palette")).onClick(() => {
        void edit((p) => p.splice(i, 1)).then(() => this.update());
      })
    );
    const el = st.settingEl;
    el.lgIdx = i;
    rows[i] = el;
    const grip = createDiv({ cls: "lg-fc-grip" });
    (0, import_obsidian4.setIcon)(grip, "grip-vertical");
    (0, import_obsidian4.setTooltip)(grip, tr("\uB04C\uC5B4\uC11C \uC21C\uC11C \uBC14\uAFB8\uAE30", "Drag to reorder"));
    el.appendChild(grip);
    grip.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const doc = grip.ownerDocument;
      const live = rows.filter((r) => r && r.isConnected);
      el.addClass("lg-fc-dragging");
      doc.body.addClass("lg-fc-sorting");
      const move = (ev) => {
        const others = live.filter((r) => r !== el);
        const before = others.find((r) => {
          const rr = r.getBoundingClientRect();
          return ev.clientY < rr.top + rr.height / 2;
        });
        const parent = el.parentElement;
        if (before) {
          if (el.nextSibling !== before) parent.insertBefore(el, before);
        } else {
          const last = others[others.length - 1];
          if (last && last.nextSibling !== el) parent.insertBefore(el, last.nextSibling);
        }
      };
      const finish = async () => {
        doc.removeEventListener("pointermove", move);
        doc.removeEventListener("pointerup", up);
        doc.removeEventListener("pointercancel", up);
        el.removeClass("lg-fc-dragging");
        doc.body.removeClass("lg-fc-sorting");
        const order = live.slice().sort((x, y) => x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1).map((r) => r.lgIdx);
        if (order.every((k, j) => k === j)) return;
        await edit((p) => {
          const copy = p.slice();
          p.splice(0, p.length, ...order.map((k) => copy[k]));
        });
        this.update();
      };
      const up = () => {
        void finish();
      };
      doc.addEventListener("pointermove", move);
      doc.addEventListener("pointerup", up);
      doc.addEventListener("pointercancel", up);
    });
  }
};

// src/core.ts
var coreMethods = {
  // 지금 테마가 Glass Shelf 인가 (Obsidian 이 고른 테마 이름)
  themeOn() {
    const cc = this.app.customCss;
    return !!cc && cc.theme === THEME_NAME;
  },
  // 테마 상태에 맞춰 자식을 붙이거나 뗀다. 테마를 빠르게 여러 번 바꿔도 차례로 한다
  syncCore() {
    this.coreQueue = (this.coreQueue ?? Promise.resolve()).then(() => this.applyCore()).catch((err) => console.error("[glass-shelf] theme switch", err));
    return this.coreQueue;
  },
  async applyCore() {
    const on = this.themeOn();
    if (on === !!this.core) return;
    if (this.core) {
      const core2 = this.core;
      this.removeChild(core2);
      const self = this;
      for (const k of Object.keys(self)) if (!this.coreKeys.has(k)) delete self[k];
      this.core = null;
      this.unloaded = true;
      return;
    }
    delete this.unloaded;
    this.coreKeys = new Set(Object.keys(this));
    this.coreKeys.add("coreKeys");
    const core = new import_obsidian5.Component();
    core.onunload = () => this.teardown();
    this.core = core;
    this.addChild(core);
    await this.startCore();
  },
  // 테마가 켜졌을 때의 준비 (예전 onload 의 본문)
  async startCore() {
    this.coreStartAt = window.performance.now();
    const raw = await this.loadData() || {};
    migrateGlassLevel(raw);
    migrateTabAnim(raw);
    migrateTabLabel(raw);
    delete raw.frost;
    delete raw.hoverSize;
    delete raw.activeTabColor;
    delete raw.activeTabColorCustom;
    delete raw.widgetDecor;
    this.shared = Object.assign({}, DEFAULTS, raw);
    this.settings = this.shared;
    try {
      if (typeof this.app.saveLocalStorage === "function") for (const k of OLD_DEVICE_KEYS) this.app.saveLocalStorage(k, null);
    } catch {
    }
    this.addSettingTab(new GlassShelfSettingTab(this.app, this));
    this.segWatched = /* @__PURE__ */ new WeakSet();
    this.tabsWatched = /* @__PURE__ */ new WeakSet();
    this.observers = [];
    this.kbWatched = /* @__PURE__ */ new WeakSet();
    this.docs = /* @__PURE__ */ new Set();
    this.refractor = new Refractor();
    if (import_obsidian5.Platform.isMobile && typeof this.app.loadLocalStorage === "function") {
      this.refractor.warmIO = {
        load: () => this.app.loadLocalStorage("lg-rf-warm"),
        save: (v) => this.app.saveLocalStorage("lg-rf-warm", v)
      };
      this.app.workspace.onLayoutReady(() => window.setTimeout(() => !this.unloaded && this.refractor.warmUp(), 1500));
    }
    this.attachDoc(document);
    this.app.workspace.iterateAllLeaves((leaf) => {
      const d = leaf.view && leaf.view.containerEl && leaf.view.containerEl.ownerDocument;
      if (d && d !== document) this.attachDoc(d);
    });
    this.applySettings();
    if (!import_obsidian5.Platform.isMobile) {
      const wsEl = this.app.workspace.containerEl;
      let open = wsEl.hasClass("is-left-sidedock-open");
      let timer = 0;
      const syncRight = () => document.body.toggleClass("lg-right-open", wsEl.hasClass("is-right-sidedock-open"));
      syncRight();
      let rightWas = wsEl.hasClass("is-right-sidedock-open");
      let animTimer = 0;
      let trackEl = null;
      let trackRaf = 0;
      let trackStart = 0;
      let trackLast = -1;
      let trackSame = 0;
      const stopTrack = () => {
        window.cancelAnimationFrame(trackRaf);
        if (trackEl) {
          trackEl.removeClass("lg-right-track");
          trackEl.style.removeProperty("--lg-rs-w");
          trackEl.style.removeProperty("--lg-rs-k");
        }
        trackEl = null;
      };
      const trackFrame = () => {
        const split = wsEl.querySelector(".workspace-split.mod-right-split");
        if (!trackEl || !trackEl.isConnected || !split) {
          stopTrack();
          return;
        }
        const w = Math.round(split.getBoundingClientRect().width * 10) / 10;
        trackSame = w === trackLast ? trackSame + 1 : 0;
        if (w !== trackLast) trackEl.setCssProps({ "--lg-rs-w": `${w}px`, "--lg-rs-k": `${w}` });
        trackLast = w;
        const t = window.performance.now() - trackStart;
        if (t > PANEL_ANIM_MS && trackSame >= 3 || t > 1500) {
          stopTrack();
          return;
        }
        trackRaf = window.requestAnimationFrame(trackFrame);
      };
      const startTrack = () => {
        stopTrack();
        let best = null;
        let right = -Infinity;
        for (const t of els(wsEl.querySelectorAll(".mod-root .workspace-tabs.mod-top"))) {
          const r = t.getBoundingClientRect().right;
          if (r > right) {
            right = r;
            best = t;
          }
        }
        if (!best) return;
        trackEl = best;
        trackStart = window.performance.now();
        trackLast = -1;
        trackSame = 0;
        best.addClass("lg-right-track");
        trackFrame();
      };
      const obs = new MutationObserver(() => {
        syncRight();
        const rightNow = wsEl.hasClass("is-right-sidedock-open");
        if (rightNow !== rightWas || wsEl.hasClass("is-left-sidedock-open") !== open) {
          this.panelBusyUntil = window.performance.now() + PANEL_ANIM_MS;
          document.body.addClass("lg-panel-anim");
          window.clearTimeout(animTimer);
          animTimer = window.setTimeout(() => document.body.removeClass("lg-panel-anim"), PANEL_ANIM_MS);
        }
        if (rightWas !== rightNow) startTrack();
        rightWas = rightNow;
        const now = wsEl.hasClass("is-left-sidedock-open");
        if (now === open) return;
        open = now;
        const ribs = els(wsEl.querySelectorAll(".workspace-ribbon:is(.mod-left, .mod-primary)"));
        if (ribs.some((r) => r.hasClass("lg-rib-anim"))) {
          ribs.forEach((r) => r.removeClass("lg-rib-anim"));
          void wsEl.offsetWidth;
        }
        ribs.forEach((r) => r.addClass("lg-rib-anim"));
        window.clearTimeout(timer);
        timer = window.setTimeout(() => ribs.forEach((r) => r.removeClass("lg-rib-anim")), 520);
      });
      this.register(() => {
        window.clearTimeout(this.panelBusyTimer);
        window.clearTimeout(animTimer);
        document.body.removeClass("lg-panel-anim");
        stopTrack();
      });
      obs.observe(wsEl, { attributes: true, attributeFilter: ["class"] });
      this.register(() => {
        obs.disconnect();
        wsEl.querySelectorAll(".lg-rib-anim").forEach((r) => r.removeClass("lg-rib-anim"));
        document.body.removeClass("lg-right-open");
      });
      const rootEl = () => this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl;
      const syncFocus = () => {
        const r = rootEl();
        const a = document.activeElement;
        document.body.toggleClass("lg-editing", !!(r && a && r.contains(a)));
      };
      this.registerDomEvent(document, "focusin", syncFocus);
      this.registerDomEvent(document, "focusout", () => window.setTimeout(syncFocus, 0));
      this.register(() => document.body.removeClass("lg-editing"));
    }
    void this.setupFolderColors(raw);
    this.phoneRowMenus();
    const refresh = () => this.requestRefresh();
    if (!import_obsidian5.Platform.isPhone) {
      this.app.workspace.onLayoutReady(() => this.webMiniSync());
      this.registerEvent(this.app.workspace.on("layout-change", () => this.webMiniSync()));
      this.register(() => {
        window.clearInterval(this.webMiniTimer);
        this.webMiniTimer = 0;
        window.clearInterval(this.webTintPoll);
        this.webTintPoll = 0;
      });
    }
    this.app.workspace.onLayoutReady(refresh);
    this.registerEvent(this.app.workspace.on("layout-change", refresh));
    this.registerEvent(this.app.workspace.on("layout-change", () => {
      for (const doc of this.docs) this.snapTabBars(doc);
    }));
    this.registerEvent(this.app.workspace.on("active-leaf-change", refresh));
    if (import_obsidian5.Platform.isDesktop) this.registerEvent(this.app.workspace.on("resize", () => this.scFoldSync()));
    this.app.workspace.onLayoutReady(() => this.learnViewIcons());
    if (import_obsidian5.Platform.isDesktop) this.app.workspace.onLayoutReady(() => window.setTimeout(() => this.checkHostDom(), 2e3));
    this.registerEvent(this.app.workspace.on("layout-change", () => this.learnViewIcons()));
    this.registerEvent(this.app.workspace.on("file-open", refresh));
    this.registerEvent(this.app.workspace.on("css-change", refresh));
    this.registerEvent(this.app.workspace.on("css-change", () => {
      for (const doc of this.docs) this.applyFolderColor(doc);
      for (const doc of this.docs) this.applyTintHi(doc);
    }));
    const unMini = (leaf) => {
      const tabs = leaf && leaf.parent && leaf.parent.containerEl;
      if (!tabs || !tabs.classList) return;
      tabs.lgMiniHold = performance.now() + MINI_HOLD;
      this.setMini(tabs, false);
    };
    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => {
      const tabs = leaf && leaf.parent && leaf.parent.containerEl;
      if (tabs && tabs.lgMiniLeaf !== leaf) {
        tabs.lgMiniLeaf = leaf;
        unMini(leaf);
      }
    }));
    this.registerEvent(this.app.workspace.on("file-open", () => unMini(this.app.workspace.getMostRecentLeaf())));
    this.register(() => document.querySelectorAll(".workspace-tabs.lg-mini").forEach((t) => t.classList.remove("lg-mini")));
    this.registerEvent(this.app.vault.on("modify", (f) => {
      if (f.path.endsWith(".base")) this.app.workspace.getLeavesOfType("bases").forEach((l) => l.view instanceof import_obsidian5.ItemView && this.basesGroupMark(l.view));
    }));
    this.registerEvent(this.app.workspace.on("window-open", (win) => win && win.doc && this.attachDoc(win.doc)));
    const findSettings = () => {
      const st = this.app.setting;
      const cands = [
        st && st.popout && st.popout.win && st.popout.win.document,
        st && st.containerEl && st.containerEl.isConnected && st.containerEl.ownerDocument
      ];
      for (const d of cands) if (d && d.body) this.attachDoc(d);
      for (const d of this.docs) this.modalRefract(d);
      for (const d of this.docs) if (d !== document && (!d.defaultView || d.defaultView.closed)) this.docs.delete(d);
    };
    findSettings();
    if (!import_obsidian5.Platform.isMobile) this.registerDomEvent(window, "blur", () => {
      for (const t of [60, 300, 1e3]) window.setTimeout(() => !this.unloaded && findSettings(), t);
    });
    if (import_obsidian5.Platform.isMobile) {
      const findSheets = () => {
        if (this.unloaded) return;
        const ws = this.app.workspace;
        for (const d of [ws.leftSplit?.containerEl.ownerDocument, ws.rightSplit?.containerEl.ownerDocument, activeDocument]) if (d && d.body) this.attachDoc(d);
        findSettings();
      };
      const soon = () => {
        for (const t of [0, 100, 500, 1500]) window.setTimeout(findSheets, t);
      };
      window.addEventListener("native-window-opened", soon);
      this.register(() => window.removeEventListener("native-window-opened", soon));
      this.app.workspace.onLayoutReady(soon);
    }
  },
  // body 에 플러그인 상태(클래스·뿌연 정도)를 반영
  // 화면 한 픽셀의 CSS 길이(--lg-dpx). 배율이 125% 면 0.8px. 테마가 가는 선 두께를 이 배수로 맞춰, 선이 놓인 높이에 따라
  // 1픽셀·2픽셀로 번갈아 그려지지 않게 한다 (사용자 지적: 제목 가로줄마다 두께가 달라 보였다)
  applyDevicePx(doc) {
    const win = doc.defaultView;
    if (!doc.body || !win) return;
    const v = `${+(1 / (win.devicePixelRatio || 1)).toFixed(4)}px`;
    if (doc.body.style.getPropertyValue("--lg-dpx") !== v) doc.body.style.setProperty("--lg-dpx", v);
    this.snapTabBars(doc);
  },
  // 좌우 패널 탭 줄 알약을 화면 픽셀 경계에 맞춘다(--lg-snap-y 만큼 세로로 옮김). 소수 픽셀에 있으면 누름 효과(scale 애니메이션)
  // 동안 따로 그려지는 층이 픽셀에 맞춰지며 글자가 내려갔다 올라왔다 (capturePage 측정: 0.47 → 0.1 화면 픽셀, 사용자 녹화)
  snapTabBars(doc) {
    const win = doc.defaultView;
    if (!win || import_obsidian5.Platform.isMobile) return;
    const dpr = win.devicePixelRatio || 1;
    const writes = [];
    doc.querySelectorAll(".workspace-split.mod-sidedock .workspace-tab-header-container-inner").forEach((el) => {
      if (!el.offsetHeight || el.getAnimations().length) return;
      const cur = parseFloat(el.style.getPropertyValue("--lg-snap-y")) || 0;
      const top = Math.round((el.getBoundingClientRect().top - cur) * 64) / 64 * dpr;
      const off = +((Math.round(top) - top) / dpr).toFixed(4);
      if (Math.abs(off - cur) > 1e-3) writes.push([el, off]);
    });
    for (const [el, off] of writes) el.setCssProps({ "--lg-snap-y": `${off}px` });
  },
  // 좌우 패널 아크릴 (Windows 11 22H2 이상, 사용자 요청): 창 바탕을 투명하게 하고 시스템 아크릴 재질을 깐다(Electron 공개 API).
  // 테마는 body.lg-acrylic 에서 body 바탕을 비우고 좌우 패널 바탕만 반투명하게 둔다(편집창은 불투명 그대로).
  // 끌 때(allow 가 false 이거나 설정 꺼짐) 원래 창 바탕색으로 되돌린다. 재질을 못 거는 환경이면 클래스도 붙이지 않는다.
  // 맥은 따로 켜는 설정 없이 Obsidian 의 반투명 창(body.is-translucent)을 따른다 (사용자 결정). Obsidian 이 창을 투명하게 하고
  // 사이드바 재질(setVibrancy("sidebar"))을 깐다. 맥은 패널 바탕을 칠하지 않고(테마 0%) 패널 색을 그 재질에 맡긴다: 반투명 바탕은
  // 유리(뒤 필터)를 다시 그리는 프레임에 macOS 가 지우지 않고 덧칠해 패널이 불투명하게 깜빡였다(측정). 그래서 구멍도 쓰지 않는다
  applyAcrylic(allow) {
    const mac = import_obsidian5.Platform.isMacOS && import_obsidian5.Platform.isDesktopApp;
    if (mac) this.watchTranslucent(allow);
    const want = allow && import_obsidian5.Platform.isDesktopApp && (mac ? document.body.classList.contains("is-translucent") : !!this.settings.sideAcrylic && import_obsidian5.Platform.isWin);
    if (want === (this.acrylicPrev != null)) return;
    const remote = window.require ? window.require("electron").remote : void 0;
    const w = remote && remote.getCurrentWindow ? remote.getCurrentWindow() : null;
    if (!w) return;
    if (mac) {
      if (typeof w.setVibrancy !== "function") return;
      if (want) w.setVibrancy("sidebar");
      this.acrylicPrev = want ? "vibrancy" : null;
    } else {
      if (typeof w.setBackgroundMaterial !== "function") return;
      if (want) {
        this.acrylicPrev = w.getBackgroundColor();
        w.setBackgroundColor("#00000000");
        w.setBackgroundMaterial("acrylic");
      } else {
        w.setBackgroundMaterial("none");
        w.setBackgroundColor(this.acrylicPrev || "#000000");
        this.acrylicPrev = null;
      }
    }
    document.body.classList.toggle("lg-acrylic", want);
    this.markTabList(this.app.workspace.leftSplit, "left");
    this.markTabList(this.app.workspace.rightSplit, "right");
    this.acrylicTheme(want);
    this.acrylicHoles(want && !mac);
    if (mac && want) this.vibNudge();
  },
  // 맥: 재질을 바꾸거나 창 라이트·다크가 바뀐 뒤 패널이 예전 화면으로 남았다(측정: 그동안 Chromium 화면은 투명). 화면을 한 번 새로
  // 그리면 풀렸다(측정). 조금 뒤 두 프레임 동안 앱 화면 층을 바꿔 다시 그리게 한다(테마 body.lg-vib-nudge)
  // 패널 탭이 심플(렌즈 없이 선택한 탭을 강조색으로) 방식인지. 좌우 패널 투명이 켜져 있으면 렌즈를 쓰지 않는다 (사용자 결정):
  // 렌즈가 떠 오는 화면에 패널 바탕이 없어 원래 탭 줄 테두리와 렌즈 안 테두리가 두 줄로 보였고, 맥은 렌즈가 매 프레임 다시 그려져
  // 반투명 덧칠 깜빡임이 늘었다(측정: 목록이 렌즈보다 4~10배 적다). 목록 방식 패널은 그대로 목록이다
  // 패널은 왼쪽·오른쪽 따로 정한다(tabAnimOf). 요소를 주면 그 요소가 든 패널, 패널 밖이면 어느 한쪽이라도 심플인지
  tabPlain(el) {
    const side = el ? this.tabSideOf(el) : null;
    return side ? this.tabPlainOf(side) : this.tabPlainOf("left") || this.tabPlainOf("right");
  },
  tabPlainOf(side) {
    const a = this.tabAnimOf(side);
    return a === "none" || a === "lens" && document.body.classList.contains("lg-acrylic");
  },
  // 요소가 든 패널 (데스크톱 좌우 패널, 모바일 서랍)
  tabSideOf(el) {
    if (el.closest(".mod-left-split, .workspace-drawer.mod-left")) return "left";
    if (el.closest(".mod-right-split, .workspace-drawer.mod-right")) return "right";
    return null;
  },
  // 패널의 탭 전환 효과 (사용자 요청: 왼쪽·오른쪽 패널을 따로 고른다). 이 기기에 없는 효과는 렌즈다: 목록과 위젯은 휴대폰에 없다
  tabAnimOf(side) {
    const v = side === "left" ? this.settings.tabAnimLeft : this.settings.tabAnimRight;
    if (v === "list" && import_obsidian5.Platform.isPhone || v === "widget" && import_obsidian5.Platform.isPhone) return "lens";
    if (v === "widget" && this.sideSeeThrough()) return "none";
    return v === "none" || v === "list" || v === "widget" ? v : "lens";
  },
  // 설정 "좌우 패널 투명"이 켜져 있는가 (윈도우 데스크톱만 있는 설정)
  sideSeeThrough() {
    return !!this.settings.sideAcrylic && import_obsidian5.Platform.isWin && !import_obsidian5.Platform.isMobile;
  },
  vibNudge() {
    window.setTimeout(() => {
      if (this.unloaded) return;
      document.body.classList.add("lg-vib-nudge");
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => document.body.classList.remove("lg-vib-nudge")));
    }, 300);
  },
  // 맥: Obsidian 반투명 창을 켜고 끄면(body.is-translucent, 재시작 없이 바뀐다) 따라간다
  watchTranslucent(on) {
    if (!on) {
      if (this.translucentObs) this.translucentObs.disconnect();
      this.translucentObs = null;
      return;
    }
    if (this.translucentObs) return;
    let was = document.body.classList.contains("is-translucent");
    this.translucentObs = new MutationObserver(() => {
      const now = document.body.classList.contains("is-translucent");
      if (now === was) return;
      was = now;
      if (this.unloaded) return;
      this.applyAcrylic(true);
    });
    this.translucentObs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  },
  // 아크릴 색 맞추기 (사용자 요청): Windows 는 창의 라이트·다크에 따라 아크릴 위에 밝은 막·어두운 막을 덮는다.
  // 창은 Windows 설정을 따라 Obsidian 이 라이트여도 다크 아크릴이 깔려, 패널 바탕을 옅게 한 알약 자리만 시커멓게 보였다.
  // 켜 있는 동안 창 테마(nativeTheme.themeSource, Electron 공개 API)를 Obsidian 의 지금 라이트·다크에 맞추고, 바뀌면(body.theme-dark) 따라간다.
  // 끄면 원래 값으로 되돌린다. Obsidian 테마와 같은 쪽으로만 맞추므로 '시스템 따라가기'여도 서로 뒤집지 않는다
  acrylicTheme(on) {
    if (this.acrylicThemeOff) {
      this.acrylicThemeOff();
      this.acrylicThemeOff = null;
    }
    if (!on) return;
    const remote = window.require ? window.require("electron").remote : void 0;
    const nt = remote && remote.nativeTheme;
    if (!nt) return;
    const prev = nt.themeSource;
    const sync = () => {
      const v = document.body.classList.contains("theme-dark") ? "dark" : "light";
      if (nt.themeSource === v) return;
      nt.themeSource = v;
      if (import_obsidian5.Platform.isMacOS) this.vibNudge();
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    this.acrylicThemeOff = () => {
      mo.disconnect();
      nt.themeSource = prev;
    };
  },
  // Obsidian 의 닫힌 폴더 기호를 마스크용 그림 주소로 (한 번만 만든다)
  folderLineUrl() {
    if (this.folderLine) return this.folderLine;
    const svg = (0, import_obsidian5.getIcon)("folder-closed");
    if (!svg) return "";
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("stroke", "#000");
    svg.removeAttribute("class");
    this.folderLine = `url("data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}")`;
    return this.folderLine;
  },
  // 알약 유리의 밝기 곡선 층 (사용자 요청: 라이트에서 뒤의 검은색이 바탕색 쪽으로 더 많이 옮겨 가게).
  // 채움(바탕색을 고르게 덮음)만으로는 어두운 것과 밝은 것이 같은 비율로 옅어진다. 그 앞에 밝기 곡선(SVG feComponentTransfer 표)을 걸어
  // 라이트는 어두울수록 더 많이 끌어올리고, 다크는 밝을수록 더 많이 끌어내린다 (감마 곡선은 순수한 검정을 그대로 둬서 바꿨다). 테마는 --lg-lift-l·-d 를
  // 알약 흐림 사슬(--lg-haze)에 넣는다. 플러그인이 필터를 넣은 문서에만 변수를 붙인다(없으면 비워 둬 필터 사슬이 깨지지 않게).
  // 모바일은 알약 필터를 꺼 두는 것과 같은 까닭(매 프레임 뒤를 떠 옴)으로 뺀다. 애플 기기는 url() 필터를 못 써 원래 안 걸린다
  // 틴트 때 위아래 하이라이트 진하기 (테마 --lg-tint-hi-a, 사용자 요청: 편집창 폴더 색 탭 줄과 같은 방식). 하이라이트는 흰색 그대로,
  // 틴트를 섞은 편집창 위 알약 채움 색의 눈 기준 밝기(OKLab 명도) − 채도(HSV)로 밝을수록 50%, 채도가 높거나 어두울수록 20% 쪽.
  // 채움 색은 다크·라이트 모드에 따라 달라 모드가 바뀌면(css-change) 다시 정한다
  applyTintHi(doc) {
    const b = doc.body;
    if (!b) return;
    const s = this.settings;
    if (s.tint === "none") {
      b.style.removeProperty("--lg-tint-hi-a");
      return;
    }
    const color = s.tint === "accent" ? "var(--interactive-accent)" : s.tint === "obsidian" ? OBSIDIAN_PURPLE : s.tintColor;
    const rgb = resolveRgb(doc, `color-mix(in srgb, ${color} ${s.tintLevel * 6}%, var(--lg-glass-bg))`);
    const lum = rgb ? colorLightness(`rgb(${rgb.join(" ")})`, doc) : null;
    if (!rgb || lum == null) {
      b.style.removeProperty("--lg-tint-hi-a");
      return;
    }
    const mx = Math.max(...rgb) / 255;
    const sat = mx > 0 ? (mx - Math.min(...rgb) / 255) / mx : 0;
    const k = Math.min(1, Math.max(0, lum - sat));
    b.style.setProperty("--lg-tint-hi-a", (0.2 + 0.3 * k).toFixed(3));
  },
  applyLift(doc) {
    const b = doc.body;
    if (!b) return;
    if (import_obsidian5.Platform.isMobile) {
      b.style.removeProperty("--lg-lift-l");
      b.style.removeProperty("--lg-lift-d");
      return;
    }
    const NS = "http://www.w3.org/2000/svg";
    if (!doc.getElementById("lg-lift-defs")) {
      const host = doc.createElementNS(NS, "svg");
      host.id = "lg-lift-defs";
      host.setAttribute("class", INJECTED);
      host.setAttribute("aria-hidden", "true");
      host.setAttribute("color-interpolation-filters", "sRGB");
      host.setCssProps({ position: "absolute", width: "0", height: "0" });
      const defs = doc.createElementNS(NS, "defs");
      const curve = (light) => Array.from({ length: 33 }, (_, i) => {
        const v = i / 32;
        if (light) {
          const k2 = LIFT_KEEP_LIGHT;
          if (v >= k2) return v.toFixed(4);
          const u2 = v / k2;
          return (k2 - (k2 - LIFT_BLACK) * (1 - u2) * (1 - u2)).toFixed(4);
        }
        const k = LIFT_KEEP_DARK;
        if (v <= k) return v.toFixed(4);
        const u = (v - k) / (1 - k);
        return (k + (LIFT_WHITE - k) * (1 - (1 - u) * (1 - u))).toFixed(4);
      }).join(" ");
      for (const [id, vals] of [["lg-lift-l", curve(true)], ["lg-lift-d", curve(false)]]) {
        const f = doc.createElementNS(NS, "filter");
        f.id = id;
        const t = doc.createElementNS(NS, "feComponentTransfer");
        for (const ch of ["R", "G", "B"]) {
          const fn = doc.createElementNS(NS, `feFunc${ch}`);
          fn.setAttribute("type", "table");
          fn.setAttribute("tableValues", vals);
          t.appendChild(fn);
        }
        f.appendChild(t);
        defs.appendChild(f);
      }
      host.appendChild(defs);
      b.appendChild(host);
      this.register(() => host.remove());
    }
    b.setCssProps({ "--lg-lift-l": "url(#lg-lift-l)", "--lg-lift-d": "url(#lg-lift-d)" });
  },
  // 플러그인이 기대는 Obsidian 화면 요소(HOST_DOM)가 없으면 콘솔에 남긴다. 업데이트로 이름이 바뀌면 기능이 소리 없이 빠지기 때문이다 (검토 지적)
  checkHostDom() {
    if (this.unloaded) return;
    const missing = HOST_DOM.filter((sel) => !document.querySelector(sel));
    if (missing.length) console.warn("[glass-shelf] Obsidian \uD654\uBA74 \uC694\uC18C\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uC77C\uBD80 \uAE30\uB2A5\uC774 \uB3D9\uC791\uD558\uC9C0 \uC54A\uC744 \uC218 \uC788\uC2B5\uB2C8\uB2E4:", missing.join(" | "));
  },
  applyBodyState(doc) {
    const b = doc.body;
    if (!b) return;
    b.classList.add("lg-ui");
    b.classList.toggle("lg-tg-accent", this.settings.toggleColor === "accent");
    const g = this.settings.glassLevel;
    const f = g <= 0 ? 0 : g <= 5 ? 0.45 + (g - 1) * 0.2625 / 4 : 0.5375 + (g - 5) * 0.0125;
    b.style.setProperty("--lg-fade", String(+f.toFixed(4)));
    b.setCssProps({ "--lg-frost": "0" });
    if (g > 5) b.style.setProperty("--lg-pill-blur", `blur(${g - 2}px)`);
    else b.style.removeProperty("--lg-pill-blur");
    if (g > 5) b.style.setProperty("--lg-menu-blur", `${g - 2}px`);
    else b.style.removeProperty("--lg-menu-blur");
    b.classList.toggle("lg-show-path", !!this.settings.showPath);
    b.classList.toggle("lg-web-under", !!this.settings.webTint && !import_obsidian5.Platform.isPhone);
    b.classList.toggle("lg-mini-bar", !!this.settings.miniBar);
    b.classList.toggle("lg-pop-opaque", !!this.settings.popupOpaque);
    b.classList.toggle("lg-rm", this.reduceMotion());
    b.classList.toggle("lg-wc-compact", !!this.settings.compactWindowControls);
    this.applyDevicePx(doc);
    this.applyLift(doc);
    const s = this.settings;
    const color = s.tint === "accent" ? "var(--interactive-accent)" : s.tint === "obsidian" ? OBSIDIAN_PURPLE : s.tintColor;
    b.classList.toggle("lg-tinted", s.tint !== "none");
    this.applyTintHi(doc);
    b.style.setProperty("--lg-tint-color", color);
    b.style.setProperty("--lg-tint-p", `${s.tintLevel * 4}%`);
    b.classList.toggle("lg-tint-ink-light", s.tint !== "none" && !!s.tintWhiteInk);
    b.style.removeProperty("--lg-active-tab-color");
    b.classList.remove("lg-tab-plain");
    b.classList.toggle("lg-tab-wide", !!s.tabWide);
    b.classList.toggle("lg-tab-names", s.tabLabel !== "icon");
    b.classList.toggle("lg-tab-noicon", s.tabLabel === "name");
    b.classList.toggle("lg-ficon-none", s.fileIcons === "none");
    b.classList.toggle("lg-ficon-line", s.fileIcons === "line");
    const line = s.fileIcons === "line" ? this.folderLineUrl() : "";
    if (line) b.style.setProperty("--lg-folder-line", line);
    else b.style.removeProperty("--lg-folder-line");
    b.classList.toggle("lg-no-guides", s.fileGuides === false);
    b.classList.toggle("lg-hrule", !!s.headingRule);
    b.classList.toggle("lg-nav-compact", !!s.navCompact);
    b.style.removeProperty("--lg-tab-on-ink");
    b.classList.toggle("lg-task-ring", s.taskStyle === "ring");
    if (s.taskColor === "yellow") b.style.removeProperty("--lg-task-color");
    else b.style.setProperty("--lg-task-color", s.taskColor === "accent" ? "var(--interactive-accent)" : s.taskColorCustom);
    this.applyFolderColor(doc);
  },
  // 테마가 꺼지거나 플러그인을 끌 때의 정리 (자식 Component 의 onunload. 등록해 둔 정리가 끝난 뒤에 돈다, 예전 플러그인 onunload 와 같은 순서)
  teardown() {
    this.applyAcrylic(false);
    this.unloaded = true;
    if (this.saveTimer) {
      window.clearTimeout(this.saveTimer);
      this.saveTimer = 0;
      void this.saveData(this.settings);
    }
    if (this.frame) window.cancelAnimationFrame(this.frame);
    if (this.fcFrame) window.cancelAnimationFrame(this.fcFrame);
    this.frame = this.fcFrame = 0;
    if (this.pendingRelease) this.pendingRelease.forEach((f) => f());
    this.observers.forEach((o) => o.disconnect());
    this.refractor.destroy();
    for (const doc of this.docs) {
      if (!doc.body) continue;
      doc.querySelectorAll(".workspace-tab-header-container-inner").forEach((el) => el.style.removeProperty("--lg-snap-y"));
      doc.querySelectorAll(".lg-kb-group").forEach((g) => {
        while (g.firstChild) g.parentElement.insertBefore(g.firstChild, g);
      });
      doc.querySelectorAll(".lg-kb-searching").forEach((el) => el.classList.remove("lg-kb-searching"));
      doc.querySelectorAll(".lg-kb-search-btn").forEach((el) => el.classList.remove("lg-kb-search-btn"));
      doc.querySelectorAll(".lg-dashed").forEach((el) => el.classList.remove("lg-dashed"));
      if (doc.body) doc.body.classList.remove("lg-menu-open");
      doc.querySelectorAll(".nav-file-title[data-lg-type], .nav-file-title.lg-glyph").forEach((el) => {
        delete el.dataset.lgType;
        el.classList.remove("lg-glyph");
        el.style.removeProperty("--lg-glyph");
      });
      if (doc.body) for (const p of [...doc.body.style].filter((n) => n.startsWith("--lg-glyph-v-"))) doc.body.style.removeProperty(p);
      doc.querySelectorAll(".bases-toolbar .lg-on").forEach((el) => el.classList.remove("lg-on"));
      doc.querySelectorAll(".lg-tab-tools").forEach((g) => {
        while (g.firstChild) g.parentElement.insertBefore(g.firstChild, g);
      });
    }
    if (this.webCard) this.closeWebCard(true);
    this.webUninject();
    for (const doc of this.docs) if (doc.body) doc.querySelectorAll(".workspace-tabs").forEach((t) => this.navSearchOut(t));
    for (const doc of this.docs) if (doc.body) doc.querySelectorAll(".lg-path-text").forEach((el) => this.returnTitle(el));
    for (const doc of this.docs) {
      if (!doc.body) continue;
      doc.querySelectorAll(".workspace-tabs").forEach((t) => {
        if (t.lgWebTab) this.webTab(t, null, false);
      });
      doc.querySelectorAll(".lg-web-head").forEach((h) => h.classList.add("view-header-always-show"));
    }
    for (const doc of this.docs) {
      if (!doc.body) continue;
      doc.querySelectorAll("." + INJECTED).forEach((el) => el.remove());
      doc.querySelectorAll('[class*="lg-"]').forEach((el) => {
        const cls = strs(el.classList).filter((c) => c.startsWith("lg-"));
        if (cls.length) el.classList.remove(...cls);
      });
      doc.querySelectorAll('[style*="--lg-"]').forEach((el) => {
        const props = [];
        for (let i = 0; i < el.style.length; i++) if (el.style[i].startsWith("--lg-")) props.push(el.style[i]);
        props.forEach((p) => el.style.removeProperty(p));
      });
      const win = doc.defaultView || window;
      const scrub = (target) => {
        const o = target;
        for (const k of Object.keys(o)) {
          if (!/^lg[A-Z]/.test(k)) continue;
          const v = o[k];
          try {
            if (v && typeof v === "object" && typeof v.cancel === "function") v.cancel();
            else if (v && typeof v === "object" && typeof v.disconnect === "function") v.disconnect();
            else if (typeof v === "number" && /Timer/.test(k)) win.clearTimeout(v);
            else if (typeof v === "number" && /Loop|Frame|Raf/.test(k)) win.cancelAnimationFrame(v);
          } catch {
          }
          delete o[k];
        }
      };
      scrub(doc);
      doc.querySelectorAll("*").forEach(scrub);
    }
    this.app.workspace.iterateAllLeaves((leaf) => leaf.view && (() => {
      const v = leaf.view;
      for (const k of Object.keys(v)) if (/^lg[A-Z]/.test(k)) delete v[k];
    })());
  },
  applySettings() {
    for (const doc of this.docs) this.applyBodyState(doc);
    this.applyAcrylic(true);
    this.refractor.setEnabled(this.refractOn());
    this.requestRefresh();
  },
  // 설정은 바로 반영하고, 파일 저장은 0.4초 모아서 한 번 한다 (검토 지적: 색 고르기·글자 칸은 입력할 때마다 data.json 을 썼다). 끌 때 남은 저장은 바로 한다
  async saveSettings() {
    const applied = this.applySoon();
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.saveTimer = 0;
      void this.saveData(this.settings);
    }, 400);
    await applied;
  },
  // 색 고르기·슬라이더를 끄는 동안 값이 한 프레임에 여러 번 바뀌어도 화면에는 한 번만 적용한다 (측정: 한 번에 화면 전체 스타일 계산 약 30ms).
  // 창이 가려져 프레임이 오지 않을 때(설정이 별도 창)는 100ms 뒤에
  applySoon() {
    if (this.applyWait == null) {
      this.applyWait = new Promise((done) => {
        const run = () => {
          if (this.applyWait == null) return;
          window.cancelAnimationFrame(raf);
          window.clearTimeout(late);
          this.applyWait = null;
          if (!this.unloaded) this.applySettings();
          done();
        };
        const raf = window.requestAnimationFrame(run);
        const late = window.setTimeout(run, 100);
      });
    }
    return this.applyWait;
  },
  // 이벤트가 몰려 와도 한 프레임에 한 번만 갱신
  requestRefresh() {
    if (this.unloaded) return;
    const wait = (this.panelBusyUntil || 0) - window.performance.now();
    if (wait > 0) {
      if (!this.panelBusyTimer)
        this.panelBusyTimer = window.setTimeout(() => {
          this.panelBusyTimer = 0;
          this.requestRefresh();
        }, wait);
      return;
    }
    if (this.frame) return;
    this.frame = window.requestAnimationFrame(() => {
      this.frame = null;
      this.refresh();
    });
  },
  refresh() {
    if (this.unloaded) return;
    const ws = this.app.workspace;
    if (this.shared && this.shared.folderColorsByName && this.hasNewExplorer()) this.requestFolderColors();
    if (!import_obsidian5.Platform.isMobile) {
      this.setupSidebar(ws.leftSplit, "left");
      this.setupSidebar(ws.rightSplit, "right");
      this.vaultClearAll();
      this.widgetToolbar();
    } else {
      this.markTabList(ws.leftSplit, "left");
      this.markTabList(ws.rightSplit, "right");
      this.watchDrawerTabs(ws.leftSplit);
      this.watchDrawerTabs(ws.rightSplit);
      this.setupDrawerMore(ws.leftSplit);
      this.setupDrawerMore(ws.rightSplit);
      this.drawerSplitWire(ws.leftSplit, "left");
      this.drawerSplitWire(ws.rightSplit, "right");
      this.drawerWidget(ws.leftSplit, "left");
      this.drawerWidget(ws.rightSplit, "right");
      this.drawerWidgetBar();
    }
    this.markBareHeads(ws.leftSplit);
    this.markBareHeads(ws.rightSplit);
    if (!import_obsidian5.Platform.isMobile) {
      const tgl = ws.containerEl.querySelector(".sidebar-toggle-button.mod-left > .clickable-icon");
      if (tgl && !tgl.classList.contains("lg-rib-tgl")) tgl.classList.add("lg-rib-tgl");
    }
    if (!import_obsidian5.Platform.isPhone) {
      ws.rootSplit.containerEl.querySelectorAll(".workspace-tabs").forEach((tabsEl) => this.setupRootTabs(tabsEl));
      for (const doc of this.docs) {
        if (doc === document || !doc.body) continue;
        doc.querySelectorAll(".workspace-split.mod-root .workspace-tabs").forEach((tabsEl) => this.setupRootTabs(tabsEl));
      }
    }
    if (!import_obsidian5.Platform.isPhone) ws.getLeavesOfType("kanban").forEach((l) => l.view instanceof import_obsidian5.ItemView && this.setupKanban(l.view));
    if (!import_obsidian5.Platform.isPhone) ws.getLeavesOfType("bases").forEach((l) => l.view instanceof import_obsidian5.ItemView && this.setupBases(l.view));
    this.refractor.prune();
    if (this.refractOn()) {
      for (const [sel, strength] of import_obsidian5.Platform.isMobile ? REFRACT_TARGETS.concat(REFRACT_TARGETS_MOBILE) : REFRACT_TARGETS) {
        document.querySelectorAll(sel).forEach((el) => {
          if (el.matches(".titlebar-button-container.mod-right")) return;
          this.refractor.attach(el, strength, false);
        });
      }
      this.wcRefract(document, document.body.classList.contains("lg-wc-hover"));
    }
    this.markStructure();
  },
  // 테마가 구조로 판정하던 것(:has, 스토어 린트 권고)을 플러그인이 표시로 알린다. 요소가 바뀌면 그 자리에서(그리기 전) 다시 판정한다.
  // - .lg-solo: 버튼 묶음에 버튼이 하나만 남음(앞으로가 숨은 뒤로·앞으로, 실행 버튼 하나, 칸반 버튼·탭 줄 오른쪽 묶음 하나) → 원 모양
  // - .lg-tab-single: 편집창 탭 줄에 (닫히는 복제본을 빼고) 탭이 하나뿐 → 트랙 없이 선택 알약만
  // - .lg-split-multi: 편집창이 나뉨(창 둘 이상 또는 다시 나뉜 묶음) → 분할 구분선 모서리를 그린다
  markStructure() {
    for (const doc of this.docs) {
      if (!doc.body) continue;
      doc.querySelectorAll(".lg-tab-nav").forEach((el) => this.watchMark(el, "lg-solo", () => !!el.querySelector(":scope > .lg-tab-forward.lg-nav-hide"), true));
      doc.querySelectorAll(".lg-nav-run").forEach((el) => this.watchMark(el, "lg-solo", () => el.childElementCount === 1 && el.firstElementChild.classList.contains("clickable-icon")));
      doc.querySelectorAll(".view-actions > .lg-kb-group, .workspace-tab-header-container > .lg-tab-tools").forEach((el) => this.watchMark(el, "lg-solo", () => el.childElementCount === 1));
      doc.querySelectorAll(".mod-root .workspace-tab-header-container-inner").forEach(
        (el) => this.watchMark(el, "lg-tab-single", () => el.querySelectorAll(":scope > .workspace-tab-header:not(.lg-tab-leaving)").length < 2, true)
      );
      doc.querySelectorAll(".workspace-split.mod-root").forEach(
        (el) => this.watchMark(el, "lg-split-multi", () => el.querySelectorAll(":scope > .workspace-tabs").length > 1 || !!el.querySelector(":scope > .workspace-split"))
      );
    }
  },
  // el 에 cls 를 test() 결과대로 붙이고, 자식이 바뀌면(attrs: 자식들의 클래스가 바뀌어도) 다시 판정한다. 요소마다 감시는 하나
  watchMark(el, cls, test, attrs) {
    if (!this.markWatched) this.markWatched = /* @__PURE__ */ new WeakMap();
    const sync = () => el.classList.toggle(cls, !!test());
    sync();
    if (this.markWatched.has(el)) return;
    const win = el.ownerDocument.defaultView || window;
    const obs = new win.MutationObserver(sync);
    obs.observe(el, attrs ? { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] } : { childList: true });
    this.markWatched.set(el, obs);
    this.observers.push(obs);
  }
};

// src/events.ts
var import_obsidian6 = require("obsidian");
var SB_DWELL_MS = 350;
var SB_DWELL_MOVE = 8;
var eventsMethods = {
  // 별도 창(설정·커뮤니티)의 창 제목을 왼쪽 요소 끝과 창 제어 알약 사이 가운데에 둔다
  placeTitle(doc) {
    try {
      const t = doc.querySelector(".titlebar-text");
      const ctr = doc.querySelector(".titlebar-button-container.mod-right");
      if (!t || !ctr) return;
      let leftEdge = null;
      const search = doc.querySelector(".mod-community-modal .community-modal-search");
      if (search) {
        const last = search.lastElementChild || search;
        leftEdge = last.getBoundingClientRect().right;
      } else {
        const side = doc.querySelector(".modal.mod-settings .vertical-tab-header");
        if (side) leftEdge = side.getBoundingClientRect().right;
      }
      if (leftEdge == null) {
        t.style.removeProperty("--lg-tt-s");
        t.style.removeProperty("--lg-tt-e");
        return;
      }
      const W = doc.documentElement.clientWidth;
      const sPx = `${Math.round(leftEdge + 12)}px`;
      const ePx = `${Math.round(W - ctr.getBoundingClientRect().left + 12)}px`;
      if (t.style.getPropertyValue("--lg-tt-s") !== sPx) t.style.setProperty("--lg-tt-s", sPx);
      if (t.style.getPropertyValue("--lg-tt-e") !== ePx) t.style.setProperty("--lg-tt-e", ePx);
    } catch {
    }
  },
  // 한 창(document)에 호버 자석·스크롤바·토글 애니메이션을 붙인다
  // 끌기 중 자동 스크롤 (패널 목록). 테마는 목록을 떠 있는 탭 줄·보관함 줄 밑까지 늘려 두므로, 목록의 실제 위·아래 끝이
  // 그 줄들에 가려 Obsidian(브라우저)의 끝 근처 자동 스크롤이 걸리지 않았다. 보이는 위·아래 끝에서 DRAG_SCROLL_ZONE 안에 두면
  // 가까울수록 빠르게 스크롤한다
  attachDragScroll(doc, win) {
    let pos = null;
    let frame = 0;
    const visibleEdges = (sc) => {
      const r = sc.getBoundingClientRect();
      let top = r.top;
      let bottom = r.bottom;
      const tabs = sc.closest(".workspace-tabs");
      const head = tabs && tabs.querySelector(":scope > .workspace-tab-header-container");
      if (head && head.getClientRects().length) top = Math.max(top, head.getBoundingClientRect().bottom);
      const split = sc.closest(".mod-left-split");
      const vault = split && split.querySelector(".workspace-sidedock-vault-profile");
      if (vault && vault.getClientRects().length) {
        const vr = vault.getBoundingClientRect();
        if (vr.top < bottom && vr.bottom > top) bottom = Math.min(bottom, vr.top);
      }
      return { top, bottom, left: r.left, right: r.right };
    };
    const scrollerAt = (x, y) => {
      for (const sc of doc.querySelectorAll(":is(.mod-left-split, .mod-right-split) :is(.nav-files-container, .workspace-leaf-content > .view-content, .search-result-container)")) {
        if (!sc.getClientRects().length || sc.scrollHeight <= sc.clientHeight + 1) continue;
        const r = sc.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return sc;
      }
      return null;
    };
    const tick = () => {
      frame = 0;
      if (!pos) return;
      const sc = scrollerAt(pos.x, pos.y);
      if (!sc) return;
      const e = visibleEdges(sc);
      let v = 0;
      if (pos.y < e.top + DRAG_SCROLL_ZONE) v = -DRAG_SCROLL_MAX * Math.min(1, (e.top + DRAG_SCROLL_ZONE - pos.y) / DRAG_SCROLL_ZONE);
      else if (pos.y > e.bottom - DRAG_SCROLL_ZONE) v = DRAG_SCROLL_MAX * Math.min(1, (pos.y - (e.bottom - DRAG_SCROLL_ZONE)) / DRAG_SCROLL_ZONE);
      if (!v) return;
      const before = sc.scrollTop;
      sc.scrollTop += v;
      if (sc.scrollTop !== before) frame = win.requestAnimationFrame(tick);
    };
    this.registerDomEvent(doc, "dragover", (e) => {
      pos = { x: e.clientX, y: e.clientY };
      if (!frame) frame = win.requestAnimationFrame(tick);
    }, { passive: true });
    const end = () => {
      pos = null;
      if (frame) win.cancelAnimationFrame(frame);
      frame = 0;
    };
    this.registerDomEvent(doc, "dragend", end);
    this.registerDomEvent(doc, "drop", end);
    this.registerDomEvent(doc, "dragleave", (e) => {
      if (!e.relatedTarget) end();
    });
  },
  attachDoc(doc) {
    if (this.unloaded) return;
    if (this.docs.has(doc)) return;
    this.docs.add(doc);
    try {
      this.attachDocInner(doc);
    } catch (err) {
      console.error("[glass-shelf] attach-fail", err);
    }
  },
  attachDocInner(doc) {
    const win = doc.defaultView || window;
    if (!import_obsidian6.Platform.isMobile) this.attachDragScroll(doc, win);
    this.applyBodyState(doc);
    this.attachModalWatch(doc, win);
    this.attachExplorerFocus(doc, win);
    this.attachScrollWatch(doc, win);
    this.attachStatusHeight(doc, win);
    this.attachWcHover(doc, win);
    this.attachMagnet(doc, win);
    this.attachPressFx(doc, win);
    this.attachKanbanEvents(doc, win);
    this.attachMenuEvents(doc, win);
    this.attachCanvasEvents(doc, win);
    this.attachTabUnlock(doc, win);
    this.attachHeadSearch(doc, win);
    this.attachGraphEvents(doc, win);
    this.attachToggleSlider(doc, win);
    this.attachPanelTabScroll(doc, win);
    this.attachTaskEvents(doc, win);
    this.attachTitleWatch(doc, win);
  },
  // 설정 창 등 창과 Bases 툴바 메뉴의 드롭다운 줄 표시
  attachModalWatch(doc, win) {
    const watchModal = (m) => {
      if (!m.classList || !(m.classList.contains("modal-container") || m.classList.contains("bases-toolbar-menu"))) return;
      if (!this.ddWatch) this.ddWatch = /* @__PURE__ */ new WeakMap();
      if (this.ddWatch.has(m)) return;
      this.markDropdownRows(m);
      let pend = 0;
      const o = new win.MutationObserver(() => {
        if (pend) return;
        pend = win.requestAnimationFrame(() => {
          pend = 0;
          if (m.isConnected) this.markDropdownRows(m);
        });
      });
      o.observe(m, { childList: true, subtree: true });
      this.observers.push(o);
      this.ddWatch.set(m, o);
    };
    const unwatch = (m) => {
      const o = this.ddWatch && this.ddWatch.get(m);
      if (!o || m.isConnected) return;
      o.disconnect();
      this.ddWatch.delete(m);
      this.observers = this.observers.filter((x) => x !== o);
    };
    els(doc.body.children).forEach(watchModal);
    const bodyObs = new win.MutationObserver((recs) => recs.forEach((r) => {
      r.addedNodes.forEach(watchModal);
      r.removedNodes.forEach(unwatch);
    }));
    bodyObs.observe(doc.body, { childList: true });
    this.observers.push(bodyObs);
  },
  // 마지막으로 누른 곳(파일 탐색기·좌우 패널) 표시
  attachExplorerFocus(doc, win) {
    if (import_obsidian6.Platform.isMobile) doc.body.classList.add("lg-explorer-on");
    this.registerDomEvent(
      doc,
      "pointerdown",
      (e) => {
        const t = e.target;
        if (!isEl(t) || t.closest(".menu, .modal-container, .notice-container, .tooltip")) return;
        doc.body.classList.toggle("lg-explorer-on", import_obsidian6.Platform.isMobile && e.pointerType === "touch" || !!t.closest('.workspace-leaf-content[data-type="file-explorer"]'));
        const sp = t.closest(".workspace-split.mod-sidedock");
        doc.querySelectorAll(".workspace-split.mod-sidedock").forEach((s) => s.classList.toggle("lg-split-on", s === sp));
      },
      true
    );
    this.register(() => {
      doc.body.classList.remove("lg-explorer-on");
      doc.querySelectorAll(".lg-split-on").forEach((s) => s.classList.remove("lg-split-on"));
    });
  },
  // 스크롤: 탭 줄 접기, 메뉴 밖 휠로 메뉴 닫기, 스크롤하는 동안만 스크롤바
  attachScrollWatch(doc, win) {
    if (!import_obsidian6.Platform.isPhone) this.registerDomEvent(doc, "scroll", (e) => this.onMiniScroll(e.target), { capture: true, passive: true });
    if (!import_obsidian6.Platform.isPhone)
      this.registerDomEvent(
        doc,
        "wheel",
        (e) => {
          const t = e.target;
          if (isEl(t) && t.closest(".menu, .suggestion-container")) return;
          if (doc.body.querySelector(":scope > .menu:not(.lg-menu-ghost)"))
            doc.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true, cancelable: true }));
        },
        { capture: true, passive: true }
      );
    this.registerDomEvent(
      doc,
      "scroll",
      (e) => {
        const t = e.target;
        if (!isEl(t)) return;
        t.lgScrollAt = win.performance.now();
        if (t.lgScrollTimer) return;
        t.classList.add("lg-scrolling");
        const check = () => {
          const left = 900 - (win.performance.now() - t.lgScrollAt);
          if (left > 0) {
            t.lgScrollTimer = win.setTimeout(check, left);
          } else {
            t.lgScrollTimer = null;
            t.classList.remove("lg-scrolling");
          }
        };
        t.lgScrollTimer = win.setTimeout(check, 900);
      },
      { capture: true, passive: true }
    );
    if (!import_obsidian6.Platform.isMobile) {
      let el = null;
      let timer = 0;
      let ax = 0;
      let ay = 0;
      const off = () => {
        win.clearTimeout(timer);
        timer = 0;
        if (el) el.classList.remove("lg-sb-hover");
        el = null;
      };
      const gutterOf = (e) => {
        const t = e.target;
        if (!isEl(t) || t.scrollHeight <= t.clientHeight + 1) return null;
        const r = t.getBoundingClientRect();
        return e.clientX > r.left + t.clientLeft + t.clientWidth && e.clientX <= r.right ? t : null;
      };
      this.registerDomEvent(
        doc,
        "pointermove",
        (e) => {
          const t = gutterOf(e);
          if (t !== el) {
            off();
            if (!t) return;
            el = t;
          }
          if (!el || el.classList.contains("lg-sb-hover")) return;
          if (timer && Math.hypot(e.clientX - ax, e.clientY - ay) <= SB_DWELL_MOVE) return;
          ax = e.clientX;
          ay = e.clientY;
          win.clearTimeout(timer);
          const target = el;
          timer = win.setTimeout(() => {
            timer = 0;
            if (el === target) target.classList.add("lg-sb-hover");
          }, SB_DWELL_MS);
        },
        { passive: true }
      );
      this.registerDomEvent(doc, "pointerdown", (e) => {
        const t = gutterOf(e);
        if (t) {
          if (t !== el) off();
          el = t;
          win.clearTimeout(timer);
          timer = 0;
          t.classList.add("lg-sb-hover");
        }
      }, { capture: true, passive: true });
      this.registerDomEvent(doc.documentElement, "mouseleave", off);
      this.register(() => {
        off();
        doc.querySelectorAll(".lg-sb-hover").forEach((x) => x.classList.remove("lg-sb-hover"));
      });
    }
  },
  // 상태 표시줄 높이를 body 에 알린다
  attachStatusHeight(doc, win) {
    if (!import_obsidian6.Platform.isMobile) {
      const sb = doc.querySelector(".status-bar");
      if (sb) {
        const syncStatus = () => {
          const r = sb.getBoundingClientRect();
          const h = r.height > 0 ? Math.max(0, doc.documentElement.clientHeight - r.top) : 0;
          doc.body.style.setProperty("--lg-status-h", `${Math.round(h)}px`);
        };
        const ro = new win.ResizeObserver(syncStatus);
        ro.observe(sb);
        ro.observe(doc.body);
        this.observers.push(ro);
        syncStatus();
      }
    }
  },
  // 창 제어 알약 호버
  attachWcHover(doc, win) {
    let wcTimer = 0;
    const inWc = (t) => t instanceof win.Element && !!t.closest(".titlebar-button-container.mod-right");
    this.registerDomEvent(doc, "pointerover", (e) => {
      if (!inWc(e.target)) return;
      win.clearTimeout(wcTimer);
      if (!doc.body.classList.contains("lg-wc-hover")) this.wcRefract(doc, true);
      doc.body.classList.add("lg-wc-hover");
    }, { passive: true });
    this.registerDomEvent(doc, "pointerout", (e) => {
      if (!inWc(e.target) || inWc(e.relatedTarget)) return;
      win.clearTimeout(wcTimer);
      wcTimer = win.setTimeout(() => {
        doc.body.classList.remove("lg-wc-hover");
        wcTimer = win.setTimeout(() => this.wcRefract(doc, false), 160);
      }, 150);
    }, { passive: true });
  },
  // 호버 유리 자석
  attachMagnet(doc, win) {
    let magnetEl = null;
    let magnetFrame = null;
    let lastMove = null;
    let magnetRect = null;
    let magnetAt = 0;
    const dropRect = () => {
      magnetRect = null;
    };
    this.registerDomEvent(doc, "scroll", dropRect, { capture: true, passive: true });
    this.registerDomEvent(win, "resize", dropRect, { passive: true });
    this.registerDomEvent(win, "resize", () => this.applyDevicePx(doc), { passive: true });
    const magnetBox = (el) => {
      const q = el.getBoundingClientRect();
      if (!el.matches(".lg-kb-searching .lg-kb-search-btn, .lg-nav-search")) return q;
      return { left: q.left, top: q.top, width: q.height, height: q.height, near: true };
    };
    const resetMagnet = (el) => {
      if (!el) return;
      el.style.removeProperty("--lg-mx");
      el.style.removeProperty("--lg-my");
      if (el.closest(".lg-holes")) win.setTimeout(() => el !== magnetEl && el.style.removeProperty("--lg-refract-h"), 260);
      else el.style.removeProperty("--lg-refract-h");
    };
    if (!import_obsidian6.Platform.isMobile) this.registerDomEvent(
      doc,
      "pointermove",
      (e) => {
        lastMove = e;
        if (magnetFrame) return;
        magnetFrame = win.requestAnimationFrame(() => {
          magnetFrame = null;
          const ev = lastMove;
          const hit = isEl(ev.target) ? ev.target.closest(HOVER_GLASS) : null;
          const el = hit && hit.matches(".workspace-tab-header") && hit.closest(".lg-tab-list") ? null : hit;
          if (el !== magnetEl) {
            resetMagnet(magnetEl);
            magnetEl = el;
            magnetRect = null;
            if (el) {
              magnetRect = magnetBox(el);
              magnetAt = win.performance.now();
              this.hoverGlassInto(el);
              this.refractHover(el);
            }
          }
          if (!el) return;
          const now = win.performance.now();
          if (!magnetRect || now - magnetAt > 500) {
            magnetRect = magnetBox(el);
            magnetAt = now;
          }
          const r = magnetRect;
          const rx = (ev.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const ry = (ev.clientY - (r.top + r.height / 2)) / (r.height / 2);
          const away = r.near && (Math.abs(rx) > 1 || Math.abs(ry) > 1);
          const nx = away ? 0 : Math.max(-1, Math.min(1, rx));
          const ny = away ? 0 : Math.max(-1, Math.min(1, ry));
          const k = this.reduceMotion() ? MAGNET_COMPACT : 1;
          const mx = nx * Math.min(7, r.width * 0.12) * k;
          const my = ny * Math.min(4, r.height * 0.14) * k;
          el.style.setProperty("--lg-mx", `${mx.toFixed(1)}px`);
          el.style.setProperty("--lg-my", `${my.toFixed(1)}px`);
        });
      },
      { passive: true }
    );
    this.register(() => resetMagnet(magnetEl));
  },
  // 칸반: 목록 접기·펴기, 날짜 고르기가 가리킬 곳
  attachKanbanEvents(doc, win) {
    this.registerDomEvent(
      doc,
      "click",
      (e) => {
        if (!isEl(e.target)) return;
        const col = e.target.closest(".kanban-plugin__lane-collapse");
        if (col) this.animateLaneCollapse(col);
      },
      { capture: true }
    );
    this.registerDomEvent(
      doc,
      "pointerdown",
      (e) => {
        const t = e.target;
        if (!isEl(t)) return;
        const a = t.closest(".kanban-plugin__item-postfix-button, .kanban-plugin__item-metadata-date, .kanban-plugin__item-metadata-time");
        if (a) this.lastKbAnchor = { el: a, t: win.performance.now() };
      },
      { capture: true, passive: true }
    );
  },
  // 캔버스: 카드 추가 버튼 옮기기, 도구 막대 화살표
  attachCanvasEvents(doc, win) {
    if (!import_obsidian6.Platform.isPhone) {
      const cardsAll = () => this.app.workspace.getLeavesOfType("canvas").forEach((l) => this.canvasCards(l.view.containerEl));
      this.registerEvent(this.app.workspace.on("layout-change", cardsAll));
      this.registerEvent(this.app.workspace.on("active-leaf-change", () => win.requestAnimationFrame(cardsAll)));
      this.app.workspace.onLayoutReady(cardsAll);
      this.register(
        () => doc.querySelectorAll(".lg-canvas-cards").forEach((c) => {
          c.classList.remove("lg-canvas-cards");
          if (c.lgHome && c.lgHome.isConnected) c.lgHome.appendChild(c);
        })
      );
    }
    if (!import_obsidian6.Platform.isPhone) {
      this.registerDomEvent(
        doc,
        "pointerup",
        (e) => {
          const t = e.target;
          const wrap = isEl(t) ? t.closest(".canvas-wrapper") : null;
          if (!wrap) return;
          win.requestAnimationFrame(() => win.requestAnimationFrame(() => this.canvasArrows(wrap)));
        },
        { capture: true, passive: true }
      );
    }
  },
  // 편집창 탭을 닫은 뒤 탭 폭 고정 풀기
  attachTabUnlock(doc, win) {
    const unlockTabs = (e) => {
      if (!isEl(e.target)) return;
      const close = e.target.closest(".mod-root .workspace-tab-header-inner-close-button");
      const middle = e.type === "auxclick" && e.button === 1 && e.target.closest(".mod-root .workspace-tab-header");
      if (!close && !middle) return;
      const bar = (close || middle).closest(".workspace-tab-header-container");
      if (!bar) return;
      win.setTimeout(() => bar.isConnected && bar.dispatchEvent(new win.MouseEvent("mouseleave")), 0);
    };
    this.registerDomEvent(doc, "click", unlockTabs, { capture: true, passive: true });
    this.registerDomEvent(doc, "auxclick", unlockTabs, { capture: true, passive: true });
  },
  // 패널 머리 줄 검색창 켜고 끄는 움직임
  attachHeadSearch(doc, win) {
    this.registerDomEvent(
      doc,
      "click",
      (e) => {
        if (this.unloaded || doc.body.classList.contains("is-mobile") || !isEl(e.target)) return;
        const btn = e.target.closest(".nav-action-button");
        const leafEl = btn && btn.closest(".workspace-split:not(.mod-root) .workspace-leaf-content");
        const sc = leafEl && leafEl.querySelector(":scope > .nav-header > .search-input-container");
        if (!sc) return;
        const head = sc.parentElement;
        const proxy = head.classList.contains("lg-nav-proxy");
        if (proxy) head.classList.remove("lg-nav-proxy");
        const shown = !!sc.getClientRects().length;
        const below = this.headBelow(head);
        const lr = leafEl.getBoundingClientRect();
        const r = sc.getBoundingClientRect();
        let ghost = null;
        if (shown) {
          ghost = sc.cloneNode(true);
          const input = sc.querySelector("input");
          const gInput = ghost.querySelector("input");
          if (input && gInput) gInput.value = input.value;
        }
        if (proxy) head.classList.add("lg-nav-proxy");
        const run = () => {
          if (this.unloaded || !leafEl.isConnected) return;
          const tabsEl = leafEl.closest(".workspace-tabs");
          if (tabsEl && this.navSearchSync(tabsEl)) return;
          const now = !!(sc.isConnected && sc.getClientRects().length);
          if (now === shown) return;
          if (!shown) return this.headSearchIn(sc, below);
          const opt = { duration: 130, easing: EASE.exit };
          this.headSlide(below, opt.duration);
          ghost.classList.add("lg-search-ghost", INJECTED);
          ghost.setCssProps({ "--lg-gx": `${r.left - lr.left}px`, "--lg-gy": `${r.top - lr.top}px`, "--lg-gw": `${r.width}px` });
          leafEl.appendChild(ghost);
          const anim = ghost.animate(
            [
              { transform: "scale(1)", opacity: 1 },
              { transform: "scale(0.4)", opacity: 0 }
            ],
            { ...opt, fill: "forwards" }
          );
          anim.onfinish = anim.oncancel = () => ghost.remove();
          win.setTimeout(() => ghost.remove(), 450);
        };
        const mo = new win.MutationObserver(() => {
          mo.disconnect();
          run();
        });
        mo.observe(sc, { attributes: true, attributeFilter: ["style", "class"] });
        win.setTimeout(() => mo.disconnect(), 300);
      },
      { capture: true, passive: true }
    );
  },
  // 그래프 설정 창 열기·닫기
  attachGraphEvents(doc, win) {
    this.registerDomEvent(
      doc,
      "click",
      (e) => {
        if (!isEl(e.target)) return;
        const close = e.target.closest(".graph-controls-button.mod-close");
        if (close) return this.graphClose(close.closest(".graph-controls"));
        const open = e.target.closest(".graph-controls.is-close .graph-controls-button.mod-open");
        if (open) this.graphOpen(open.closest(".graph-controls"));
      },
      { capture: true }
    );
  },
  // 토글·슬라이더
  attachToggleSlider(doc, win) {
    const onToggle = (c) => {
      if (!c || c.classList.contains("is-disabled") || !c.isConnected) return;
      try {
        c.classList.add("lg-tg-anim");
        this.animateToggle(c);
      } catch (err) {
        c.classList.remove("lg-tg-anim");
        console.error("[glass-shelf] toggle", err);
      }
    };
    this.registerDomEvent(doc, "change", (e) => {
      if (isEl(e.target)) onToggle(e.target.closest(".checkbox-container"));
    });
    this.registerDomEvent(
      doc,
      "click",
      (e) => {
        if (!isEl(e.target)) return;
        const c = e.target.closest(".checkbox-container");
        if (!c || c.querySelector("input")) return;
        const was = c.classList.contains("is-enabled");
        const mo = new win.MutationObserver(() => {
          if (c.classList.contains("is-enabled") === was) return;
          mo.disconnect();
          onToggle(c);
        });
        mo.observe(c, { attributes: true, attributeFilter: ["class"] });
        win.setTimeout(() => mo.disconnect(), 500);
      },
      { capture: true, passive: true }
    );
    const syncSlider = (el) => {
      if (!isEl(el) || el.type !== "range") return;
      const min = parseFloat(el.min) || 0;
      const max = el.max === "" ? 100 : parseFloat(el.max);
      const n = max > min ? (parseFloat(el.value) - min) / (max - min) : 0;
      el.style.setProperty("--lg-sl-n", Math.max(0, Math.min(1, n || 0)).toFixed(4));
      if (el.lgLens) el.lgLens.place();
    };
    this.registerDomEvent(
      doc,
      "pointerdown",
      (e) => {
        const el = e.target;
        if (e.button !== 0 || !isEl(el)) return;
        const tg = el.closest(".checkbox-container");
        if (tg && this.refractOn() && !tg.style.getPropertyValue("--lg-tg-refract")) {
          const cs = win.getComputedStyle(tg);
          const KX = parseFloat(cs.getPropertyValue("--lg-tg-kx")) || 1;
          const KY = parseFloat(cs.getPropertyValue("--lg-tg-ky")) || 1;
          const pad = tgPad(cs, win);
          const tw = parseFloat(cs.getPropertyValue("--lg-tg-thumb")) || 32;
          const th = tg.getBoundingClientRect().height - pad * 2;
          tg.style.setProperty("--lg-tg-refract", `url(#${this.refractor.filterFor(Math.round(tw * KX), Math.round(th * KY), 42, false, true, doc, void 0, void 0, LENS_TOGGLE)})`);
        }
        if (el.type !== "range" || el.disabled) return;
        try {
          this.sliderLens(el);
        } catch (err) {
          console.error("[glass-shelf] slider", err);
        }
      },
      { capture: true, passive: true }
    );
    this.registerDomEvent(doc, "input", (e) => syncSlider(e.target), { capture: true, passive: true });
    this.registerDomEvent(doc, "change", (e) => syncSlider(e.target), { capture: true, passive: true });
    this.registerDomEvent(doc, "animationstart", (e) => {
      if (e.animationName === "lg-sl-born") syncSlider(e.target);
    });
    for (const el of doc.querySelectorAll('input[type="range"]')) syncSlider(el);
    this.registerDomEvent(doc, "keydown", (e) => {
      if ((e.key === " " || e.key === "Enter") && isEl(e.target) && e.target.classList.contains("checkbox-container")) {
        onToggle(e.target);
      }
    });
  },
  // 패널 탭을 누를 때 탭 줄 스크롤 맞추기 (태블릿 서랍 보기 전환 알약도)
  attachPanelTabScroll(doc, win) {
    this.registerDomEvent(
      doc,
      "pointerdown",
      (e) => {
        if (e.button !== 0 || !isEl(e.target)) return;
        const tab = e.target.closest(".mod-left-split .workspace-tab-header, .mod-right-split .workspace-tab-header, .workspace-drawer-tab-options-list > .workspace-tab-header");
        const inner = tab && tab.parentElement;
        if (!inner || !inner.matches(".workspace-tab-header-container-inner, .workspace-drawer-tab-options-list")) return;
        if (inner.scrollWidth <= inner.clientWidth + 1) return;
        const ir = inner.getBoundingClientRect();
        const tr2 = tab.getBoundingClientRect();
        const pad = parseFloat(win.getComputedStyle(inner).paddingLeft) || 0;
        const screenX = tr2.left;
        let side = 0;
        if (tr2.left < ir.left + pad - 0.5) side = -1;
        else if (tr2.right > ir.right - pad + 0.5) side = 1;
        const t0 = win.performance.now();
        const tick = () => {
          if (!tab.isConnected) return;
          const r = tab.getBoundingClientRect();
          const box = inner.getBoundingClientRect();
          const want = side < 0 ? box.left + pad : side > 0 ? box.right - pad - r.width : screenX;
          const d = r.left - want;
          if (Math.abs(d) > 0.5) inner.scrollLeft += d;
          if (win.performance.now() - t0 < 400) win.requestAnimationFrame(tick);
        };
        win.requestAnimationFrame(tick);
      },
      { capture: true, passive: true }
    );
  },
  // 할 일 체크박스 애니메이션
  attachTaskEvents(doc, win) {
    let taskMo = null;
    this.registerDomEvent(
      doc,
      "click",
      (e) => {
        const cb = isEl(e.target) && e.target.closest("input.task-list-item-checkbox");
        if (!cb) return;
        if (taskMo) taskMo.disconnect();
        const x = e.clientX;
        const y = e.clientY;
        const t0 = win.performance.now();
        let cur = cb;
        cb.lgTaskDone = false;
        const press = (el, at) => {
          const p = el.animate([{ transform: "scale(1)" }, { transform: "scale(0.82)", offset: 0.35 }, { transform: "scale(1)" }], { duration: TASK_PRESS_MS, easing: "cubic-bezier(0.3, 0, 0.3, 1)" });
          if (at > 0) p.currentTime = at;
        };
        press(cb, 0);
        const hov = e.detail > 0 && (!e.pointerType || e.pointerType === "mouse");
        const want = cb.checked;
        if (!want && hov) cb.classList.add("lg-task-hold");
        if (!want && hov) win.setTimeout(() => cb.classList.remove("lg-task-hold"), 600);
        const step = () => {
          const elapsed = win.performance.now() - t0;
          if (!cur.isConnected) {
            const hit = doc.elementFromPoint(x, y);
            const next = hit && hit.closest && hit.closest("input.task-list-item-checkbox");
            if (next) {
              cur = next;
              if (elapsed < TASK_PRESS_MS) press(cur, elapsed);
            }
          }
          if (cur.isConnected && !cur.lgTaskDone && (cur === cb || cur.checked === want)) {
            cur.lgTaskDone = true;
            if (cur !== cb) mo.disconnect();
            if (cur === cb || elapsed < 600) this.animateTask(cur, want, elapsed, hov);
            if (cur !== cb && hov) {
              const el = cur;
              el.classList.add("lg-task-hov");
              const off = () => {
                el.classList.remove("lg-task-hov");
                doc.removeEventListener("pointermove", off, true);
              };
              doc.addEventListener("pointermove", off, true);
              win.setTimeout(off, 3e3);
            }
          }
        };
        const mo = new win.MutationObserver(step);
        taskMo = mo;
        mo.observe(cb.closest(".workspace-leaf-content") || doc.body, { childList: true, subtree: true });
        win.setTimeout(() => mo.disconnect(), 1600);
        win.requestAnimationFrame(step);
      },
      true
    );
  },
  // 별도 창 제목 위치
  attachTitleWatch(doc, win) {
    if (doc !== document) {
      const ro = new win.ResizeObserver(() => this.placeTitle(doc));
      ro.observe(doc.body);
      const left = doc.querySelector(".mod-community-modal .community-modal-search, .modal.mod-settings .vertical-tab-header");
      if (left) ro.observe(left);
      this.register(() => ro.disconnect());
    }
  }
};

// src/events-press.ts
var import_obsidian7 = require("obsidian");
var eventsPressMethods = {
  // 누름 효과와 꾹 누름 멈춤
  attachPressFx(doc, win) {
    const pressFx = (e) => {
      if (e.button !== 0 || !isEl(e.target)) return;
      this.pressClick = this.reduceMotion();
      const menuItem = e.target.closest(".menu .menu-item:not(.is-disabled):not(.is-label)");
      if (menuItem) {
        if (this.pressClick) return;
        const menu = menuItem.closest(".menu");
        const m = menu.getBoundingClientRect();
        const far = Math.hypot(Math.max(e.clientX - m.left, m.right - e.clientX), Math.max(e.clientY - m.top, m.bottom - e.clientY));
        return this.pressRipple(menu, e, far * 2 / 0.8, "lg-ripple-menu", true, MENU_RIPPLE_FROM);
      }
      const kbAdd = e.target.closest(".kanban-plugin__new-item-button");
      if (kbAdd) return this.pressKanbanAdd(kbAdd);
      const laneBtn = e.target.closest(".kanban-plugin__lane-input-actions button");
      if (laneBtn) return this.pressPill(laneBtn);
      if (import_obsidian7.Platform.isMobile && this.pressMobile(e.target, e)) return;
      const modalX = e.target.closest("body:not(.is-popout-modal) .modal:is(.mod-settings, .mod-community-modal) > :is(.modal-close-button, .modal-header-button)");
      if (modalX) return this.pressPopSelf(modalX);
      if (e.target.closest(".lg-nav-find .search-input-container")) return;
      const pop0 = e.target.closest(PRESS_POP);
      const pop = pop0 && !pop0.closest(".lg-tab-tools") ? pop0 : null;
      const kbSearch = e.target.closest(".lg-kb-search-btn, .lg-nav-find");
      if (kbSearch) return this.pressClick ? void 0 : this.pressKbSearch(kbSearch);
      if (pop) {
        const anims = this.pressPop(pop);
        if (pop.matches(PANEL_TOGGLES)) this.handoffPop(pop, anims);
        return;
      }
      const field = e.target.closest('.workspace-leaf-content[data-type="search"] .search-input-container');
      if (field) {
        const input = field.querySelector("input");
        if (input && doc.activeElement !== input) this.pressField(field, e);
        return;
      }
      const sc = e.target.closest(PRESS_SCALE);
      if (sc) this.pressScale(sc);
      const rip = e.target.closest(PRESS_RIPPLE);
      if (rip) this.pressRipple(rip, e);
      else if (this.tabPlain()) {
        const tab = e.target.closest(":is(.mod-left-split, .mod-right-split) .workspace-tab-header-container .workspace-tab-header");
        if (tab && !tab.closest(".lg-tab-list") && this.tabPlain(tab)) {
          const pill2 = tab.closest(PRESS_PILL);
          const d = (pill2 ? pill2.offsetHeight : tab.offsetHeight) * TAB_RIPPLE_K;
          const from = Math.min(1, Math.max(tab.offsetWidth, tab.offsetHeight) / d);
          this.pressRipple(tab, e, d, "lg-ripple-tab", true, from.toFixed(3));
        }
      }
    };
    this.pressHolding = false;
    this.pressHoldItems = [];
    let slowed = [];
    let heldPlay = [];
    let holdRaf = 0;
    let holdTimer = 0;
    const holdScan = () => {
      if (!this.pressHolding) return;
      for (const { a, span, resume } of this.pressHoldItems) {
        if (!resume || a.playState !== "running" || heldPlay.includes(a)) continue;
        if (!a.effect) continue;
        const prog = () => Number(a.effect.getComputedTiming().progress) || 0;
        const p = prog();
        if (p < span[0]) {
          if (p >= span[0] - HOLD_EASE_SPAN) {
            a.updatePlaybackRate(Math.max(0.15, (span[0] - p) / HOLD_EASE_SPAN));
            if (!slowed.includes(a)) slowed.push(a);
          }
          continue;
        }
        a.pause();
        const goal = (span[0] + span[1]) / 2;
        let lo = 0, hi = Number(a.currentTime) || 0;
        for (let i = 0; i < 14; i++) {
          const mid = (lo + hi) / 2;
          a.currentTime = mid;
          if (prog() < goal) lo = mid;
          else hi = mid;
        }
        a.currentTime = hi;
        heldPlay.push(a);
      }
      holdRaf = win.requestAnimationFrame(holdScan);
    };
    const holdRelease = () => {
      this.pressHolding = false;
      win.cancelAnimationFrame(holdRaf);
      win.clearTimeout(holdTimer);
      for (const it of this.pressHoldItems || []) {
        const out = it.out;
        if (!out) continue;
        const grow = it.a;
        const back = (stay) => {
          if (!out.target.isConnected || grow.playState === "idle" || grow.playbackRate < 0) return;
          out.target.animate(out.frames, { duration: out.dur, delay: stay, easing: EASE.press, fill: "backwards", pseudoElement: out.pseudo });
          win.requestAnimationFrame(() => grow.cancel());
        };
        if (grow.playState === "finished") back(0);
        else grow.addEventListener("finish", () => back(out.stay), { once: true });
      }
      for (const a of heldPlay) {
        try {
          a.updatePlaybackRate(1);
          a.play();
        } catch {
        }
      }
      heldPlay = [];
      for (const a of slowed) {
        try {
          if (a.playState !== "idle") a.updatePlaybackRate(1);
        } catch {
        }
      }
      slowed = [];
      this.pressHoldItems = [];
    };
    this.registerDomEvent(doc, "pointerdown", (e) => {
      if (e.button !== 0) return;
      holdRelease();
      this.pressHolding = true;
      holdRaf = win.requestAnimationFrame(holdScan);
      holdTimer = win.setTimeout(holdRelease, 5e3);
    }, { capture: true });
    const followMenu = (x, y) => {
      doc.querySelectorAll(".lg-ripple-menu > .lg-ripple-dot").forEach((dot) => {
        const host = dot.parentElement && dot.parentElement.parentElement;
        if (!host) return;
        const r = host.getBoundingClientRect();
        dot.style.left = `${x - r.left}px`;
        dot.style.top = `${y - r.top}px`;
      });
    };
    if (import_obsidian7.Platform.isMobile) {
      this.registerDomEvent(doc, "touchmove", (e) => {
        if (this.pressHolding && e.touches[0]) followMenu(e.touches[0].clientX, e.touches[0].clientY);
      }, { capture: true, passive: true });
      this.registerDomEvent(doc, "touchend", holdRelease, { capture: true, passive: true });
      this.registerDomEvent(doc, "touchcancel", holdRelease, { capture: true, passive: true });
    }
    this.registerDomEvent(doc, "pointermove", (e) => {
      if (!this.pressHolding) return;
      followMenu(e.clientX, e.clientY);
    }, { capture: true, passive: true });
    this.registerDomEvent(doc, "pointerup", holdRelease, { capture: true });
    this.registerDomEvent(doc, "pointercancel", (e) => {
      if (import_obsidian7.Platform.isMobile && e.pointerType === "touch" && doc.querySelector(".lg-ripple-menu")) return;
      holdRelease();
    }, { capture: true });
    this.register(holdRelease);
    if (!import_obsidian7.Platform.isMobile) {
      this.registerDomEvent(doc, "pointerdown", pressFx, { capture: true });
    } else {
      let pend = null;
      const abort = () => {
        if (!pend || doc.querySelector(".lg-ripple-menu")) return;
        const { fresh: fresh2 } = pend;
        pend = null;
        holdRelease();
        for (const a of fresh2) {
          try {
            if (a.playState !== "running" && a.playState !== "paused") continue;
            a.updatePlaybackRate(-PRESS_ABORT_RATE);
            a.play();
          } catch {
          }
        }
      };
      this.registerDomEvent(doc, "pointerdown", (e) => {
        pend = null;
        if (e.button !== 0 || !isEl(e.target)) return;
        const prior = new Set(doc.getAnimations());
        pressFx(e);
        pend = { x: e.clientX, y: e.clientY, fresh: doc.getAnimations().filter((a) => !prior.has(a)) };
      }, { capture: true, passive: true });
      this.registerDomEvent(doc, "pointermove", (e) => {
        if (pend && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) > PRESS_SLOP) abort();
      }, { capture: true, passive: true });
      this.registerDomEvent(doc, "pointercancel", abort, { capture: true, passive: true });
      this.registerDomEvent(doc, "pointerup", () => pend = null, { capture: true, passive: true });
    }
  }
};

// src/events-menus.ts
var import_obsidian8 = require("obsidian");
var eventsMenusMethods = {
  // 메뉴·드롭다운·팝오버: 누른 자리 기록, 드롭다운을 Obsidian 메뉴로, 새 메뉴 준비
  attachMenuEvents(doc, win) {
    let lastPress = null;
    this.registerDomEvent(
      doc,
      "pointerdown",
      (e) => {
        lastPress = { x: e.clientX, y: e.clientY, t: win.performance.now(), target: e.target };
      },
      { capture: true, passive: true }
    );
    const openSelect = (sel) => {
      const prev = lastPress;
      if (this.reduceMotion() && prev && prev.x + prev.y > 0 && win.performance.now() - prev.t < 3e3) {
        lastPress = { x: prev.x, y: prev.y, t: win.performance.now(), target: sel.parentElement || doc.body };
        this.openDropdownMenu(sel, { x: prev.x, y: prev.y });
        return;
      }
      lastPress = { x: 0, y: 0, t: win.performance.now(), target: sel };
      this.openDropdownMenu(sel);
    };
    this.registerDomEvent(
      doc,
      "mousedown",
      (e) => {
        if (import_obsidian8.Platform.isMobile || e.button !== 0 || !isEl(e.target)) return;
        const sel = e.target.closest("select.dropdown");
        if (!sel || sel.disabled) return;
        e.preventDefault();
        sel.lgSkipClick = sel.classList.contains("has-active-menu");
      },
      { capture: true }
    );
    this.registerDomEvent(
      doc,
      "click",
      (e) => {
        if (import_obsidian8.Platform.isMobile || e.button !== 0 || !isEl(e.target)) return;
        const sel = e.target.closest("select.dropdown");
        if (!sel || sel.disabled) return;
        e.preventDefault();
        if (sel.lgSkipClick || sel.classList.contains("has-active-menu")) {
          sel.lgSkipClick = false;
          return;
        }
        win.setTimeout(() => openSelect(sel), 0);
      },
      { capture: true }
    );
    if (import_obsidian8.Platform.isTablet) {
      this.registerDomEvent(
        doc,
        "scroll",
        (e) => {
          if (!doc.querySelector("body > .menu:not(.lg-menu-ghost)")) return;
          if (isEl(e.target) && e.target.closest(".menu")) return;
          this.tellMenus(doc.body, "mousedown");
        },
        { capture: true, passive: true }
      );
    }
    if (import_obsidian8.Platform.isMobile) {
      let touch = null;
      this.registerDomEvent(
        doc,
        "touchstart",
        (e) => {
          const t = e.touches[0];
          const sel = isEl(e.target) && e.target.closest("select.dropdown");
          touch = sel && !sel.disabled && e.touches.length === 1 ? { sel, x: t.clientX, y: t.clientY } : null;
        },
        { capture: true, passive: true }
      );
      this.registerDomEvent(
        doc,
        "touchend",
        (e) => {
          const p = touch;
          touch = null;
          const t = e.changedTouches[0];
          if (!p || !t || Math.hypot(t.clientX - p.x, t.clientY - p.y) > 10) return;
          if (!isEl(e.target) || e.target.closest("select.dropdown") !== p.sel) return;
          e.preventDefault();
          if (!p.sel.classList.contains("has-active-menu")) openSelect(p.sel);
        },
        { capture: true }
      );
      this.registerDomEvent(
        doc,
        "click",
        (e) => {
          const sel = isEl(e.target) && e.target.closest("select.dropdown");
          if (!sel || sel.disabled) return;
          e.preventDefault();
          if (!sel.classList.contains("has-active-menu")) openSelect(sel);
        },
        { capture: true }
      );
    }
    this.registerDomEvent(
      doc,
      "keydown",
      (e) => {
        if (import_obsidian8.Platform.isMobile || !isEl(e.target) || !e.target.matches("select.dropdown")) return;
        const sel = e.target;
        if (sel.disabled || sel.classList.contains("has-active-menu")) return;
        if (e.key === " " || e.key === "Enter" || e.altKey && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
          e.preventDefault();
          openSelect(sel);
        }
      },
      { capture: true }
    );
    this.registerDomEvent(
      doc,
      "contextmenu",
      (e) => {
        lastPress = { x: e.clientX, y: e.clientY, t: win.performance.now(), target: e.target };
      },
      { capture: true, passive: true }
    );
    if (!import_obsidian8.Platform.isPhone) {
      this.registerDomEvent(
        doc,
        "contextmenu",
        (e) => {
          if (!isEl(e.target)) return;
          const btn = e.target.closest(`${BASES_MENU_BTN}, .bases-toolbar-new-item-menu > .text-icon-button, .workspace-leaf-content[data-type="kanban"] > .view-header .view-actions .clickable-icon`);
          if (!btn || btn.matches(".view-actions .clickable-icon") && !this.opensMenu(btn)) return;
          e.preventDefault();
          e.stopPropagation();
          btn.click();
        },
        { capture: true }
      );
    }
    this.registerDomEvent(
      doc,
      "mouseover",
      (e) => {
        const t = e.target;
        if (!isEl(t)) return;
        const a = t.closest("a.internal-link, .internal-link, a.footnote-link, .footnote-link, .cm-hmd-internal-link, .cm-footref, a[data-href]");
        if (a) this.lastHoverLink = { el: a, t: win.performance.now() };
      },
      { capture: true, passive: true }
    );
    const isMenu = (n) => isEl(n) && n.classList.contains("menu") && !n.classList.contains("lg-menu-ghost");
    const menuObs = new win.MutationObserver((recs) => {
      for (const r of recs) {
        for (const n of r.addedNodes) {
          if (isMenu(n)) {
            const pt = lastPress && lastPress.target;
            if (import_obsidian8.Platform.isMobile && !(isEl(pt) && pt.closest(".menu")) && els(doc.querySelectorAll(".menu")).some((m) => m !== n && !m.classList.contains("lg-menu-ghost"))) {
              this.tellMenus(n, "click");
            }
            if (!import_obsidian8.Platform.isPhone) this.setupMenu(n, lastPress);
            else if (n.matches(".lg-row-menu:not(.mod-sheet)")) this.phoneRowMenu(n, lastPress);
            else if (n.matches(".lg-row-submenu:not(.mod-sheet)")) this.phoneRowSubmenu(n);
            else if (n.matches('[role="menu"]:not(.mod-sheet)')) this.phonePop(n);
          } else if (isEl(n) && n.matches(".popover.hover-popover") && !import_obsidian8.Platform.isPhone) {
            const h = this.lastHoverLink;
            if (h && h.el.isConnected && win.performance.now() - h.t < 4e3) this.popArrow(n, h.el);
          } else if (isEl(n) && n.classList.contains("mod-search-suggestion")) this.attachSearchSuggest(n, doc);
          else if (isEl(n) && n.classList.contains("suggestion-container")) this.attachWebSuggest(n, doc);
          else if (isEl(n) && n.classList.contains("modal-container")) this.modalRefract(doc);
          const k = this.lastKbAnchor;
          if (isEl(n) && !import_obsidian8.Platform.isPhone && k && win.performance.now() - k.t < 8e3) {
            win.requestAnimationFrame(() => {
              const cal = n.matches(".kanban-plugin__date-picker") ? n.querySelector(".flatpickr-calendar") : null;
              if (cal && k.el.isConnected && !cal.classList.contains("lg-menu-arrow")) this.popArrow(cal, k.el);
            });
          }
        }
        for (const n of r.removedNodes) if (isMenu(n) && (!import_obsidian8.Platform.isPhone || n.lgReady)) this.closeMenu(n, doc);
      }
      doc.body.classList.toggle("lg-menu-open", !!doc.querySelector("body > .menu:not(.lg-menu-ghost)"));
      if (import_obsidian8.Platform.isPhone) phonePause();
    });
    menuObs.observe(doc.body, { childList: true });
    this.observers.push(menuObs);
    const phonePause = () => {
      const menu = els(doc.querySelectorAll(".menu")).some((m) => !m.classList.contains("lg-menu-ghost"));
      const drawer = els(doc.querySelectorAll(".workspace-drawer")).some((d) => d.style.display !== "none" && !!d.style.transform);
      this.refractor.setPaused(menu || drawer);
    };
    if (import_obsidian8.Platform.isPhone && doc === document) {
      const drawerObs = new win.MutationObserver(phonePause);
      const seen = /* @__PURE__ */ new WeakSet();
      const hookDrawers = () => {
        els(doc.querySelectorAll(".workspace-drawer")).forEach((d) => {
          if (seen.has(d)) return;
          seen.add(d);
          drawerObs.observe(d, { attributes: true, attributeFilter: ["style"] });
        });
        phonePause();
      };
      this.observers.push(drawerObs);
      this.app.workspace.onLayoutReady(hookDrawers);
      this.registerEvent(this.app.workspace.on("layout-change", hookDrawers));
    }
  }
};

// src/press.ts
var import_obsidian10 = require("obsidian");

// src/lens.ts
var import_obsidian9 = require("obsidian");
var SL_SHADOW_A = 0.45;
var SL_SQUASH = 0.2;
var SL_STOP_MS = 50;
var SL_SQUASH_MOVING = 0.02;
var SL_SQUASH_Y = 0.35;
var SL_SQUASH_Y_STOP = 1.3;
var SL_STOP_MIN = 0.12;
var SL_STOP_IN_S = 0.14;
var SL_SETTLE_S = 0.115;
var lensMotion = function(u, reach) {
  const ease = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const vel = u < 0.5 ? 12 * u * u : 3 * Math.pow(-2 * u + 2, 2);
  const g = Math.pow(Math.sin(Math.PI * u), 0.6);
  const d = 0.5 * reach * (vel / 3);
  return { ease, g, d };
};
var LENS_CLEAR_K = 2.2;
var LENS_TG_TALL = 3;
var shadeSeq = 0;
var scaleOf = (ow, r) => ow && Math.abs(r.width - ow) >= 1 ? r.width / ow : 1;
var ROLES = [".workspace-tab-header-inner-icon", ".workspace-tab-header-inner-icon > svg", ".workspace-tab-header-inner-title"];
var CLONE_BOX = ["display", "flex-direction", "flex-wrap", "align-items", "justify-content", "gap", "padding", "font-size", "font-weight", "line-height", "letter-spacing", "text-align", "white-space"];
var CLONE_SIZE = ["width", "height", "min-width", "margin", "flex-grow", "flex-shrink", "flex-basis", "align-self", "order"];
var TAB_LENS_MS = 80;
var TAB_PRESS_K = 0.5;
var TAB_LENS_W = 1.8;
var TAB_GROW_MS = 90;
var TAB_GROW_FWD = 9;
var MOBILE_TAB_GROW_FWD = 0;
var TAB_LENS_H2 = 1.2;
var TAB_SHRINK_MS = 280;
var TAB_SQUASH = 0.5;
var TAB_SQUASH_AT = 0.25;
var TAB_SQUASH_HOLD = 0;
var TAB_STRETCH = 0.08;
var TAB_STRETCH_H = 0.08;
var TAB_SQUASH_SMALL = 0.7;
var MOBILE_TAB_GROW = 1.1;
var MOBILE_TAB_SQUASH = 0.1;
var TAB_RESTORE_MS = 300;
var TAB_REF_RATIO = 1.3;
var HOLD_IN_MS = 110;
var HOLD_H = 1.3;
var HOLD_W = 0.35;
var HOLD_FOLLOW_MS = 22;
var GLIDE_MS = 55;
var GLIDE_SIZE_MS = 38;
var JELLY_MS = 420;
var JELLY_DAMP = 0.3;
var JELLY_REST = 0.65;
var JELLY_PUSH = 10;
var GLIDE_SWAP = 0.2;
var GLIDE_NEAR = 0.7;
var HOLD_EDGE = 3;
var DROP_MS = 200;
var HOLD_STRETCH = 0.16;
var springTo = (x, v, to, tau, dt) => {
  const d = x - to, c = (v + d / tau) * dt, e = Math.exp(-dt / tau);
  return [to + (d + c) * e, (v - c / tau) * e];
};
var stretchOf = (v) => HOLD_STRETCH * (1 - Math.exp(-Math.abs(v) * 0.12 / HOLD_STRETCH));
var tabTravelMs = (dist) => Math.min(220, 130 + dist * 0.6);
var tabTravelEase = (u) => u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
var SegmentLens = class {
  constructor(header, inner, plugin) {
    this.header = header;
    this.inner = inner;
    this.plugin = plugin;
    this.el = null;
    this.raf = null;
    this.cur = null;
    this.g = 0;
    this.g0 = 0;
    this.hold = null;
    this.dropped = null;
    this.glide = null;
    this.near = null;
    this.shape = null;
    this.outEl = null;
    this.outSig = "";
    this.lensInk = { icon: "", title: "" };
  }
  // 렌즈를 띄우지 않는 방식(효과 없음·목록·위젯)
  off() {
    return this.plugin.tabPlain(this.header) || !!this.header.closest(".lg-tab-list, .lg-tab-widget");
  }
  ensureEl() {
    if (this.el && this.el.isConnected) return this.el;
    this.header.querySelectorAll(":scope > .lg-seg-indicator").forEach((old) => old.remove());
    this.el = createDiv({ cls: ["lg-seg-indicator", INJECTED] });
    this.el.createDiv("lg-seg-flat");
    this.lensEl = this.el.createDiv("lg-seg-lens");
    this.header.appendChild(this.el);
    return this.el;
  }
  rectOf(tab) {
    const hr = this.header.getBoundingClientRect();
    const r = tab.getBoundingClientRect();
    return { cx: r.left - hr.left + r.width / 2, cy: r.top - hr.top + r.height / 2, w: r.width, h: r.height };
  }
  measure() {
    const hr = this.header.getBoundingClientRect();
    const ir = this.inner.getBoundingClientRect();
    const innerH = ir.height;
    const tabs = [];
    for (const tab of Array.from(this.inner.querySelectorAll(":scope > .workspace-tab-header"))) {
      const tr2 = tab.getBoundingClientRect();
      if (!tr2.width) continue;
      const ti = tab.querySelector(":scope > .workspace-tab-header-inner");
      tabs.push({ tab, ti, tr: tr2, tir: ti ? ti.getBoundingClientRect() : null, ow: tab.offsetWidth, tiow: ti ? ti.offsetWidth : 0 });
    }
    return { hr, innerH, ir, tabs };
  }
  moveTo(fromTab, toTab) {
    if (this.off()) return this.stop();
    if (this.hold) return;
    if (this.dropped && this.dropped.to === toTab) return this.inkFrom(toTab);
    this.dropped = null;
    if (!fromTab.getBoundingClientRect().width || !toTab.getBoundingClientRect().width) return;
    if (this.tall()) {
      if (toTab.hasClass("is-active")) this.inkFrom(toTab);
      return this.glideTo(toTab, this.rectOf(fromTab));
    }
    const from = this.raf && this.cur ? Object.assign({}, this.cur) : this.rectOf(fromTab);
    this.g0 = this.raf && this.cur ? this.g : 0;
    const to = this.rectOf(toTab);
    const dist = Math.abs(to.cx - from.cx);
    this.from = from;
    this.to = to;
    this.toTab = toTab;
    if (toTab.hasClass("is-active")) this.inkFrom(toTab);
    this.t0 = performance.now();
    this.dur = tabTravelMs(dist);
    this.ensureEl();
    const el = this.el;
    el.style.left = `${to.cx - to.w / 2}px`;
    el.style.top = `${to.cy - to.h / 2}px`;
    el.style.width = `${to.w}px`;
    el.style.height = `${to.h}px`;
    el.style.removeProperty("border-radius");
    this.arm();
  }
  // 그리기 시작
  arm() {
    this.rx = parseFloat(getComputedStyle(this.header).getPropertyValue("--lg-pill-rx")) || 0.5;
    this.header.addClass("lg-seg-moving");
    this.refract = this.plugin.refractOn();
    if (!this.refract) this.lensEl.style.removeProperty("--lg-refract");
    if (!this.raf) this.raf = window.requestAnimationFrame((t) => this.step(t));
  }
  // 고른 탭의 글자색을 렌즈 안 글자색으로 기억한다
  inkFrom(tab) {
    const ink = (cls) => {
      const n = tab.querySelector(cls);
      return n ? getComputedStyle(n).color : "";
    };
    this.lensInk = { icon: ink(".workspace-tab-header-inner-icon"), title: ink(".workspace-tab-header-inner-title") };
  }
  // 꾹 누름: 선택 알약이 렌즈로 바뀌며 손가락 자리로 간다. 띄웠으면 true
  holdStart(tab, x) {
    if (this.off() || this.inner.childElementCount < 2 || !tab.getBoundingClientRect().width) return false;
    const from = this.raf && this.cur ? Object.assign({}, this.cur) : this.rectOf(tab);
    this.g0 = this.raf && this.cur ? this.g : 0;
    this.inkFrom(tab);
    this.dropped = null;
    const now = performance.now();
    this.hold = { finger: x, cx: from.cx, v: this.glide ? this.glide.v : 0, t0: now, last: now, from, near: tab, tau: GLIDE_MS, free: false };
    this.glide = null;
    this.ensureEl();
    this.header.addClass("lg-seg-held");
    this.arm();
    return true;
  }
  holdMove(x) {
    if (!this.hold) return;
    this.hold.finger = x;
    this.hold.free = true;
  }
  // 손가락에 가장 가까운 탭
  holdTab() {
    const h = this.hold;
    if (!h) return null;
    const off = (t) => Math.abs(t.tr.left + t.tr.width / 2 - h.finger);
    const best = this.measure().tabs.reduce((a, t) => !a || off(t) < off(a) ? t : a, null);
    return best && best.tab;
  }
  // 놓음: 지금 자리에서 to 탭의 선택 알약으로 줄어든다
  // tap: 짧은 누름. 누를 때 출발한 속도 그대로 누른 탭까지 간다 (glideTo)
  holdEnd(to, tap = false) {
    const h = this.hold;
    if (!h) return;
    this.hold = null;
    this.header.removeClass("lg-seg-held");
    if (!to || !to.isConnected) return this.stop();
    if (this.shape && !tap) this.dropped = { from: this.shape, to, t0: 0 };
    else {
      const u = Math.min(1, (performance.now() - h.t0) / HOLD_IN_MS);
      this.glideTo(to, h.from, h.v, (1 - this.g0) * 6 * u * (1 - u) / HOLD_IN_MS);
    }
  }
  // 휴대폰: 누른 탭으로 한 번에 옮겨 간다. 자리와 크기가 저마다 용수철이라 도중에 멈추는 단계가 없다. 도착하며 찌그러졌다 늘어났다
  // 복구하는 것도(사용자 요청) 단계가 아니라, 렌즈가 줄어드는 힘에 밀린 용수철의 출렁임으로 이어진다.
  // 데스크톱의 단계별 움직임(커짐 → 이동 → 찌그러짐 → 늘어남 → 원상복구)을 쓰면, 누르는 순간 출발한 렌즈가 떼는 순간 멈췄다 다시 출발하고
  // 폭·높이가 줄었다 늘었다 해 툭툭 끊겨 보였다 (사용자 지적)
  glideTo(to, from, v = 0, kv = 0) {
    const old = this.glide;
    if (old) {
      old.to = to;
      return;
    }
    const at = this.raf && this.cur ? this.cur : from;
    this.glide = { to, cx: at.cx, cy: at.cy, v, k: this.raf && this.cur ? this.g : 0, kv, q: stretchOf(v), qv: 0, dir: 0, off: 0, last: 0 };
    this.ensureEl();
    this.arm();
  }
  // 보기 바꾸기를 렌즈가 거의 도착한 때로 미룬다: 내용을 새로 그리느라 화면이 잠깐(휴대폰 측정 25~65ms) 멈추는데,
  // 떼자마자 바꾸면 렌즈가 가장 빠를 때 걸려 중간에 멈칫했다 (사용자 지적). 옮겨 가는 중이 아니면 바로 한다
  whenNear(fn) {
    this.near = fn;
    if (!this.glide) this.flush();
  }
  flush() {
    const fn = this.near;
    this.near = null;
    if (fn) fn();
  }
  advanceGlide(now, s) {
    const m = this.measure();
    const x = m.tabs.find((t) => t.tab === s.to);
    if (!x) return this.stop();
    const dt = s.last ? Math.min(34, Math.max(1, now - s.last)) : 8;
    s.last = now;
    const b = x.tr;
    const cx = b.left - m.hr.left + b.width / 2;
    [s.cx, s.v] = springTo(s.cx, s.v, cx, GLIDE_MS, dt);
    const far = Math.min(1, Math.abs(s.cx - cx) / (b.width * GLIDE_NEAR));
    [s.k, s.kv] = springTo(s.k, s.kv, far * far * (3 - 2 * far), GLIDE_SIZE_MS, dt);
    s.k = Math.min(1, Math.max(0, s.k));
    const want = stretchOf(s.v) - JELLY_PUSH * Math.max(0, -s.kv);
    const wv = 2 * Math.PI / JELLY_MS;
    const damp = s.k < 0.05 && s.q > 0 && s.qv < 0 ? JELLY_REST : JELLY_DAMP;
    for (let left = dt; left > 0; left -= 4) {
      const h = Math.min(4, left);
      s.qv += (wv * wv * (want - s.q) - 2 * damp * wv * s.qv) * h;
      s.q += s.qv * h;
    }
    if (Math.abs(s.cx - cx) < 0.2 && s.k < 4e-3 && Math.abs(s.q) < 3e-3 && Math.abs(s.qv) < 5e-5) return this.stop();
    if (Math.abs(s.cx - cx) > 1) s.dir = Math.sign(cx - s.cx);
    if (this.near && Math.abs(s.cx - cx) < b.width * GLIDE_SWAP) window.setTimeout(() => this.flush());
    const bw = b.width + b.height * TAB_REF_RATIO * HOLD_W * s.k;
    s.off += (-s.dir * b.width * s.q * (1 - far) / 2 - s.off) * (1 - Math.exp(-dt / 25));
    const at = { cx: s.cx + s.off, cy: b.top - m.hr.top + b.height / 2 };
    const flat = 1 - 0.5 * Math.min(1, s.k * 4);
    this.paint(m, at, at.cx, at.cy, bw, b.height * (1 + (HOLD_H - 1) * s.k), 1 + s.q, 1 - s.q * flat, s.k);
  }
  advanceDrop(now, d) {
    if (!d.t0) d.t0 = now;
    const u = (now - d.t0) / DROP_MS;
    const m = this.measure();
    const x = m.tabs.find((v) => v.tab === d.to);
    if (u >= 1 || !x) return this.stop();
    const k = 1 - Math.pow(1 - u, 3);
    const lerp = (p, q) => p + (q - p) * k;
    const f = d.from;
    const cx = lerp(f.cx, x.tr.left - m.hr.left + x.tr.width / 2);
    const cy = lerp(f.cy, x.tr.top - m.hr.top + x.tr.height / 2);
    this.paint(m, { cx, cy }, cx, cy, lerp(f.bw, x.tr.width), lerp(f.bh, x.tr.height), lerp(f.sx, 1), lerp(f.sy, 1), lerp(f.g, 0));
  }
  advanceHold(now, h) {
    const m = this.measure();
    if (!m.tabs.length) return this.stop();
    const mid = (t) => t.tr.left - m.hr.left + t.tr.width / 2;
    const ref = m.tabs[0].tr;
    const half = (ref.width + ref.height * TAB_REF_RATIO * HOLD_W) / 2;
    const lo = m.ir.left - m.hr.left + half;
    const hi = m.ir.right - m.hr.left - half;
    const x = h.finger - m.hr.left;
    const rubber2 = (d2) => HOLD_EDGE * (1 - 1 / (1 + d2 * 0.4 / HOLD_EDGE));
    const want = x < lo ? lo - rubber2(lo - x) : x > hi ? hi + rubber2(x - hi) : x;
    const dt = Math.min(40, Math.max(1, now - h.last));
    h.last = now;
    h.tau += ((h.free ? HOLD_FOLLOW_MS : GLIDE_MS) - h.tau) * (1 - Math.exp(-dt / 60));
    [h.cx, h.v] = springTo(h.cx, h.v, want, h.tau, dt);
    const cx = h.cx;
    const b = m.tabs.reduce((a, t) => Math.abs(mid(t) - cx) < Math.abs(mid(a) - cx) ? t : a).tr;
    const u = Math.min(1, (now - h.t0) / HOLD_IN_MS);
    const k = u * u * (3 - 2 * u);
    const lerp = (p, q) => p + (q - p) * k;
    const d = stretchOf(h.v);
    const cy = lerp(h.from.cy, b.top - m.hr.top + b.height / 2);
    this.paint(m, { cx, cy }, cx, cy, lerp(h.from.w, b.width + b.height * TAB_REF_RATIO * HOLD_W), lerp(h.from.h, b.height * HOLD_H), 1 + d, 1 - d / 2, lerp(Math.max(this.g0, 0.02), 1));
  }
  // 휴대폰 서랍의 렌즈: 탭 줄보다 높다
  tall() {
    return this.keepH && import_obsidian9.Platform.isPhone;
  }
  // 휴대폰에서 꾹 눌러 끄는 중이거나, 놓은 렌즈가 줄어드는 중
  dragged() {
    return import_obsidian9.Platform.isPhone && this.keepH && (!!this.hold || !!this.dropped);
  }
  // 렌즈 크기에 맞는 굴절 필터 (2px 단위로 묶어 지도 수를 줄인다)
  // shade: 렌즈 안 탭 줄 알약 밖(패널 바탕)이 어둡게 비치는 필터 (렌즈마다 따로, Refractor.filterFor 의 shadeTag)
  filterAt(w, h, look = LENS_TAB, shade = false) {
    const q = (v) => Math.max(4, Math.round(v / 2) * 2);
    if (look === LENS_TAB && !this.keepH) look = LENS_TAB_PC;
    if (shade && !this.shadeTag) this.shadeTag = String(++shadeSeq);
    return this.plugin.refractor.filterFor(q(w), q(h), 42, false, true, this.header.ownerDocument, void 0, void 0, look, void 0, shade ? this.shadeTag : "");
  }
  // 렌즈 안 글자는 탭 줄과 따로 굴절한다 (사용자 요청: 한 굴절로 같이 휘면 가운데 선 방식에서 글자가 옆으로 늘어진다).
  // 원래 탭 글자(.workspace-tab-header-inner)는 숨겨 렌즈 유리가 탭 줄만 떠 오게 하고(렌즈 밖은 outside 가 그린다),
  // 렌즈 자리에 탭 복사본을 렌즈 모양으로 잘라 올려 글자 전용 굴절(LENS_TAB_TEXT)을 건다. 굴절 세기는 렌즈 정도 g 를 따른다
  // 모바일은 글자에 굴절을 걸지 않는다 (사용자 결정): 복사본은 렌즈 위에 그대로 올려 글자가 휘지 않고 또렷하게 보인다.
  // 탭 줄 굴절과 글자 굴절 두 필터가 매 프레임 돌아 보기 전환이 끊겼고, 둘 중 글자 쪽이 더 무거웠다
  // (휴대폰 녹화 측정, 움직이는 동안 프레임 간격 평균: 둘 다 약 19.5ms, 글자 굴절 끔 약 16.8ms, 둘 다 끔 약 15.5ms).
  // 복사본을 아예 빼면 원래 글자가 렌즈(탭 목록 위 층) 아래에 깔려 렌즈 굴절에 같이 휜다
  // bw·bh: 찌그러뜨리기 전 크기 (끄는 동안의 굴절 지도는 이 크기로 고른다)
  textLens(x0, y0, vw, vh, g, m, bw, bh) {
    const tabs = m.tabs.map((x) => x.tab);
    if (!this.refract || g <= 0 || !tabs.length) return this.textOff();
    const hr = m.hr;
    const bend = this.dragged();
    const n = (v2) => v2.toFixed(2);
    const put = (el, k, v2) => {
      if (el.style.getPropertyValue(k) !== v2) el.style.setProperty(k, v2);
    };
    if (!this.textEl || !this.textEl.isConnected) {
      this.textEl = this.header.createDiv({ cls: ["lg-seg-text", INJECTED] });
      this.textInner = this.textEl.createDiv();
      this.textSig = "";
    }
    const bc = this.header.ownerDocument.body.classList;
    const sig = tabs.map((t) => t.getAttribute("aria-label") || t.textContent || "").join("") + `|${bc.contains("lg-tab-names") ? 1 : 0}${bc.contains("lg-tab-noicon") ? 1 : 0}${bc.contains("lg-tab-wide") ? 1 : 0}`;
    this.outside(x0, y0, vw, vh, m, sig);
    const actSig = `lens ${this.lensInk.icon} ${this.lensInk.title}`;
    const pairs = (tab, c) => {
      const src = [tab, ...Array.from(tab.querySelectorAll("*"))];
      const dst = [c, ...Array.from(c.querySelectorAll("*"))];
      return src.map((s2, i) => [s2, dst[i]]).filter(([, d]) => !!d);
    };
    const opacityOf = (s2, cs) => s2.matches(".workspace-tab-header-inner") ? "1" : cs.opacity;
    const copyInk = (tab, c) => {
      c.classList.toggle("is-active", tab.hasClass("is-active"));
      c.classList.remove("mobile-tap");
      for (const [s2, d] of pairs(tab, c)) {
        if (s2.closest("svg") && s2.tagName.toLowerCase() !== "svg") continue;
        const cs = getComputedStyle(s2);
        const ink = s2.closest(".workspace-tab-header-inner-icon") ? this.lensInk.icon : s2.closest(".workspace-tab-header-inner-title") ? this.lensInk.title : "";
        d.style.color = ink || cs.color;
        d.style.opacity = opacityOf(s2, cs);
      }
    };
    if (sig !== this.textSig) {
      this.textSig = sig;
      this.textAct = "";
      this.textInner.empty();
      for (const tab of tabs) {
        const c = tab.cloneNode(true);
        c.classList.remove("mobile-tap");
        pairs(tab, c).forEach(([s2, d], i) => {
          d.style.removeProperty("clip-path");
          if (s2.closest("svg") && s2.tagName.toLowerCase() !== "svg") return;
          const cs = getComputedStyle(s2);
          d.style.color = cs.color;
          d.style.opacity = opacityOf(s2, cs);
          for (const k of i === 0 ? CLONE_BOX : [...CLONE_BOX, ...CLONE_SIZE]) d.style.setProperty(k, cs.getPropertyValue(k));
        });
        this.textInner.appendChild(c);
      }
    }
    if (actSig !== this.textAct) {
      this.textAct = actSig;
      const cl = Array.from(this.textInner.children);
      tabs.forEach((tab, i) => cl[i] && copyInk(tab, cl[i]));
    }
    const clones = Array.from(this.textInner.children);
    m.tabs.forEach((x, i) => clones[i] && this.placeClone(clones[i], x, hr));
    const s = this.textEl.style;
    this.textEl.classList.toggle("lg-seg-text-off", false);
    const dpr = this.header.win.devicePixelRatio || 1;
    const px0 = Math.round(x0 * dpr) / dpr, py0 = Math.round(y0 * dpr) / dpr;
    put(this.textEl, "left", `${n(px0)}px`);
    put(this.textEl, "top", `${n(py0)}px`);
    put(this.textEl, "width", `${n(vw)}px`);
    put(this.textEl, "height", `${n(vh)}px`);
    put(this.textEl, "border-radius", `${n(vh * this.rx)}px / ${n(vh / 2)}px`);
    put(this.textInner, "left", `${(-px0).toFixed(3)}px`);
    put(this.textInner, "top", `${(-py0).toFixed(3)}px`);
    if (bend) {
      const kx = vw / bw, ky = vh / bh;
      put(this.textEl, "left", `${n(x0)}px`);
      put(this.textEl, "top", `${n(y0)}px`);
      put(this.textEl, "width", `${n(bw)}px`);
      put(this.textEl, "height", `${n(bh)}px`);
      put(this.textEl, "border-radius", `${n(bh * this.rx)}px / ${n(bh / 2)}px`);
      put(this.textEl, "transform", `scale(${kx.toFixed(4)}, ${ky.toFixed(4)})`);
      put(this.textInner, "left", "0px");
      put(this.textInner, "top", "0px");
      put(this.textInner, "transform", `scale(${(1 / kx).toFixed(4)}, ${(1 / ky).toFixed(4)}) translate(${(-x0).toFixed(3)}px, ${(-y0).toFixed(3)}px)`);
    } else if (import_obsidian9.Platform.isMobile) {
      if (s.filter) s.removeProperty("filter");
      if (s.transform) {
        s.removeProperty("transform");
        this.textInner.style.removeProperty("transform");
      }
      return;
    }
    const id = bend ? this.filterAt(bw, bh, LENS_TAB_TEXT) : this.filterAt(vw, vh, LENS_TAB_TEXT);
    const f = this.header.ownerDocument.getElementById(id);
    const dm = f && f.querySelector("feDisplacementMap");
    if (dm) {
      if (!dm.getAttribute("data-base")) dm.setAttribute("data-base", dm.getAttribute("scale") || "0");
      const sc = (parseFloat(dm.getAttribute("data-base")) * g).toFixed(2);
      if (dm.getAttribute("scale") !== sc) dm.setAttribute("scale", sc);
    }
    const v = `url(#${id})`;
    if (s.filter !== v) s.filter = v;
  }
  // 탭 복사본 하나를 원래 탭 자리에 맞춘다
  placeClone(c, x, hr) {
    const put = (el, k2, v) => {
      if (el.style.getPropertyValue(k2) !== v) el.style.setProperty(k2, v);
    };
    const tab = x.tab, tr2 = x.tr;
    put(c, "left", `${(tr2.left - hr.left).toFixed(3)}px`);
    put(c, "top", `${(tr2.top - hr.top).toFixed(3)}px`);
    const k = scaleOf(x.ow, tr2);
    put(c, "width", `${(tr2.width / k).toFixed(3)}px`);
    put(c, "height", `${(tr2.height / k).toFixed(3)}px`);
    put(c, "transform", k !== 1 ? `scale(${k.toFixed(4)})` : "");
    const ci = x.tir && c.querySelector(":scope > .workspace-tab-header-inner");
    if (ci) put(ci, "width", `${(x.tir.width / scaleOf(x.tiow, x.tir)).toFixed(3)}px`);
    for (const v of ["--lg-mx", "--lg-my"]) {
      const val = tab.style.getPropertyValue(v);
      if (val) put(c, v, val);
      else if (c.style.getPropertyValue(v)) c.style.removeProperty(v);
    }
  }
  // 렌즈 유리는 가장자리에서 렌즈 밖 화면을 안으로 끌어와 비춘다. 원래 탭이 뒤에 있으면 고르지 않은 색의 기호가 렌즈 테두리에 비쳤다 (사용자 지적).
  // 렌즈가 떠 있는 동안 원래 탭은 숨기고(styles.css .lg-seg-out-on), 렌즈 밖에 보이는 부분은 렌즈보다 위 층의 복사본으로 그린다:
  // 바깥 틀은 탭 줄 알약 모양으로 자르고(스크롤된 탭이 밖으로 나오지 않게), 안쪽 층은 렌즈 자리만 비운다.
  // 복사본은 탭 이름·글자색이 바뀔 때만 다시 만든다 (매번 만들면 계산된 스타일을 읽느라 첫 프레임이 끊긴다)
  outside(x0, y0, vw, vh, m, sig) {
    const n = (v) => v.toFixed(2);
    const pill2 = (x, y, w, h) => {
      const ry = h / 2;
      const rx = Math.min(h * this.rx, w / 2);
      const arc = (ax, ay) => `A${n(rx)} ${n(ry)} 0 0 1 ${n(ax)} ${n(ay)}`;
      return `M${n(x + rx)} ${n(y)}H${n(x + w - rx)}${arc(x + w, y + ry)}${arc(x + w - rx, y + h)}H${n(x + rx)}${arc(x, y + ry)}${arc(x + rx, y)}Z`;
    };
    if (!this.outEl || !this.outEl.isConnected) {
      this.outEl = this.header.createDiv({ cls: ["lg-seg-text", "lg-seg-out", INJECTED] });
      this.outEl.createDiv();
      this.outSig = "";
    }
    const box = this.outEl.firstElementChild;
    const on = this.header.hasClass("lg-seg-out-on");
    if (!on) {
      const plain = m.tabs.find((x) => !x.tab.hasClass("is-active"));
      const ink = (cls) => {
        const e = plain && plain.tab.querySelector(cls);
        return e ? getComputedStyle(e).color : "";
      };
      const inks = [ink(".workspace-tab-header-inner-icon"), ink(".workspace-tab-header-inner-title")];
      const key = `${sig} ${inks.join(" ")}`;
      if (key !== this.outSig) {
        this.outSig = key;
        box.empty();
        for (const x of m.tabs) {
          const c = x.tab.cloneNode(true);
          c.classList.remove("mobile-tap", "is-active");
          const src = [x.tab, ...Array.from(x.tab.querySelectorAll("*"))];
          [c, ...Array.from(c.querySelectorAll("*"))].forEach((d, i) => {
            const s = src[i];
            if (!s || s.closest("svg") && s.tagName.toLowerCase() !== "svg") return;
            const cs = getComputedStyle(s);
            d.style.color = (s.closest(".workspace-tab-header-inner-icon") ? inks[0] : s.closest(".workspace-tab-header-inner-title") ? inks[1] : "") || cs.color;
            const same = plain && x.tab.hasClass("is-active") && ROLES.find((q) => s.matches(q));
            const twin = same && plain.tab.querySelector(same);
            d.style.opacity = twin ? getComputedStyle(twin).opacity : cs.opacity;
            for (const k of i === 0 ? CLONE_BOX : [...CLONE_BOX, ...CLONE_SIZE]) d.style.setProperty(k, cs.getPropertyValue(k));
          });
          box.appendChild(c);
        }
      }
      this.outEl.classList.toggle("lg-seg-text-off", false);
      this.header.addClass("lg-seg-out-on");
    }
    const kids = Array.from(box.children);
    m.tabs.forEach((x, i) => kids[i] && this.placeClone(kids[i], x, m.hr));
    const clip = (el, v) => {
      if (el.style.getPropertyValue("clip-path") !== v) el.style.setProperty("clip-path", v);
    };
    clip(this.outEl, `path("${pill2(m.ir.left - m.hr.left, m.ir.top - m.hr.top, m.ir.width, m.ir.height)}")`);
    clip(box, `path(evenodd, "M-999 -999H9999V9999H-999Z ${pill2(x0, y0, vw, vh)}")`);
  }
  outOff() {
    this.header.removeClass("lg-seg-out-on");
    if (this.outEl) this.outEl.classList.toggle("lg-seg-text-off", true);
  }
  textOff() {
    this.outOff();
    if (this.textEl) this.textEl.classList.toggle("lg-seg-text-off", true);
  }
  // 탭 하나가 지나는 렌즈 크기들의 지도를 쉬는 틈에 미리 굽는다. 처음 탭을 바꿀 때 매 프레임 새 지도를 굽느라 끊기던 것 (측정 확인)
  prebake(tab) {
    if (!this.plugin.refractOn() || !tab || this.plugin.tabPlain(this.header) || this.header.closest(".lg-tab-list, .lg-tab-widget")) return;
    const wait = (this.plugin.coreStartAt || 0) + STARTUP_QUIET_MS - window.performance.now();
    if (wait > 0) {
      window.setTimeout(() => !this.plugin.unloaded && this.prebake(tab), wait);
      return;
    }
    const r = tab.getBoundingClientRect();
    const Hc = this.inner.getBoundingClientRect().height || r.height;
    if (!r.width || !r.height) return;
    const key = `${Math.round(r.width)}x${Math.round(r.height)}x${Math.round(Hc)}`;
    this.baked = this.baked || /* @__PURE__ */ new Set();
    if (this.baked.has(key)) return;
    this.baked.add(key);
    const R = r.height * TAB_REF_RATIO;
    const w1 = r.width + R * (TAB_LENS_W - 1);
    const h1 = this.keepH ? r.height : Hc;
    const hGrow = this.keepH ? r.height * MOBILE_TAB_GROW : Hc * TAB_LENS_H2;
    const h2 = !this.keepH && this.plugin.reduceMotion() ? h1 : hGrow;
    const w2 = r.width + hGrow * TAB_REF_RATIO - R + (this.keepH ? MOBILE_TAB_GROW_FWD : TAB_GROW_FWD);
    const legs = this.tall() ? [[r.width, r.height, r.width + R * HOLD_W, r.height * HOLD_H]] : [[r.width, r.height, w1, h1], [w1, h1, w2, h2], [w2, h2, r.width, r.height]];
    const sizes = [];
    for (const [w0, h0, wa, ha] of legs) for (let k = 0; k <= 1.0001; k += 0.05) sizes.push([w0 + (wa - w0) * k, h0 + (ha - h0) * k]);
    const bent = !import_obsidian9.Platform.isMobile || this.tall() ? sizes : [];
    const texts = bent.map(([w, h]) => [w, h, 1]);
    const bar = this.tall() ? this.inner.getBoundingClientRect() : null;
    const win = this.header.ownerDocument.defaultView || window;
    const ref = this.plugin.refractor;
    const idle = (fn) => win.requestIdleCallback ? win.requestIdleCallback(fn, { timeout: 2e3 }) : win.setTimeout(fn, 50);
    const next = () => idle((dl) => {
      if (this.plugin.unloaded || this.plugin.refractor !== ref) return;
      while ((sizes.length || texts.length) && (!dl || dl.timeRemaining() > 4)) {
        const sz = sizes.shift();
        const [w, h, txt] = sz ? [sz[0], sz[1], 0] : texts.shift();
        try {
          this.filterAt(w, h, txt ? LENS_TAB_TEXT : LENS_TAB, !txt && (!this.keepH || this.tall()));
        } catch (err) {
          console.error("[glass-shelf] prebake", err);
          return;
        }
      }
      if (sizes.length || texts.length) next();
      else if (bar) this.shadeWarm(bar);
    });
    next();
  }
  // 휴대폰 렌즈 그늘 그림(refract.ts shadePic)을 이 탭 줄 크기로 그려 둔다
  shadeWarm(bar) {
    const rx = parseFloat(getComputedStyle(this.header).getPropertyValue("--lg-pill-rx")) || 0.5;
    this.plugin.refractor.shadePic(bar.width, bar.height, Math.min(bar.width / 2, bar.height * rx));
  }
  // 묶음의 탭을 모두 미리 굽는다 (같은 크기는 한 번). 탭이 늘거나 폭이 바뀌면 다시 불러도 된다
  prebakeAll() {
    for (const tab of Array.from(this.inner.querySelectorAll(":scope > .workspace-tab-header"))) this.prebake(tab);
  }
  // 멈추면 원래 선택 표시로 돌린다
  stop() {
    if (this.raf) window.cancelAnimationFrame(this.raf);
    this.raf = null;
    this.cur = null;
    if (this.hold) this.header.removeClass("lg-seg-held");
    this.hold = null;
    this.dropped = null;
    this.glide = null;
    this.shape = null;
    if (this.el) {
      this.el.classList.toggle("lg-seg-on", false);
      this.el.classList.toggle("lg-seg-off", true);
      this.el.style.removeProperty("--lg-g");
    }
    this.header.removeClass("lg-seg-moving");
    this.textOff();
    this.flush();
  }
  step(now) {
    try {
      this.advance(now);
    } catch (err) {
      console.error("[glass-shelf] lens", err);
      this.stop();
    }
  }
  advance(now) {
    if (this.hold && this.el && this.el.isConnected) return this.advanceHold(now, this.hold);
    if (this.dropped && this.el && this.el.isConnected) return this.advanceDrop(now, this.dropped);
    if (this.glide && this.el && this.el.isConnected) return this.advanceGlide(now, this.glide);
    if (!this.el || !this.el.isConnected || !this.from || !this.to) return this.stop();
    const t = now - this.t0;
    const D = this.dur;
    const m = this.measure();
    const tm = this.toTab ? m.tabs.find((x) => x.tab === this.toTab) : void 0;
    const live = tm ? { cx: tm.tr.left - m.hr.left + tm.tr.width / 2, cy: tm.tr.top - m.hr.top + tm.tr.height / 2, w: tm.tr.width, h: tm.tr.height } : this.to;
    const a = Object.assign({}, this.from, { cx: this.from.cx + live.cx - this.to.cx, cy: this.from.cy + live.cy - this.to.cy });
    const b = live;
    const dir = Math.sign(b.cx - a.cx) || 1;
    const lerp = (p, q, k) => p + (q - p) * k;
    const smooth = (x) => x * x * (3 - 2 * x);
    const clamp01 = (x) => Math.min(1, Math.max(0, x));
    const Hc = m.innerH || b.h;
    const R = b.h * TAB_REF_RATIO;
    const w1 = b.w + R * (TAB_LENS_W - 1);
    const h1 = this.keepH ? b.h : Hc;
    const hGrow = this.keepH ? b.h * MOBILE_TAB_GROW : Hc * TAB_LENS_H2;
    const h2 = !this.keepH && this.plugin.reduceMotion() ? h1 : hGrow;
    const tabsEl = this.header.closest(".workspace-tabs");
    const small = !this.keepH && !!tabsEl && !this.plugin.tabWideOf(tabsEl) && this.plugin.settings.tabLabel === "icon";
    const f = small ? TAB_SQUASH_SMALL : 1;
    const SQ = (this.keepH ? MOBILE_TAB_SQUASH : TAB_SQUASH) * f;
    const ST = TAB_STRETCH * f;
    const STH = TAB_STRETCH_H * f;
    const FWD = this.keepH ? MOBILE_TAB_GROW_FWD : TAB_GROW_FWD;
    const w2 = b.w + hGrow * TAB_REF_RATIO - R + FWD;
    const lead = b.cx + dir * b.w / 2 + dir * FWD * (1 - smooth(clamp01((t - D) / TAB_SHRINK_MS)));
    let bw;
    let bh;
    let sx = 1;
    let sy = 1;
    let cx;
    let cy;
    let g;
    const growFrom = Math.max(TAB_LENS_MS, D - TAB_GROW_MS);
    if (t < D) {
      const e = tabTravelEase(clamp01(t / D));
      if (t < TAB_LENS_MS) {
        const k = smooth(t / TAB_LENS_MS);
        bw = lerp(a.w, w1, k);
        bh = lerp(a.h, h1, k);
        g = lerp(this.g0, 1, k);
      } else if (t < growFrom) {
        bw = w1;
        bh = h1;
        g = 1;
      } else {
        const k = smooth((t - growFrom) / Math.max(1, D - growFrom));
        bw = lerp(w1, w2, k);
        bh = lerp(h1, h2, k);
        g = 1;
      }
      cx = lerp(a.cx, lead - dir * w2 / 2, e);
      cy = lerp(a.cy, b.cy, e);
    } else if (t < D + TAB_SHRINK_MS) {
      const x = (t - D) / TAB_SHRINK_MS;
      const k = smooth(x);
      bw = lerp(w2, b.w, k);
      bh = lerp(h2, b.h, k);
      g = 1 - k;
      const sq = SQ * R / bw;
      const st = ST * R / bw;
      if (x < TAB_SQUASH_AT) {
        const q = x / TAB_SQUASH_AT;
        sx = 1 - sq * (1 - Math.pow(1 - q, 2));
      } else if (x < TAB_SQUASH_AT + TAB_SQUASH_HOLD) {
        sx = 1 - sq;
      } else {
        const q = smooth((x - TAB_SQUASH_AT - TAB_SQUASH_HOLD) / (1 - TAB_SQUASH_AT - TAB_SQUASH_HOLD));
        sx = lerp(1 - sq, 1 + st, q);
        sy = 1 - STH * q;
      }
      cx = lead - dir * bw * sx / 2;
      cy = b.cy;
    } else if (t < D + TAB_SHRINK_MS + TAB_RESTORE_MS) {
      const x = (t - D - TAB_SHRINK_MS) / TAB_RESTORE_MS;
      const k = smooth(x);
      bw = b.w;
      bh = b.h;
      g = 0;
      sx = lerp(1 + ST * R / b.w, 1, k);
      sy = lerp(1 - STH, 1, k);
      cx = lead - dir * bw * sx / 2;
      cy = b.cy;
    } else {
      return this.stop();
    }
    this.paint(m, b, cx, cy, bw, bh, sx, sy, g);
  }
  // 한 장면을 그리고 다음 장면을 부른다. b: 기준 자리(여기서 cx·cy 까지는 transform 으로 옮긴다)
  paint(m, b, cx, cy, bw, bh, sx, sy, g) {
    this.cur = { cx, cy, w: bw * sx, h: bh * sy };
    this.g = g;
    this.shape = { cx, cy, bw, bh, sx, sy, g };
    const el = this.el;
    el.style.left = `${(b.cx - bw / 2).toFixed(2)}px`;
    el.style.top = `${(b.cy - bh / 2).toFixed(2)}px`;
    el.style.width = `${bw.toFixed(2)}px`;
    el.style.height = `${bh.toFixed(2)}px`;
    el.style.borderRadius = `${(bh * this.rx).toFixed(2)}px / ${(bh / 2).toFixed(2)}px`;
    el.style.transform = `translate(${(cx - b.cx).toFixed(2)}px, ${(cy - b.cy).toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
    el.classList.toggle("lg-seg-off", false);
    el.classList.toggle("lg-seg-on", true);
    if (el.style.getPropertyValue("--lg-g") !== g.toFixed(3)) el.style.setProperty("--lg-g", g.toFixed(3));
    if (this.refract && g > 0) {
      const shade = !this.keepH || this.tall();
      const id = this.filterAt(bw, bh, LENS_TAB, shade);
      const v = `url(#${id})`;
      if (this.lensEl.style.getPropertyValue("--lg-refract") !== v) this.lensEl.style.setProperty("--lg-refract", v);
      const ir = m.ir, x0 = cx - bw * sx / 2 - (ir.left - m.hr.left), y0 = cy - bh * sy / 2 - (ir.top - m.hr.top);
      if (shade) this.plugin.refractor.shadeAt(this.header.ownerDocument, id, -x0 / sx, -y0 / sy, ir.width / sx, ir.height / sy, ir.height * this.rx / sx, ir);
    }
    this.textLens(cx - bw * sx / 2, cy - bh * sy / 2, bw * sx, bh * sy, g, m, bw, bh);
    this.raf = window.requestAnimationFrame((tt) => this.step(tt));
  }
};

// src/press.ts
var pressMethods = {
  // 설정 창 검색창 굴절 (사용자 요청). 설정 창은 별도 창으로도 떠서 refresh() 가 보지 않으므로 창마다 따로 건다.
  // 이미 걸려 있으면 attach 가 바로 돌아온다
  modalRefract(doc) {
    if (!this.refractOn() || !doc.body) return;
    doc.querySelectorAll(".modal.mod-settings .setting-search-container input").forEach((el) => this.refractor.attach(el, 26, false));
  },
  // 아이콘 버튼의 호버 유리 (사용자 요청): 버튼마다 ::before 를 쓰지 않고, 문서에 둘뿐인 요소(.lg-hover-glass)를 커서가 올라간 버튼 맨 앞에 넣는다.
  // 호버는 한 번에 한 버튼에만 보이므로, 비게 된 ::before 를 알약 링 그림자에 쓴다(테마). 보이고 사라지는 것은 테마의 :hover 규칙이 맡고,
  // 둘을 번갈아 써서 옆 버튼으로 옮겨 갈 때 떠나는 버튼의 유리가 흐려지는 중에 빼앗기지 않게 한다
  hoverGlassInto(el) {
    if (import_obsidian10.Platform.isMobile || !el.matches(HOVER_ICON)) return null;
    const have = el.querySelector(":scope > .lg-hover-glass");
    if (have) return have;
    const doc = el.ownerDocument;
    if (!doc.lgHoverPool) {
      doc.lgHoverPool = [0, 1].map(() => {
        const g2 = newEl(doc, "span");
        g2.className = `lg-hover-glass ${INJECTED}`;
        g2.setAttribute("aria-hidden", "true");
        return g2;
      });
      this.register(() => {
        doc.lgHoverPool?.forEach((g2) => {
          g2.lgGlassMo?.disconnect();
          g2.remove();
        });
        doc.lgHoverPool = void 0;
      });
    }
    const pool = doc.lgHoverPool;
    const g = pool.shift();
    pool.push(g);
    g.lgGlassMo?.disconnect();
    el.prepend(g);
    const win = doc.defaultView || window;
    const mo = new win.MutationObserver((recs) => {
      if (!recs.some((r) => [...r.removedNodes].includes(g))) return;
      const added = recs.flatMap((r) => [...r.addedNodes]).filter((n) => n.nodeName.toLowerCase() === "svg");
      const fresh2 = added[added.length - 1];
      if (!fresh2 || g.parentElement) return;
      const old = el.firstChild;
      if (old && old !== fresh2 && old.nodeName.toLowerCase() === "svg") old.remove();
      el.prepend(g);
    });
    mo.observe(el, { childList: true });
    g.lgGlassMo = mo;
    return g;
  },
  // 단독 원형 버튼: 유리 층이 흰색으로 바뀌며 커졌다가 제자리로
  // 흰색 피크 동안 호버 유리를 거의 투명하게 해 흰 빛이 가려지지 않게 한다
  fadeHover(el, opt) {
    const frames = [
      { offset: 0.2, opacity: 0.08 },
      { offset: 0.55, opacity: 0.08 }
    ];
    const g = el.querySelector(":scope > .lg-hover-glass");
    if (g) return this.holdable(g.animate(frames, opt), [0.2, 0.55]);
    return this.holdable(el.animate(frames, { ...opt, pseudoElement: "::before" }), [0.2, 0.55]);
  },
  // 누름 효과를 알린다. 누르는 중이면(pressHolding) 두 단계로 나눈다(pressSplit): 커지기만 돌려 가장 큰 모습(span, 진행도)에 머물고, 떼면 돌아온다.
  // resume(메뉴 흰 빛)은 효과가 끝나거나 지워질 때 빛 요소를 지우는 구조라 나누지 않고, 가장 밝은 자리에서 멈췄다 떼면 이어 돈다(events-press 의 holdScan).
  // 누르고 있지 않으면(짧은 클릭이 이미 끝남 등) 그대로 둔다. 커지기를 만들었으면 그것을 돌려준다
  holdable(a, span, resume = false) {
    if (!a || !this.pressHolding) return a;
    if (resume) {
      this.pressHoldItems.push({ a, span, resume });
      return a;
    }
    const grow = this.pressSplit(a, span);
    return grow ? grow : a;
  },
  // 두 단계 누름 (사용자 요청: 누르면 커지고 떼기 전까지 그대로): 받은 한 애니메이션을 지우고 '커지기'(처음 ~ 가장 큰 자리 span[0])만 돌려 그 모습에 머문다.
  // 떼면 '돌아오기'(가장 큰 자리 끝 span[1] ~ 끝)를 돌린다. 커지기는 원래보다 빠르게(PRESS_GROW_K), 커지기가 끝나기 전에 뗐으면(짧은 클릭)
  // 커지기가 끝나자마자 곧바로 돌아온다 (사용자 요청). 커지기 애니메이션을 돌려준다. 나눌 수 없는 모양이면 null (받은 애니메이션을 그대로 둔다)
  pressSplit(a, span) {
    const ef = a.effect;
    const target = ef && ef.target;
    if (!ef || !target) return null;
    const t = ef.getTiming();
    const dur = typeof t.duration === "number" ? t.duration : 0;
    if (!dur) return null;
    const strip = (f) => {
      const o = {};
      for (const [k, v] of Object.entries(f)) if (!["offset", "computedOffset", "easing", "composite"].includes(k)) o[k] = v;
      return o;
    };
    const kf = ef.getKeyframes();
    const at = (x) => kf.find((f) => Math.abs((f.offset ?? -1) - x) < 1e-3);
    const peak = at(span[0]);
    if (!peak) return null;
    const pseudo = ef.pseudoElement || void 0;
    const inFrames = kf.filter((f) => (f.offset ?? 0) <= span[0] + 1e-3).map((f) => ({ ...strip(f), offset: Math.min(1, (f.offset ?? 0) / span[0]) }));
    const tail = kf.filter((f) => (f.offset ?? 0) >= span[1] - 1e-3 && (f.offset ?? 0) < 1);
    const outFrames = [{ ...strip(peak), offset: 0 }, ...tail.slice(1).map((f) => ({ ...strip(f), offset: ((f.offset ?? 0) - span[1]) / (1 - span[1]) }))];
    const last = kf[kf.length - 1];
    if (last && (last.offset ?? 0) >= 0.999) outFrames.push({ ...strip(last), offset: 1 });
    a.cancel();
    const grow = target.animate(inFrames, { duration: dur * span[0] * PRESS_GROW_K, easing: EASE.settle, fill: "forwards", pseudoElement: pseudo });
    this.pressHoldItems.push({ a: grow, span, resume: false, out: { target, frames: outFrames, dur: dur * (1 - span[1]), stay: 0, pseudo } });
    return grow;
  },
  // 컴팩트 모드(설정)일 때 단독 버튼: 살짝 커졌다 바로 작아지기만 한다, 빛 없음 (사용자 요청. 아니면 흰색으로 크게 커진다).
  // 누르고 있으면 가장 커진 자리(0.4)에서 멈춘다 (사용자 요청, holdable). pseudo: 유리를 그린 의사 요소 (없으면 요소 자체)
  clickPop(el, pseudo) {
    const r = el.getBoundingClientRect();
    const k = (1 + Math.min(0.08, 4 / Math.max(r.width, r.height, 1))).toFixed(3);
    const opt = { duration: 260, easing: "cubic-bezier(0.3, 0, 0.3, 1)" };
    const peak = { offset: 0.4 };
    if (pseudo) peak.transform = `scale(${k})`;
    else peak.scale = k;
    const pop = this.holdable(el.animate([peak], pseudo ? { ...opt, pseudoElement: pseudo } : opt), [0.4, 0.4]);
    return [null, pop];
  },
  // 누름 효과가 끝나기 전에 다시 누르면: 하던 효과(누름·꾹 누름에서 돌아오기·호버 유리 옅게)를 지우고 지금 모습을 첫 장면으로 돌려준다.
  // 예전엔 앞 효과가 남아 새 효과가 끝난 뒤 앞 효과가 이어 돌아 두 번 재생됐다 (사용자 지적, 태블릿). 하던 효과가 없으면 null
  pressRestart(el, pseudo, props) {
    const own = el.getAnimations({ subtree: true }).filter((a) => {
      if ("transitionProperty" in a || "animationName" in a) return false;
      const ef = a.effect;
      return !!ef && (ef.target === el || !!ef.target && "classList" in ef.target && ef.target.classList.contains("lg-hover-glass"));
    });
    if (!own.length) return null;
    const cs = (el.ownerDocument.defaultView || window).getComputedStyle(el, pseudo);
    const from = { offset: 0 };
    for (const [key, css] of props) from[key] = cs.getPropertyValue(css);
    own.forEach((a) => a.cancel());
    return from;
  },
  // k: 가장 클 때 배율 (기본 PRESS_POP_K)
  pressPop(el, k = PRESS_POP_K) {
    if (this.pressClick) return this.clickPop(el, "::after");
    try {
      const from = this.pressRestart(el, "::after", [["transform", "transform"], ["backgroundColor", "background-color"]]);
      const hover = this.fadeHover(el, { duration: 500, easing: EASE.press });
      const pop = this.holdable(
        el.animate(
          [
            ...from ? [from] : [],
            { offset: 0.34, transform: `scale(${k})`, backgroundColor: PRESS_WHITE, backgroundImage: PRESS_IMG },
            { offset: 0.46, transform: `scale(${k})`, backgroundColor: PRESS_WHITE, backgroundImage: PRESS_IMG }
          ],
          { duration: 500, easing: EASE.press, pseudoElement: "::after" }
        ),
        [0.34, 0.46]
      );
      return [hover, pop];
    } catch (err) {
      console.error("[glass-shelf] pop", err);
      return [];
    }
  },
  // pressPop 과 같은 값인데 유리가 요소 자체에 있는 버튼용. 누를 때 작아지는 transform 과 겹치지 않게 scale 속성으로 건다
  pressPopSelf(el, k = PRESS_POP_K) {
    if (this.pressClick) {
      this.clickPop(el);
      return;
    }
    try {
      this.fadeHover(el, { duration: 500, easing: EASE.press });
      const peak = { scale: String(k), backgroundColor: PRESS_WHITE, backgroundImage: PRESS_IMG };
      this.holdable(el.animate([{ offset: 0.34, ...peak }, { offset: 0.46, ...peak }], { duration: 500, easing: EASE.press }), [0.34, 0.46]);
    } catch (err) {
      console.error("[glass-shelf] pop-self", err);
    }
  },
  // 패널 토글은 누르면 패널과 함께 가려지고 다른 자리의 토글이 나타난다.
  // 누른 버튼이 가려지면, 새로 보이는 같은 쪽 토글이 흰 빛 효과를 같은 진행 시점부터 이어받는다
  handoffPop(el, anims) {
    const doc = el.ownerDocument;
    const win = doc.defaultView || window;
    const t0 = win.performance.now();
    const side = el.closest(".sidebar-toggle-button.mod-left, .lg-panel-toggle-left") ? "left" : "right";
    const sel = side === "left" ? ".sidebar-toggle-button.mod-left .clickable-icon, .lg-panel-toggle-left" : ".sidebar-toggle-button.mod-right .clickable-icon, .lg-panel-toggle:not(.lg-panel-toggle-left)";
    const shown = (n) => n.isConnected && n.getClientRects().length > 0 && !n.closest(".is-sidedock-collapsed");
    let restarts = 0;
    const tick = () => {
      const t = win.performance.now() - t0;
      if (t > 500) return;
      if (shown(el)) {
        if (restarts < 3 && t > 30 && win.getComputedStyle(el, "::after").transform === "none") {
          restarts++;
          anims.forEach((a) => a && a.cancel());
          anims = this.pressPop(el);
          anims.forEach((a) => a && (a.currentTime = t));
        }
        return win.requestAnimationFrame(tick);
      }
      const next = els(doc.querySelectorAll(sel)).find((n) => n !== el && shown(n));
      if (!next) return win.requestAnimationFrame(tick);
      anims.forEach((a) => a && a.cancel());
      if (next.closest(".workspace-ribbon")) return;
      this.pressPop(next).forEach((a) => a && (a.currentTime = t));
    };
    win.requestAnimationFrame(tick);
  },
  // 누른 버튼이 든 컨테이너 알약이 통째로 커졌다가 돌아온다 (알약이 클수록 조금만)
  pressScale(el) {
    try {
      const pill2 = el.closest(PRESS_PILL);
      if (!pill2) return;
      if (this.pressClick) return;
      if (el.matches(".workspace-tab-header") && el.closest(".lg-tab-list")) return;
      const r = pill2.getBoundingClientRect();
      const tab = el.matches(".workspace-tab-header") && !this.tabPlain(el);
      const group = pill2.matches(PRESS_GROUP);
      const k = 1 + Math.min(0.2, 16 / Math.max(r.width, r.height, 1)) * (tab ? TAB_PRESS_K : group ? GROUP_PRESS_K : 1);
      const opt = { duration: 470, easing: EASE.press };
      this.holdable(pill2.animate([{ offset: 0.34, scale: k.toFixed(3) }, { offset: 0.46, scale: k.toFixed(3) }], opt), [0.34, 0.46]);
      if (tab) return;
      this.fadeHover(el, opt);
    } catch (err) {
      console.error("[glass-shelf] scale", err);
    }
  },
  // 알약 버튼 하나를 누름: 크기에 맞춰 조금 커지고(최대 20%, 16px 만큼) 가장 클 때 하얘졌다 돌아온다
  pressPill(btn) {
    if (this.pressClick) {
      this.clickPop(btn);
      return;
    }
    try {
      const r = btn.getBoundingClientRect();
      const k = (1 + Math.min(0.2, 16 / Math.max(r.width, r.height, 1))).toFixed(3);
      const peak = { scale: k, backgroundColor: PRESS_WHITE, backgroundImage: PRESS_IMG };
      this.holdable(btn.animate([{ offset: 0.34, ...peak }, { offset: 0.46, ...peak }], { duration: 470, easing: EASE.press }), [0.34, 0.46]);
    } catch (err) {
      console.error("[glass-shelf] press-pill", err);
    }
  },
  // 모바일: 누른 곳이 원형 버튼이면 버튼을, 알약 안 버튼이면 알약을 통째로 키우고 가장 클 때 하얗게 한다. 효과를 걸었으면 true
  pressMobile(t, e) {
    try {
      let el = t.closest(MOBILE_PRESS_POP);
      if (this.pressClick) {
        if (el && !el.matches(".modal-setting-back-button")) {
          this.clickPop(el);
          return true;
        }
        if (!el && t.closest(MOBILE_PRESS_BTN)) return true;
      }
      let k = PRESS_POP_K;
      let white = true;
      let dur = 500;
      if (!el) {
        const btn = t.closest(MOBILE_PRESS_BTN);
        el = btn && btn.closest(MOBILE_PRESS_PILL);
        if (!el && btn) {
          const pill2 = btn.closest(PRESS_PILL);
          if (pill2 && !pill2.matches(".workspace-tab-header-container-inner")) {
            this.pressScale(btn);
            this.pressRipple(btn, e);
            return true;
          }
        }
        if (!el) return false;
        const still = import_obsidian10.Platform.isPhone && el.matches(".workspace-drawer-tab-options-list");
        if (still && !this.tabPlain(el)) return true;
        const r = el.getBoundingClientRect();
        k = still ? 1 : 1 + Math.min(0.2, 16 / Math.max(r.width, r.height, 1));
        white = !el.matches(".workspace-drawer-tab-options-list") || this.tabPlain(el);
        dur = 470;
      }
      if (el.matches(".modal-setting-back-button")) {
        this.backGhost(el, k);
        return true;
      }
      const peak = { scale: k.toFixed(3) };
      if (white) Object.assign(peak, { backgroundColor: PRESS_WHITE, backgroundImage: PRESS_IMG });
      const from = this.pressRestart(el, void 0, white ? [["scale", "scale"], ["backgroundColor", "background-color"]] : [["scale", "scale"]]);
      this.holdable(
        el.animate([...from ? [from] : [], Object.assign({ offset: 0.34 }, peak), Object.assign({ offset: 0.46 }, peak)], {
          duration: dur,
          easing: EASE.press
        }),
        [0.34, 0.46]
      );
      return true;
    } catch (err) {
      console.error("[glass-shelf] press-mobile", err);
      return false;
    }
  },
  // 설정 창 뒤로 버튼: 누르면 Obsidian 이 목록으로 돌아가며 버튼을 바로 숨겨, 누름 효과가 중간에 뚝 끊기고 사라졌다 (사용자 지적).
  // 누르는 순간 그 자리에 같은 모양의 사본을 띄워 커지며 흐려지게 하고(사용자 요청), 원래 버튼은 그동안 투명하게 둔다.
  // 버튼이 숨지 않고 남아 있으면(누름이 취소되는 등) 0.6초 뒤 다시 보인다
  backGhost(el, k) {
    const doc = el.ownerDocument;
    const win = doc.defaultView || window;
    const r = el.getBoundingClientRect();
    const g = el.cloneNode(true);
    g.removeAttribute("id");
    g.classList.add("lg-back-ghost");
    g.setCssProps({ "--lg-gx": `${r.left}px`, "--lg-gy": `${r.top}px`, "--lg-gw": `${r.width}px`, "--lg-gh": `${r.height}px` });
    doc.body.appendChild(g);
    el.classList.add("lg-back-hidden");
    g.animate([{ scale: "1", opacity: 1 }, { scale: Number(k).toFixed(3), opacity: 0 }], { duration: 260, easing: "cubic-bezier(0.2, 0, 0.2, 1)", fill: "forwards" }).onfinish = () => g.remove();
    win.setTimeout(() => {
      g.remove();
      el.classList.remove("lg-back-hidden");
    }, 600);
  },
  // 검색 탭 검색창: 안의 내용까지 통째로 커졌다 돌아오고, 누른 자리 근처만 하얘진다
  pressField(el, e) {
    try {
      const r = el.getBoundingClientRect();
      const k = 1.02;
      const opt = { duration: 470, easing: EASE.press };
      this.holdable(el.animate([{ offset: 0.34, scale: k.toFixed(3) }, { offset: 0.46, scale: k.toFixed(3) }], opt), [0.34, 0.46]);
      el.lgPress = { t: performance.now(), k, opt };
      this.pressRipple(el, e, r.height * 4.5, "lg-ripple-field");
    } catch (err) {
      console.error("[glass-shelf] field", err);
    }
  },
  // 알약 안 버튼: 누른 자리에서 흰 그라데이션이 퍼지며 사라진다
  // size: 흰 빛 지름 (없으면 알약 높이 × RIPPLE_K), cls: 덧붙일 클래스,
  // hold: 지름을 줘도 가장 밝은 채로 퍼지는 구간을 둔다, from: 처음 크기(지름 대비, 기본 0)
  pressRipple(btn, e, size, cls, hold = false, from = 0) {
    if (this.pressClick && !cls) return;
    const el = btn.closest(PRESS_PILL) || btn;
    const doc = el.ownerDocument;
    const r = el.getBoundingClientRect();
    const d = size || r.height * RIPPLE_K;
    const wrap = newEl(doc, "span");
    wrap.className = cls ? `lg-ripple ${cls}` : "lg-ripple";
    const dot = newEl(doc, "span");
    dot.className = "lg-ripple-dot";
    let cx = e.clientX;
    let cy = e.clientY;
    if ((!size || hold) && btn !== el) {
      const b = btn.getBoundingClientRect();
      cx = b.left + b.width / 2;
      cy = b.top + b.height / 2;
    }
    dot.style.left = `${cx - r.left}px`;
    dot.style.top = `${cy - r.top}px`;
    dot.style.width = dot.style.height = `${d}px`;
    wrap.appendChild(dot);
    el.prepend(wrap);
    const frames = size && !hold ? [
      { transform: "translate(-50%, -50%) scale(0)", opacity: 1 },
      { transform: "translate(-50%, -50%) scale(1)", opacity: 0 }
    ] : [
      { offset: 0, transform: `translate(-50%, -50%) scale(${from})`, opacity: 1 },
      { offset: RIPPLE_HOLD, opacity: 1 },
      { offset: 1, transform: "translate(-50%, -50%) scale(1)", opacity: 0 }
    ];
    const anim = dot.animate(frames, { duration: 640, easing: EASE.burst });
    if (cls && cls.split(" ").includes("lg-ripple-menu")) this.holdable(anim, [RIPPLE_HOLD, RIPPLE_HOLD], true);
    const win = doc.defaultView || window;
    const keep = new win.MutationObserver(() => {
      if (!wrap.isConnected) el.prepend(wrap);
    });
    keep.observe(el, { childList: true });
    const done = () => {
      keep.disconnect();
      wrap.remove();
    };
    anim.onfinish = done;
    anim.oncancel = done;
  },
  // 할 일 체크박스 애니메이션. elapsed 는 이미 지난 시간(ms): 체크박스가 새로 그려져 바뀐 경우 이어서 재생한다.
  // 사용자가 보낸 iPadOS 영상(60fps로 잘라 봄)을 따라 했다:
  // - 켤 때: 노란 원이 80ms 동안 나타나며 호버 유리를 덮어(유리는 80ms 에 사라짐) 유리가 노랗게 물드는 것처럼 보이고,
  //   이어서 체크가 왼쪽부터 180ms 동안 그려진다(--lg-task-wipe). 체크된 호버면 그 사이 원이 커지고 빛난다(CSS, 80ms 뒤 시작)
  // - 끌 때: 노란 원(체크)이 40ms 만에 사라지고, 노란 링이 160ms 동안 사라진다(호버 중이면 투명, 아니면 회색 링으로).
  //   링이 사라지기 시작할 때 호버 유리가 함께 나타난다 (CSS: .lg-task-hold 동안 호버 유리를 숨긴다)
  // - 링 모양(설정): 켤 때 링이 색으로 바뀌며 안쪽 원이 가운데서 커져 나온다
  // 링 색(--lg-task-ring) CSS 전환은 애니메이션 동안 끈다 (전환이 애니메이션보다 우선이라).
  // 모든 애니메이션은 끝 상태로 멈춰 있다가, 다 끝나면 한 번에 걷어 낸다
  animateTask(cb, on, elapsed, hov) {
    const win = cb.ownerDocument.defaultView || window;
    const ring = cb.ownerDocument.body.classList.contains("lg-task-ring") || !!cb.closest(".kanban-plugin, .kanban-plugin__drag-container");
    if (cb.lgTaskAnims) for (const a of cb.lgTaskAnims) a.cancel();
    cb.classList.add("lg-task-anim");
    const hovered = hov != null ? hov : cb.matches(":hover");
    const cs = win.getComputedStyle(cb);
    const color = cs.getPropertyValue("--lg-task-color").trim();
    const border = cs.getPropertyValue("--lg-task-border").trim();
    const bare = hovered ? "transparent" : border;
    const ringAnim = (frames, opt) => cb.animate(frames.map((c) => typeof c === "string" ? { "--lg-task-ring": c } : { "--lg-task-ring": c.c, offset: c.o }), opt);
    const anims = [];
    if (on && !ring) {
      anims.push(
        cb.animate([{ opacity: 0 }, { opacity: 1 }], { pseudoElement: "::after", duration: 80, easing: "ease-out" }),
        ringAnim([bare, color], { duration: 80, easing: "ease-out" }),
        // 체크 선이 있는 가로 범위(둥근 끝 포함 약 24% ~ 74%)를 왼쪽에서 오른쪽으로
        cb.animate([{ "--lg-task-wipe": "24%" }, { "--lg-task-wipe": "74%" }], { duration: 180, delay: 80, easing: "cubic-bezier(0.4, 0, 0.3, 1)" })
      );
    } else if (on) {
      anims.push(
        ringAnim([bare, color], { duration: 200, easing: "ease-out" }),
        cb.animate(
          [
            { opacity: 1, transform: "scale(0)" },
            { opacity: 1, transform: "scale(1)" }
          ],
          { pseudoElement: "::after", duration: 240, easing: "cubic-bezier(0.2, 0, 0.2, 1)" }
        )
      );
    } else {
      const out = 40;
      const fade = 160;
      anims.push(
        cb.animate([{ opacity: 1 }, { opacity: 0 }], { pseudoElement: "::after", duration: out, easing: "linear" }),
        ringAnim([color, { c: color, o: out / (out + fade) }, bare], { duration: out + fade, easing: "linear" })
      );
      if (hovered) {
        cb.classList.add("lg-task-hold");
        win.setTimeout(() => cb.classList.remove("lg-task-hold"), Math.max(0, out - (elapsed || 0)));
      }
    }
    for (const a of anims) {
      a.effect.updateTiming({ fill: "both" });
      if (elapsed > 0) a.currentTime = elapsed;
    }
    cb.lgTaskAnims = anims;
    Promise.all(anims.map((a) => a.finished)).then(() => {
      if (cb.lgTaskAnims !== anims) return;
      cb.lgTaskAnims = null;
      cb.classList.remove("lg-task-anim");
      for (const a of anims) a.cancel();
    }).catch(() => {
    });
  },
  // 토글 손잡이 애니메이션: 탭 렌즈와 같은 곡선으로 이동하며 가운데서 통통한 유리 렌즈가 된다
  animateToggle(c) {
    const doc = c.ownerDocument;
    const win = doc.defaultView || window;
    const cs = win.getComputedStyle(c);
    const W = c.clientWidth;
    const H = c.getBoundingClientRect().height;
    const pad = tgPad(cs, win);
    const tw = parseFloat(cs.getPropertyValue("--lg-tg-thumb")) || 34;
    const th = H - pad * 2;
    const on = c.classList.contains("is-enabled");
    const xOff = pad;
    const xOn = W - tw - pad;
    const x0 = on ? xOff : xOn;
    const x1 = on ? xOn : xOff;
    const KX = parseFloat(cs.getPropertyValue("--lg-tg-kx")) || 1;
    const KY = parseFloat(cs.getPropertyValue("--lg-tg-ky")) || 1;
    const RX = parseFloat(cs.getPropertyValue("--lg-pill-rx")) || 0.5;
    const fill = cs.getPropertyValue("--lg-lens-bg").trim() || "transparent";
    const sheen = "none";
    const lensShadow = cs.getPropertyValue("--lg-lens-shadow").trim();
    let backdrop = "brightness(1.06)";
    if (this.refractOn()) {
      const id = this.refractor.filterFor(Math.round(tw * KX), Math.round((th + LENS_TG_TALL) * KY), 42, false, true, doc, void 0, void 0, LENS_TOGGLE);
      backdrop = `url(#${id}) ${backdrop}`;
    }
    const frames = [];
    const N = 24;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const m = lensMotion(u, 0.35);
      const x = x0 + (x1 - x0) * m.ease;
      const puff = 1 + 0.5 * m.g;
      const sx = puff * (1 + m.d);
      const g = m.g;
      const sy = puff * (1 - m.d * 0.7) * (import_obsidian10.Platform.isMobile ? (th + LENS_TG_TALL * g) / th : 1);
      frames.push({
        offset: u,
        // 렌즈가 되면 위아래로 실제 높이를 조금 더 키운다. 모서리 반지름은 원래 알약 그대로 고정해서(곡률 유지)
        // 키운 만큼 아주 살짝 각져 보인다
        height: `${((th + LENS_TG_TALL * g) * KY).toFixed(2)}px`,
        top: `${(pad + th / 2 - (th + LENS_TG_TALL * g) * KY / 2).toFixed(2)}px`,
        borderRadius: `${(th * RX * KX).toFixed(2)}px / ${(th / 2 * KY).toFixed(2)}px`,
        transform: `translateX(${(x + tw * (1 - KX) / 2).toFixed(2)}px) scale(${(sx / KX).toFixed(4)}, ${(sy / KY).toFixed(4)})`,
        // 손잡이의 흰 채움은 렌즈 정도(g)보다 빨리 알약 채움으로 바뀐다 (g 가 절반쯤 오르면 이미 알약 채움)
        backgroundColor: `color-mix(in srgb, #fff ${((1 - Math.min(1, g * LENS_CLEAR_K)) * 100).toFixed(1)}%, ${fill})`,
        boxShadow: lensShadow ? lensShadow.replace(/\/\s*([\d.]+)\s*\)/g, (m2, v) => `/ ${(parseFloat(v) * g).toFixed(3)})`) : "none",
        backgroundImage: sheen,
        backdropFilter: backdrop,
        webkitBackdropFilter: backdrop
      });
    }
    if (import_obsidian10.Platform.isMobile) for (const f of frames) {
      delete f.height;
      delete f.top;
    }
    if (import_obsidian10.Platform.isMobile) for (const f of frames) delete f.boxShadow;
    const anim = c.animate(frames, { duration: 320, easing: "linear", pseudoElement: "::after" });
    const done = () => c.classList.remove("lg-tg-anim");
    anim.onfinish = done;
    anim.oncancel = done;
  },
  // 슬라이더 렌즈: 누르는 동안 손잡이를 숨기고 그 자리에 토글 렌즈와 같은 유리 렌즈를 띄운다.
  // 손잡이(::-webkit-slider-thumb)에는 backdrop-filter 굴절이 먹지 않아서 문서에 따로 띄운다.
  // 상자는 K 배 크게 그리고 줄여 보인다 (작게 그린 것을 키우면 테두리가 뿌옇다). 값이 바뀌면 syncSlider 가 place 를 부른다
  sliderLens(el) {
    if (el.lgLens) return;
    const doc = el.ownerDocument;
    const win = doc.defaultView || window;
    const cs = win.getComputedStyle(el);
    const tw = parseFloat(cs.getPropertyValue("--lg-sl-tw")) || 26;
    const th = parseFloat(cs.getPropertyValue("--lg-sl-th")) || 16;
    const K = parseFloat(cs.getPropertyValue("--lg-tg-k")) || 1;
    const w = Math.round(tw * K);
    const h = Math.round(th * K);
    const lens = newEl(doc, "div");
    lens.className = "lg-sl-lens " + INJECTED;
    lens.style.width = `${w}px`;
    lens.style.height = `${h}px`;
    const rx = parseFloat(cs.getPropertyValue("--lg-pill-rx")) || 0.5;
    lens.style.borderRadius = `${(h * rx).toFixed(2)}px / ${(h / 2).toFixed(2)}px`;
    let backdrop = "brightness(1.06)";
    if (this.refractOn()) backdrop = `url(#${this.refractor.filterFor(w, h, 42, false, true, doc, void 0, void 0, LENS_SLIDER)}) ${backdrop}`;
    lens.style.backdropFilter = backdrop;
    lens.style.setProperty("-webkit-backdrop-filter", backdrop);
    const visW = w * (1.32 / K);
    const squash = { x: null, t: 0, v: 0, dir: 1, k: 0, k0: 0, stop: 0, raf: 0, anchor: 0 };
    const squashTick = () => {
      const now = win.performance.now();
      const moving = Math.abs(squash.v) > SL_SQUASH_MOVING && now - squash.t < SL_STOP_MS;
      if (moving) {
        squash.dir = Math.sign(squash.v) || squash.dir;
        squash.k += (SL_SQUASH - squash.k) * 0.2;
        squash.stop = 0;
        squash.anchor += (0 - squash.anchor) * 0.2;
      } else {
        if (!squash.stop) {
          squash.stop = now;
          squash.k0 = squash.k;
        }
        squash.anchor += (1 - squash.anchor) * 0.22;
        const t = (now - squash.stop) / 1e3;
        if (t < SL_STOP_IN_S) {
          squash.k = squash.k0 + (-SL_STOP_MIN - squash.k0) * (t / SL_STOP_IN_S);
        } else {
          const u = (t - SL_STOP_IN_S) / SL_SETTLE_S;
          squash.k = -SL_STOP_MIN * (1 + u) * Math.exp(-u);
        }
      }
      const k = squash.k;
      lens.style.scale = `${(1 + k).toFixed(4)} ${(1 - k * (k < 0 ? SL_SQUASH_Y_STOP : SL_SQUASH_Y)).toFixed(4)}`;
      lens.style.translate = `${(-squash.dir * k * visW * squash.anchor / 2).toFixed(2)}px 0`;
      if (moving || !squash.stop || Math.abs(k) > 1e-3 || now - squash.stop < SL_STOP_IN_S * 1e3) squash.raf = win.requestAnimationFrame(squashTick);
      else {
        squash.raf = 0;
        squash.k = 0;
        squash.k0 = 0;
        squash.stop = 0;
        squash.anchor = 0;
        lens.style.removeProperty("scale");
        lens.style.removeProperty("translate");
      }
    };
    const place = () => {
      const r = el.getBoundingClientRect();
      const n = parseFloat(el.style.getPropertyValue("--lg-sl-n")) || 0;
      const x = r.left + tw / 2 + (r.width - tw) * n - w / 2;
      const now = win.performance.now();
      if (squash.x != null && now > squash.t) squash.v = (x - squash.x) / (now - squash.t);
      squash.x = x;
      squash.t = now;
      if (!squash.raf && squash.v) squash.raf = win.requestAnimationFrame(squashTick);
      lens.style.left = `${x.toFixed(2)}px`;
      lens.style.top = `${(r.top + r.height / 2 - h / 2).toFixed(2)}px`;
    };
    const parts = win.getComputedStyle(doc.body).getPropertyValue("--lg-lens-shadow").trim().split(/,(?![^(]*\))/);
    const last = parts.length - 1;
    if (last >= 0) parts[last] = parts[last].replace(/\/\s*([\d.]+)\s*\)/, (m, a) => `/ ${(parseFloat(a) * SL_SHADOW_A).toFixed(3)})`);
    const lightShadow = parts.join(",") || "var(--lg-lens-shadow)";
    place();
    doc.body.appendChild(lens);
    el.classList.add("lg-sl-pressed");
    const anim = lens.animate(
      [
        { transform: `scale(${(1 / K).toFixed(4)})`, backgroundColor: "#fff", boxShadow: "none" },
        { transform: `scale(${(1.32 / K).toFixed(4)})`, backgroundColor: "var(--lg-lens-bg)", boxShadow: lightShadow }
      ],
      { duration: 220, easing: "cubic-bezier(0.3, 0.7, 0.2, 1)", fill: "forwards" }
    );
    const state = { place };
    el.lgLens = state;
    const release = () => {
      win.removeEventListener("pointerup", release, true);
      win.removeEventListener("pointercancel", release, true);
      if (this.pendingRelease) this.pendingRelease.delete(state.off);
      anim.onfinish = () => {
        if (squash.raf) win.cancelAnimationFrame(squash.raf);
        lens.remove();
        el.classList.add("lg-sl-settle");
        el.classList.remove("lg-sl-pressed");
        win.requestAnimationFrame(() => win.requestAnimationFrame(() => el.classList.remove("lg-sl-settle")));
        if (el.lgLens === state) el.lgLens = null;
      };
      anim.reverse();
    };
    win.addEventListener("pointerup", release, true);
    win.addEventListener("pointercancel", release, true);
    const off = () => {
      win.removeEventListener("pointerup", release, true);
      win.removeEventListener("pointercancel", release, true);
    };
    state.off = off;
    (this.pendingRelease || (this.pendingRelease = /* @__PURE__ */ new Set())).add(off);
  },
  // 호버 유리의 모양(아이콘은 높이만 한 원, 글자는 요소 크기)에 맞춘 굴절 필터
  // 굴절: 설정이 켜져 있고 이 기기가 쓸 수 있을 때
  refractOn() {
    return !!this.settings.refraction && CAN_REFRACT;
  },
  // 새로 만든 유리 요소에 굴절을 바로 건다 (새로 맞추기 refresh 를 기다리지 않는다). 위젯 카드를 넘기는 동안은 새로 맞추기를 끝난 뒤로 미뤄,
  // 그사이 새 보기의 버튼이 굴절 없이 나타났다가 넘기기가 끝나야 붙었다 (사용자 지적). 같은 크기 지도는 이미 있어 바로 걸린다
  refractNow(el) {
    if (!this.refractOn()) return;
    for (const [sel, strength] of import_obsidian10.Platform.isMobile ? REFRACT_TARGETS.concat(REFRACT_TARGETS_MOBILE) : REFRACT_TARGETS) {
      if (!el.matches(sel)) continue;
      this.refractor.attach(el, strength, false);
      return;
    }
  },
  // 창 제어 알약(작게 모드): 크기가 바뀐 뒤에 굴절을 다시 구우면 커지는 동안 굴절이 없다가 다 커진 뒤에 생긴다.
  // 그래서 큰 크기·작은 크기 두 지도를 정해진 크기로 걸어 두고, 커서가 들어오는 순간 큰 지도로, 다 줄어든 뒤 작은 지도로 바꾼다.
  // 크기는 테마 변수(--lg-wc-w, --lg-pill-h, --lg-wc-k)를 임시 요소로 재서 얻는다
  wcRefract(doc, big) {
    const el = doc.querySelector(".titlebar-button-container.mod-right");
    if (!el || !this.refractOn()) return;
    if (!doc.body.classList.contains("lg-wc-compact")) {
      this.refractor.attach(el, 26, false);
      return;
    }
    if (!doc.lgWcSizes) {
      const probe = doc.body.createDiv();
      probe.classList.add("lg-wc-probe");
      const W = probe.offsetWidth, H = probe.offsetHeight;
      probe.classList.add("lg-wc-probe-k");
      const w = probe.offsetWidth, h = probe.offsetHeight;
      probe.remove();
      if (!(W > 4 && H > 4 && w > 4 && h > 4)) return;
      doc.lgWcSizes = { W, H, w, h };
    }
    const s = doc.lgWcSizes;
    if (big) this.refractor.attach(el, 26, false, s.W, s.H);
    else this.refractor.attach(el, 26, false, s.w, s.h);
  },
  refractHover(el) {
    if (!this.refractOn()) return;
    const win = el.ownerDocument.defaultView || window;
    const g = this.hoverGlassInto(el);
    const cs = g ? win.getComputedStyle(g) : win.getComputedStyle(el, "::before");
    const w = Math.round(parseFloat(cs.width));
    const h = Math.round(parseFloat(cs.height));
    if (!(w >= 4 && h >= 4)) return;
    const id = this.refractor.filterFor(w, h, HOVER_REFRACT.strength, false, false, el.ownerDocument, HOVER_REFRACT.bezel, HOVER_REFRACT.spread, void 0, HOVER_REFRACT.bezelMax);
    el.style.setProperty("--lg-refract-h", `url(#${id})`);
  }
};

// src/kanban.ts
var kanbanMethods = {
  // ---------- Kanban 연동 (테마 Kanban 절과 짝) ----------
  setupKanban(view) {
    const root = view && view.containerEl;
    if (!root || !root.isConnected) return;
    const acts = root.querySelector(":scope > .view-header .view-actions");
    if (acts) {
      this.groupKanbanActions(acts);
      if (!this.kbWatched.has(acts)) {
        const win = acts.ownerDocument.defaultView || window;
        const obs = new win.MutationObserver(() => this.groupKanbanActions(acts));
        obs.observe(acts, { childList: true });
        this.kbWatched.add(acts);
        this.observers.push(obs);
      }
    }
    const content = view.contentEl;
    if (content && !this.kbWatched.has(content)) {
      const win = content.ownerDocument.defaultView || window;
      const watch = new win.MutationObserver(() => this.setupKanban(view));
      watch.observe(content, { childList: true });
      this.kbWatched.add(content);
      this.observers.push(watch);
    }
    const board = root.querySelector(".kanban-plugin");
    if (board && !this.kbWatched.has(board)) {
      const win = board.ownerDocument.defaultView || window;
      const obs = new win.MutationObserver(() => this.kanbanSearch(root, board));
      obs.observe(board, { childList: true });
      this.kbWatched.add(board);
      this.observers.push(obs);
      this.kanbanSearch(root, board);
      const formObs = new win.MutationObserver((ms) => {
        this.kanbanFormBack(board);
        this.kanbanLaneForm(root, ms);
      });
      formObs.observe(board, { childList: true, subtree: true });
      this.observers.push(formObs);
    }
  },
  // 세 버튼을 알약(.lg-kb-group) 하나로 묶는다. 버튼은 원래 것을 그대로 옮겨 Kanban 동작이 그대로다.
  // 이미 묶여 있으면 아무것도 옮기지 않는다 (옮기면 지켜보기가 다시 불려 끝없이 돈다)
  groupKanbanActions(acts) {
    const all = els(acts.querySelectorAll(".view-action"));
    const btns = KB_GROUP_ICONS.map((ic) => all.find((b) => b.querySelector("svg." + ic))).filter(Boolean);
    let g = acts.querySelector(":scope > .lg-kb-group");
    if (!btns.length) {
      if (g) g.remove();
    } else {
      if (!g) g = createDiv({ cls: ["lg-kb-group", INJECTED] });
      if (btns[0].parentElement === acts) acts.insertBefore(g, btns[0]);
      else if (g.parentElement !== acts) acts.prepend(g);
      const kids = els(g.children);
      if (kids.length !== btns.length || kids.some((c, i) => c !== btns[i])) btns.forEach((b) => g.appendChild(b));
    }
    const search = all.find((b) => b.querySelector("svg.lucide-search"));
    if (search) search.classList.add("lg-kb-search-btn");
  },
  // 검색: 검색 버튼이 왼쪽으로 넓어지며 알약이 되고, 그 안에 Kanban 검색 칸이 놓인다 (사용자 요청).
  // 검색 칸은 Kanban 이 보드 맨 위에 그리는 것을 그대로 쓰고, 자리만 넓어진 버튼 위로 옮긴다(테마: .lg-kb-searching).
  // 버튼은 오른쪽 끝이 고정된 채 넓어지므로(뒤의 버튼들은 제자리) 오른쪽 끝·위 끝만 알려 준다
  kanbanSearch(root, board) {
    const sw = board.querySelector(":scope > .kanban-plugin__search-wrapper");
    const btn = root.querySelector(".view-actions .lg-kb-search-btn");
    const on = !!(sw && btn);
    root.classList.toggle("lg-kb-searching", on);
    if (!on) return;
    const op = sw.offsetParent || root;
    const pr = op.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    sw.style.setProperty("--lg-kb-top", `${br.top - pr.top}px`);
    sw.style.setProperty("--lg-kb-right", `${pr.right - br.right}px`);
  },
  // ---------- Bases (테마 Bases 절과 짝) ----------
  // 검색 버튼은 칸반 검색과 같은 클래스(.lg-kb-search-btn, 보기에 .lg-kb-searching)를 써서 같은 넓어짐·누름 효과를 받는다 (사용자 요청).
  // Obsidian 은 검색 줄(.bases-search-row)을 툴바 아래 보기 내용 맨 위에 그린다. 켜져 있는 동안 그 줄을 넓어진 버튼 위로 옮긴다(테마)
  setupBases(view) {
    const root = view && view.containerEl;
    const content = view && view.contentEl;
    if (!root || !root.isConnected || !content) return;
    const btn = content.querySelector(".bases-toolbar-search > .text-icon-button");
    if (btn && !btn.classList.contains("lg-kb-search-btn")) btn.classList.add("lg-kb-search-btn");
    const win = content.ownerDocument.defaultView || window;
    if (!this.kbWatched.has(content)) {
      const watch = new win.MutationObserver(() => this.setupBases(view));
      watch.observe(content, { childList: true });
      this.kbWatched.add(content);
      this.observers.push(watch);
    }
    const row = content.querySelector(":scope > .bases-search-row");
    if (row && !this.kbWatched.has(row)) {
      const obs = new win.MutationObserver(() => this.basesSearch(root, content));
      obs.observe(row, { attributes: true, attributeFilter: ["style", "class"] });
      this.kbWatched.add(row);
      this.observers.push(obs);
    }
    if (btn && !this.kbWatched.has(btn)) {
      const obs = new win.MutationObserver(() => this.basesSearch(root, content));
      obs.observe(btn, { attributes: true, attributeFilter: ["class"] });
      this.kbWatched.add(btn);
      this.observers.push(obs);
    }
    const bar = content.querySelector(".bases-toolbar");
    if (bar && !bar.lgSearchRo) {
      bar.lgSearchRo = new win.ResizeObserver(() => this.basesSearch(root, content));
      bar.lgSearchRo.observe(bar);
      this.observers.push(bar.lgSearchRo);
    }
    if (bar && !this.kbWatched.has(bar)) {
      const obs = new win.MutationObserver(() => this.basesGroupMark(view));
      obs.observe(bar, { childList: true, subtree: true, characterData: true });
      this.kbWatched.add(bar);
      this.observers.push(obs);
    }
    this.basesGroupMark(view);
    this.basesSearch(root, content);
  },
  // 지금 보기에 그룹이 걸려 있으면 그룹 버튼에 .lg-on (테마: 강조색). Obsidian 은 그룹 버튼에 표시가 없다.
  // 설정은 Bases 내부 값(controller.view.config)을 읽기만 한다
  basesGroupMark(view) {
    const btn = view.contentEl.querySelector(".bases-toolbar-group-menu > .text-icon-button");
    if (!btn) return;
    const ctl = view.controller;
    let on = false;
    try {
      const cfg = ctl && ctl.view && ctl.view.config;
      const g = cfg && cfg.get ? cfg.get("groupBy") : null;
      on = !!g;
    } catch {
      on = false;
    }
    if (btn.classList.contains("lg-on") !== on) btn.classList.toggle("lg-on", on);
  },
  // 검색이 켜져 있으면 검색 칸을 넓어진 검색 버튼 위로 옮긴다(테마 .lg-kb-searching). 툴바에 남는 폭이 NAV_SEARCH_MIN 보다 적으면
  // 옮기지 않고 Obsidian 원래 자리(툴바 아래 줄)에 둔다 (사용자 요청, 패널 검색 칸과 같은 방식). 남는 폭만큼 넓히되 NAV_SEARCH_MAX 까지
  basesSearch(root, content) {
    const row = content.querySelector(":scope > .bases-search-row");
    const btn = content.querySelector(".bases-toolbar-search > .lg-kb-search-btn");
    let on = !!(row && btn && btn.classList.contains("is-active") && row.style.display !== "none");
    const bar = btn && btn.closest(".bases-toolbar");
    const item = btn && btn.parentElement;
    if (on && bar && !laidOut(bar)) return;
    if (on && bar && item) {
      const gap = parseFloat(getComputedStyle(bar).columnGap) || 0;
      const others = els(bar.children).filter((x) => x !== item && x.instanceOf(HTMLElement) && x.offsetWidth > 0);
      const free = bar.clientWidth - others.reduce((sum, x) => sum + x.offsetWidth, 0) - gap * others.length;
      if (free >= NAV_SEARCH_MIN) root.style.setProperty("--lg-kb-search-w", `${Math.min(NAV_SEARCH_MAX, free)}px`);
      else on = false;
    }
    if (!on) root.style.removeProperty("--lg-kb-search-w");
    if (root.classList.contains("lg-kb-searching") !== on) root.classList.toggle("lg-kb-searching", on);
    if (!on || !row || !btn) return;
    const op = row.offsetParent || content;
    const pr = op.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    row.style.setProperty("--lg-kb-top", `${br.top - pr.top}px`);
    row.style.setProperty("--lg-kb-right", `${pr.right - br.right}px`);
  },
  // 카드 추가 입력 칸을 닫으면 Kanban 이 입력 칸을 다시 카드 추가 버튼으로 바꿔 끼운다.
  // 그 버튼이 유리 흰색에서 강조색으로 서서히 돌아오게 한다 (사용자 요청, 열 때의 반대)
  kanbanFormBack(board) {
    board.querySelectorAll(".kanban-plugin__lane").forEach((lane) => {
      if (lane.querySelector(":scope > .kanban-plugin__item-form")) {
        lane.lgKbForm = true;
        return;
      }
      if (!lane.lgKbForm) return;
      lane.lgKbForm = false;
      const btn = lane.querySelector(":scope > .kanban-plugin__item-button-wrapper .kanban-plugin__new-item-button");
      if (!btn) return;
      const win = lane.ownerDocument.defaultView || window;
      const cs = win.getComputedStyle(lane);
      btn.animate([{ offset: 0, backgroundColor: cs.backgroundColor, color: cs.color }], { duration: 320, easing: EASE.settle });
    });
  },
  // 칸반 검색 버튼을 누르면: 알약 안 버튼과 같은 흰 빛이, 열 때는 넓어지는 쪽(왼쪽)으로, 닫을 때는 줄어드는 쪽(오른쪽)으로
  // 돋보기를 따라 움직이며 퍼진다 (사용자 요청). 버튼은 오른쪽 끝이 고정된 채 넓어지므로 빛 자리를 오른쪽 끝에서 잰다
  pressKbSearch(btn) {
    try {
      const doc = btn.ownerDocument;
      const win = doc.defaultView || window;
      const nav = btn.classList.contains("lg-nav-find");
      const side = nav && btn.closest(".mod-right-split") ? "left" : "right";
      const tx = side === "left" ? "-50%" : "50%";
      const opening = nav ? !btn.classList.contains("lg-nav-search") : !btn.closest(".lg-kb-searching");
      const h = btn.offsetHeight;
      const wide = parseFloat(win.getComputedStyle(btn).getPropertyValue(nav ? "--lg-ns-w" : "--lg-kb-search-w")) || (nav ? NAV_SEARCH_MAX : 240);
      const near = h / 2;
      const far = wide - h / 2;
      let [a, b] = opening ? [0, 0] : [far, near];
      if (nav) [a, b] = opening || side === "left" ? [near, near] : [far, near];
      const same = opening || nav;
      this.fadeHover(btn, { duration: 600, easing: EASE.press });
      const bw = btn.offsetWidth;
      const k = (1 + Math.min(0.1, 8 / Math.max(bw, h, 1))).toFixed(3);
      this.holdable(
        btn.animate(
          [
            { offset: 0.34, scale: k },
            { offset: 0.46, scale: k }
          ],
          { duration: 600, easing: EASE.press }
        ),
        [0.34, 0.46]
      );
      const wrap = newEl(doc, "span");
      wrap.className = "lg-ripple";
      const dot = newEl(doc, "span");
      dot.className = "lg-ripple-dot";
      dot.style.top = `${h / 2}px`;
      const d = same ? wide * 2 / 0.8 : h * RIPPLE_K;
      dot.style.width = dot.style.height = `${d}px`;
      wrap.appendChild(dot);
      btn.prepend(wrap);
      const anim = dot.animate(
        [
          { offset: 0, [side]: `${a}px`, transform: `translate(${tx}, -50%) scale(0)`, opacity: 1 },
          { offset: RIPPLE_HOLD, opacity: 1 },
          { offset: 1, [side]: `${b}px`, transform: `translate(${tx}, -50%) scale(1)`, opacity: 0 }
        ],
        { duration: 640, easing: EASE.burst, fill: "both" }
      );
      const done = () => wrap.remove();
      anim.onfinish = done;
      anim.oncancel = done;
    } catch (err) {
      console.error("[glass-shelf] kanban-search", err);
    }
  },
  // 목록 추가 창 (보드 위 + 버튼): 화살표 없는 일반 메뉴창처럼 버튼 아래에 연다 (사용자 요청: 드롭다운처럼 버튼에서 넓어지지 않게.
  // 예전엔 + 버튼을 가리키는 말풍선 화살표를 달았는데, 애플 가이드라인도 팝오버라고 늘 화살표를 달지는 않아 뺐다).
  // 창은 보드 안에 그려지는데 보드(contain)와 보기 내용(스크롤 상자)이 밖을 잘라, 여는 동안 보드의 제한을 푼다(테마 .lg-kb-laneform)
  kanbanLaneForm(root, ms) {
    const sel = ".kanban-plugin__lane-form-wrapper";
    const find = (n) => isEl(n) ? n.matches(sel) ? n : n.querySelector(sel) : null;
    for (const m of ms) {
      for (const n of m.removedNodes) {
        const f = find(n);
        if (f) this.laneFormClose(root, f);
      }
      for (const n of m.addedNodes) {
        const f = find(n);
        if (f) this.laneFormOpen(root, f);
      }
    }
  },
  laneFormOpen(root, form) {
    try {
      const group = root.querySelector(".view-actions > .lg-kb-group");
      const btn = group && group.querySelector(".clickable-icon.kanban-plugin__ignore-click-outside") || group;
      if (!group || !btn) return;
      root.classList.add("lg-kb-laneform");
      const op = form.offsetParent || root;
      const o = op.getBoundingClientRect();
      const ox = o.left + op.clientLeft;
      const oy = o.top + op.clientTop;
      const g = group.getBoundingClientRect();
      const b = btn.getBoundingClientRect();
      const left = g.right - form.offsetWidth - ox;
      const top = b.bottom + 4 - oy;
      form.setCssProps({ left: `${left}px`, top: `${top}px` });
      form.style.transformOrigin = `${(b.left + b.width / 2 - ox - left).toFixed(1)}px -4px`;
      form.classList.add("lg-right-auto", "lg-kb-pop");
      if (!this.reduceMotion()) {
        form.animate(
          [
            { opacity: 0, transform: "scale(0.2)", easing: EASE.burst },
            { offset: 0.42, opacity: 1, transform: "scale(1.02)", easing: EASE.ret },
            { opacity: 1, transform: "scale(1)" }
          ],
          { duration: 280 }
        );
      }
    } catch (err) {
      console.error("[glass-shelf] lane-form", err);
    }
  },
  laneFormClose(root, form) {
    if (!root.querySelector(".kanban-plugin__lane-form-wrapper")) root.classList.remove("lg-kb-laneform");
    if (this.reduceMotion() || !root.isConnected || !form.classList.contains("lg-kb-pop")) return;
    try {
      const ghost = form.cloneNode(true);
      ghost.classList.add("lg-kb-ghost");
      root.appendChild(ghost);
      const win = root.ownerDocument.defaultView || window;
      win.setTimeout(() => ghost.remove(), 600);
      ghost.animate(
        [
          { opacity: 1, transform: "scale(1)" },
          { opacity: 0, transform: "scale(0.5)" }
        ],
        { duration: 110, easing: EASE.exit, fill: "forwards" }
      ).onfinish = () => ghost.remove();
    } catch (err) {
      console.error("[glass-shelf] lane-form-close", err);
    }
  },
  // 목록 접기·펴기: Kanban 은 접으면 카드 줄을 지우고 펴면 다시 그린다. 누를 때 크기를 재 두고, 다시 그려지면
  // 예전 크기에서 새 크기로 움직인다. 펼 때는 다시 나온 카드 줄이 서서히 나타난다
  animateLaneCollapse(btn) {
    const wrap = btn.closest(".kanban-plugin__lane-wrapper");
    const lane = wrap && wrap.querySelector(":scope > .kanban-plugin__lane");
    if (!lane) return;
    const win = wrap.ownerDocument.defaultView || window;
    const h0 = lane.offsetHeight;
    const w0 = lane.offsetWidth;
    const ww0 = wrap.offsetWidth;
    const opening = wrap.matches(".collapse-vertical, .collapse-horizontal");
    const obs = new win.MutationObserver(() => {
      obs.disconnect();
      const ln = wrap.querySelector(":scope > .kanban-plugin__lane");
      if (!ln) return;
      const holdOpt = { duration: 1e3, fill: "forwards" };
      const holdLn = ln.animate([{ width: `${w0}px`, height: `${h0}px` }, { width: `${w0}px`, height: `${h0}px` }], holdOpt);
      const holdWrap = wrap.animate([{ width: `${ww0}px`, minWidth: "0px" }, { width: `${ww0}px`, minWidth: "0px" }], holdOpt);
      ln.classList.add("lg-clip");
      const head = ln.querySelector(".kanban-plugin__lane-header-wrapper");
      const run = () => {
        holdLn.cancel();
        holdWrap.cancel();
        const h1 = ln.offsetHeight;
        const w1 = ln.offsetWidth;
        const ww1 = wrap.offsetWidth;
        const opt = { duration: KB_LANE_MS, easing: MINI_EASE };
        const sideways = ww0 !== ww1;
        const a = ln.animate([{ width: `${w0}px`, height: `${h0}px` }, { width: `${w1}px`, height: `${h1}px` }], opt);
        const done = () => ln.classList.remove("lg-clip");
        a.onfinish = done;
        a.oncancel = done;
        if (sideways) {
          wrap.animate([{ width: `${ww0}px`, minWidth: "0px" }, { width: `${ww1}px`, minWidth: "0px" }], opt);
          const hd = ln.querySelector(".kanban-plugin__lane-header-wrapper") || head;
          if (hd) hd.animate([{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1 }], opt);
        }
        if (opening) els(ln.children).slice(1).forEach((k) => k.animate([{ opacity: 0 }, { opacity: 1 }], opt));
      };
      if (head) head.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 60 });
      win.requestAnimationFrame(() => win.requestAnimationFrame(run));
    });
    obs.observe(wrap, { attributes: true, attributeFilter: ["class"] });
    win.setTimeout(() => obs.disconnect(), 1e3);
  },
  // 칸반 카드 추가 버튼 (테마 Kanban 연동): 다른 알약처럼 커지며 하얘졌다 돌아온다 (사용자 요청).
  // 누르면 Kanban 이 버튼을 입력 칸으로 바꿔 끼우므로, 입력 칸이 나타나면 같은 애니메이션을 같은 시점부터 이어받는다
  // (강조색 → 흰색 → 유리 흰색)
  pressKanbanAdd(btn) {
    try {
      const win = btn.ownerDocument.defaultView || window;
      const r = btn.getBoundingClientRect();
      const k = (1 + Math.min(0.2, 16 / Math.max(r.width, r.height, 1))).toFixed(3);
      const opt = { duration: 570, easing: EASE.press };
      const peak = { scale: k, backgroundColor: PRESS_WHITE, backgroundImage: PRESS_IMG };
      const accent = win.getComputedStyle(btn).backgroundColor;
      const t0 = win.performance.now();
      this.holdable(btn.animate([{ offset: 0.34, ...peak }, { offset: 0.46, ...peak }], opt), [0.34, 0.46]);
      const lane = btn.closest(".kanban-plugin__lane");
      if (!lane) return;
      const obs = new win.MutationObserver(() => {
        const box = lane.querySelector(".kanban-plugin__item-form .kanban-plugin__item-input-wrapper");
        if (!box) return;
        obs.disconnect();
        const a = this.holdable(box.animate([{ offset: 0, backgroundColor: accent, backgroundImage: "none" }, { offset: 0.34, ...peak }, { offset: 0.46, ...peak }], opt), [0.34, 0.46]);
        a.currentTime = Math.min(win.performance.now() - t0, opt.duration);
      });
      obs.observe(lane, { childList: true, subtree: true });
      win.setTimeout(() => obs.disconnect(), 1e3);
    } catch (err) {
      console.error("[glass-shelf] kanban-add", err);
    }
  }
};

// src/menus.ts
var import_obsidian11 = require("obsidian");
function itemTop(el, menu) {
  let y = 0;
  for (let e = el; e && e !== menu; e = e.offsetParent) y += e.offsetTop;
  return y;
}
var ARROW_H = 11;
var ARROW_W = 10;
var HI_REACH = 0.85;
var HI_STOPS = [0, 0.25, 0.65, 1];
var ARROW_R = 5.5;
function arrowBaseT(yb) {
  return ARROW_R / Math.tan((Math.PI - Math.atan(yb / ARROW_W)) / 2);
}
var backdropColor = (menu, x, y) => {
  const doc = menu.ownerDocument;
  const win = doc.defaultView || window;
  const under = doc.elementsFromPoint(x, y).find((el) => !menu.contains(el) && !el.closest(".menu"));
  for (let el = under || null; el; el = el.parentElement) {
    const bg = win.getComputedStyle(el).backgroundColor;
    const a = /rgba?\([^)]*,\s*([\d.]+)\)$/.exec(bg);
    if (bg && bg !== "transparent" && !(a && Number(a[1]) < 0.99) && !/\/\s*0(\.\d+)?\)$/.test(bg)) return bg;
  }
  return null;
};
function arrowTip(cx, yb) {
  const f = (v) => v.toFixed(2);
  const bx = cx - ARROW_W;
  const len = Math.hypot(ARROW_W, yb);
  const ux = ARROW_W / len;
  const uy = yb / len;
  const tipHalf = Math.atan(ARROW_W / yb);
  const t = ARROW_R / Math.tan(tipHalf);
  const tb = arrowBaseT(yb);
  const p0 = bx - tb;
  const p1x = bx + ux * tb;
  const p1y = yb - uy * tb;
  const p2x = cx - ux * t;
  const p2y = uy * t;
  const b = bx;
  const m = (x) => 2 * cx - x;
  return `M ${f(p0)} ${f(yb)} Q ${f(b)} ${f(yb)} ${f(p1x)} ${f(p1y)} L ${f(p2x)} ${f(p2y)} Q ${f(cx)} 0 ${f(m(p2x))} ${f(p2y)} L ${f(m(p1x))} ${f(p1y)} Q ${f(m(b))} ${f(yb)} ${f(m(p0))} ${f(yb)}`;
}
var menusMethods = {
  // 메뉴가 뜰 때: 커지는 기준점을 누른 자리로 둔다.
  // 방금 누른 게 없으면(하위 메뉴·키보드) 부모 메뉴 쪽 위 모서리에서 커진다.
  // 우클릭·보관함 메뉴처럼 이벤트가 끝난 뒤 채워지는 메뉴는 붙은 직후엔 크기가 없으므로,
  // 첫 화면을 그리기 직전(다음 프레임)에 잰다
  setupMenu(menu, press) {
    if (menu.lgSnap) return;
    const doc = menu.ownerDocument;
    const win = doc.defaultView || window;
    if (menu.lgReady) {
      menu.classList.remove("lg-menu-ready", "lg-menu-morph", "lg-bottom-auto", "lg-no-anim", "lg-layer-still");
      menu.style.removeProperty("width");
      menu.getAnimations().forEach((a) => a.cancel());
      menu.lgReady = false;
      menu.lgMorph = null;
      menu.lgMoveFrom = null;
      menu.lgReplaced = false;
    }
    win.setTimeout(() => menu.classList.add("lg-menu-ready"), 400);
    const now = win.performance.now();
    menu.lgBorn = now;
    const popSize = () => {
      const w = menu.offsetWidth, h = menu.offsetHeight;
      if (!w || !h) return;
      const k = (1 + MENU_POP / Math.max(w, h)).toFixed(4);
      menu.style.setProperty("--lg-menu-kx", k);
      menu.style.setProperty("--lg-menu-ky", k);
    };
    popSize();
    win.requestAnimationFrame(() => {
      popSize();
      win.requestAnimationFrame(popSize);
    });
    const pressed = press && now - press.t < (import_obsidian11.Platform.isMobile ? 1500 : 600);
    if (pressed) this.webPopTint(menu, press.target);
    const outside = pressed && !(isEl(press.target) && press.target.closest(".menu"));
    const sub = els(doc.querySelectorAll(".menu")).some((m) => m !== menu && !m.classList.contains("lg-menu-ghost") && !(outside && press.t > (m.lgBorn || 0)));
    const fresh2 = !sub && pressed;
    if (fresh2 && isEl(press.target)) {
      const key = menuKey(press.target);
      menu.lgKey = key;
      const live = els(doc.querySelectorAll(".menu")).find((m) => m !== menu && m.lgKey === key && !m.classList.contains("lg-menu-ghost"));
      const shut = this.lastShut;
      if (live) {
        menu.lgMoveFrom = live.getBoundingClientRect();
        live.lgReplaced = true;
      } else if (shut && shut.key === key && now - shut.t < 200) {
        menu.lgMoveFrom = shut.rect;
        if (shut.ghost) shut.ghost.remove();
        this.lastShut = null;
      }
    }
    const target = fresh2 && isEl(press.target) ? press.target : null;
    const morphSel = import_obsidian11.Platform.isPhone ? `.workspace-drawer-vault-switcher, select.dropdown, ${BASES_MENU_BTN}` : `.workspace-drawer-vault-switcher, select.dropdown, .mod-community-modal .community-modal-search > .clickable-icon, ${BASES_MENU_BTN}`;
    const src = target && target.closest(morphSel);
    if (src) menu.classList.add("lg-menu-morph");
    const settle = !!src && src.matches(BASES_MENU_BTN);
    let lastPos = "";
    let still = 0;
    const run = (tries) => {
      if (!menu.isConnected) return;
      if ((menu.offsetWidth < 2 || menu.offsetHeight < 2) && tries < 6) {
        win.requestAnimationFrame(() => run(tries + 1));
        return;
      }
      if (settle && tries < 24) {
        const r = menu.getBoundingClientRect();
        const pos = `${Math.round(r.left)},${Math.round(r.top)},${Math.round(r.width)},${Math.round(r.height)}`;
        still = pos === lastPos ? still + 1 : 0;
        lastPos = pos;
        if (still < 1) {
          win.requestAnimationFrame(() => run(tries + 1));
          return;
        }
      }
      try {
        if (src) {
          this.morphMenu(menu, src, settle);
          return;
        }
        const syncIcon = target && target.closest(".status-bar-item.plugin-sync");
        if (syncIcon) {
          const ir = syncIcon.getBoundingClientRect();
          const mw = menu.offsetWidth;
          const mh = menu.offsetHeight;
          const mx = Math.max(8, Math.min(win.innerWidth - mw - 8, ir.left + ir.width / 2 - mw / 2));
          menu.style.left = `${mx}px`;
          menu.style.top = `${ir.top - 4 - mh}px`;
          this.popArrow(menu, syncIcon);
          return;
        }
        const list = target && target.closest(".mod-root .workspace-tab-header-tab-list");
        const tabMenu = target && target.closest(".lg-tab-menu");
        const pathMenu = target && target.closest(".lg-path-menu");
        if (list) this.placeUnderTabBar(menu, list, list.closest(".lg-tab-tools") || list);
        else if (pathMenu) this.placeUnderTabBar(menu, pathMenu, pathMenu.closest(".lg-path-pill"), true);
        else if (tabMenu) this.placeUnderTabBar(menu, tabMenu, tabMenu.closest(".workspace-tab-header"));
        const rib = target && target.closest(".lg-rib-menu");
        if (rib) menu.style.top = `${layoutBottom(rib) + MENU_DROP}px`;
        const row = target && target.closest(".metadata-property");
        if (row) this.focusRow(menu, row);
        const subUp = sub ? this.tuckSubmenu(menu) : false;
        const conj = sub && pressed && isEl(press.target) ? press.target.closest(".bases-query-container select.conjunction.dropdown") : null;
        if (conj) this.placeBesideSelect(menu, conj);
        const r = menu.getBoundingClientRect();
        let ox;
        let oy;
        if (fresh2) {
          ox = press.x - r.left;
          oy = press.y - r.top;
        } else {
          const others = els(doc.querySelectorAll(".menu")).filter((m) => m !== menu && !m.classList.contains("lg-menu-ghost"));
          const parent = others[others.length - 1];
          const pr = parent && parent.getBoundingClientRect();
          ox = pr && pr.left + pr.width / 2 > r.left + menu.offsetWidth / 2 ? menu.offsetWidth : 0;
          oy = subUp ? menu.offsetHeight : 0;
          if (sub && parent) menu.lgParent = parent;
        }
        menu.style.transformOrigin = `${ox.toFixed(1)}px ${oy.toFixed(1)}px`;
        menu.lgOrigin = { x: r.left + ox, y: r.top + oy };
        const from = menu.lgMoveFrom;
        if (from) {
          menu.lgMoveFrom = null;
          menu.classList.add("lg-no-anim");
          const dx = from.left - r.left;
          const dy = from.top - r.top;
          menu.animate(
            [{ transform: `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)` }, { transform: "none" }],
            { duration: MENU_MOVE_MS, easing: EASE.pop }
          );
        }
      } catch (err) {
        console.error("[glass-shelf] menu", err);
      } finally {
        menu.classList.add("lg-menu-ready");
        if (!import_obsidian11.Platform.isPhone) this.menuHi(menu);
        if (!import_obsidian11.Platform.isPhone) this.layerStill(menu);
        menu.lgReady = true;
        if (!this.reduceMotion()) this.followHover(menu);
        if (!import_obsidian11.Platform.isMobile) this.softMouse(menu);
      }
    };
    win.requestAnimationFrame(() => run(0));
  },
  // 하위 메뉴를 부모 메뉴의 고른 항목 끝에 닿게 옮긴다. 오른쪽으로 열렸으면 왼쪽으로, 왼쪽으로 열렸으면 오른쪽으로
  tuckSubmenu(menu) {
    const doc = menu.ownerDocument;
    const parents = els(doc.querySelectorAll(".menu")).filter((m) => m !== menu && !m.classList.contains("lg-menu-ghost"));
    const parent = parents[parents.length - 1];
    if (!parent) return;
    const pr = parent.getBoundingClientRect();
    const item = parent.querySelector(".menu-item.selected") || parent.querySelector(".menu-item.has-submenu:hover");
    if (!item) return;
    const hl = parent.querySelector(".lg-menu-hl");
    const ir = (hl && hl.offsetWidth ? hl : item).getBoundingClientRect();
    const styleLeft = parseFloat(menu.style.left);
    const left = Number.isFinite(styleLeft) ? styleLeft : menu.offsetLeft;
    const width = menu.offsetWidth;
    const toRight = left + width / 2 >= pr.left + pr.width / 2;
    const dx = toRight ? ir.right - left : ir.left - (left + width);
    if (Math.abs(dx) >= 0.5) menu.style.left = `${(left + dx).toFixed(1)}px`;
    const items = menu.querySelectorAll(".menu-item");
    if (!items.length) return false;
    const top = parseFloat(menu.style.top);
    const y0 = Number.isFinite(top) ? top : menu.offsetTop;
    const h = menu.offsetHeight;
    const up = y0 + h <= ir.top + 4;
    const last = items[items.length - 1];
    let y = up ? ir.bottom - (itemTop(last, menu) + last.offsetHeight) : ir.top - itemTop(items[0], menu);
    const vh = (doc.defaultView || window).innerHeight;
    y = Math.max(4, Math.min(y, vh - h - 4));
    menu.style.top = `${y.toFixed(1)}px`;
    return up;
  },
  // 드롭다운 메뉴를 드롭다운 오른쪽 옆에 둔다(오른쪽에 자리가 없으면 왼쪽 옆). 첫 항목 위 끝을 드롭다운 위 끝에 맞춘다 (tuckSubmenu 와 같은 세로 규칙)
  placeBesideSelect(menu, sel) {
    const win = menu.ownerDocument.defaultView || window;
    const items = menu.querySelectorAll(".menu-item");
    if (!items.length) return;
    const r = sel.getBoundingClientRect();
    const w = menu.offsetWidth;
    const h = menu.offsetHeight;
    const x = r.right + w <= win.innerWidth - 4 ? r.right : Math.max(4, r.left - w);
    const y = Math.max(4, Math.min(r.top - itemTop(items[0], menu), win.innerHeight - h - 4));
    menu.style.left = `${x.toFixed(1)}px`;
    menu.style.top = `${y.toFixed(1)}px`;
  },
  // 검색 탭의 검색 제안: 검색창 유리(.search-input-container::after)가 제안 높이만큼 아래로 늘어나고,
  // 제안 목록은 배경 없이 그 늘어난 자리에 놓인다. 제안이 닫히면 다시 줄어든다
  attachSearchSuggest(pop, doc) {
    const input = doc.activeElement;
    const host = input && input.closest && input.closest('.workspace-leaf-content[data-type="search"] .search-input-container');
    if (!host) return;
    const win = doc.defaultView || window;
    pop.classList.add("lg-sugg-in");
    host.classList.add("lg-sugg-host");
    const place = () => {
      if (!pop.isConnected) return;
      const hr = host.getBoundingClientRect();
      const w = host.offsetWidth;
      const cx = hr.left + hr.width / 2;
      const cy = hr.top + hr.height / 2;
      placeSugg(pop, cx - w / 2, cy - host.offsetHeight / 2 + input.offsetTop + input.offsetHeight, w);
      host.style.setProperty("--lg-sugg-h", `${pop.offsetHeight}px`);
    };
    host.lgSuggPlace = place;
    const ro = new win.ResizeObserver(place);
    ro.observe(pop);
    const moved = new win.MutationObserver(place);
    moved.observe(pop, { attributes: true, attributeFilter: ["style"] });
    place();
    const p = host.lgPress;
    const since = p ? performance.now() - p.t : Infinity;
    if (p && since < p.opt.duration) {
      const oy = host.offsetHeight / 2 - (input.offsetTop + input.offsetHeight);
      pop.style.transformOrigin = `${(host.offsetWidth / 2).toFixed(1)}px ${oy.toFixed(1)}px`;
      const a = this.holdable(pop.animate([{ offset: 0.34, scale: p.k.toFixed(3) }, { offset: 0.46, scale: p.k.toFixed(3) }], p.opt), [0.34, 0.46]);
      a.currentTime = since;
    }
    const done = new win.MutationObserver(() => {
      if (pop.isConnected) return;
      done.disconnect();
      ro.disconnect();
      moved.disconnect();
      host.style.removeProperty("--lg-sugg-h");
      host.classList.remove("lg-sugg-host");
      if (host.lgSuggPlace === place) host.lgSuggPlace = null;
      this.releasePop(pop);
    });
    done.observe(doc.body, { childList: true });
  },
  // 화면에서 떼어진 제안 목록에서 플러그인 흔적(lg- 클래스, --lg- 변수, 움직임 기준점)을 걷는다.
  // Obsidian 은 제안 목록 요소를 떼어 두었다가 다시 쓰므로, 떼어진 채로 플러그인을 끄면 끌 때의 정리(teardown)가
  // 문서에서 찾지 못해 흔적이 남고, 테마만 쓸 때 다시 붙으며 모양이 깨졌다. 다시 붙으면 attach* 가 새로 붙인다
  releasePop(pop) {
    const cls = strs(pop.classList).filter((c) => c.startsWith("lg-"));
    if (cls.length) pop.classList.remove(...cls);
    for (const p of strs(pop.style)) if (p.startsWith("--lg-")) pop.style.removeProperty(p);
    pop.style.removeProperty("transform-origin");
  },
  // 메뉴 호버: Obsidian 이 항목에 붙이는 selected 를 지켜보고, 판 하나(.lg-menu-hl)가 그 항목으로 미끄러져 간다.
  // 처음 나타날 때는 제자리에서 흐려졌다 나타나고, 선택이 없어지면 흐려진다
  followHover(menu) {
    const scroll = menu.querySelector(".menu-scroll");
    if (!scroll || scroll.querySelector(":scope > .lg-menu-hl")) return;
    const hl = scroll.createDiv({ cls: "lg-menu-hl", prepend: true });
    menu.classList.add("lg-menu-follow");
    let shown = false;
    const place = () => {
      const item = scroll.querySelector(".menu-item.selected:not(.is-label):not(.is-disabled)");
      if (!item) {
        hl.classList.toggle("lg-hl-on", false);
        hl.classList.toggle("lg-hl-off", true);
        shown = false;
        return;
      }
      const x = item.offsetLeft;
      const y = item.offsetTop;
      if (!shown) hl.classList.add("lg-no-tr");
      hl.style.transform = `translate(${x}px, ${y}px)`;
      hl.style.width = `${item.offsetWidth}px`;
      hl.style.height = `${item.offsetHeight}px`;
      if (!shown) {
        void hl.offsetWidth;
        hl.classList.remove("lg-no-tr");
      }
      hl.classList.toggle("lg-hl-off", false);
      hl.classList.toggle("lg-hl-on", true);
      shown = true;
    };
    const win = menu.ownerDocument.defaultView || window;
    new win.MutationObserver((recs) => {
      if (recs.some((r) => r.target !== hl)) place();
    }).observe(scroll, { subtree: true, attributes: true, attributeFilter: ["class"] });
    place();
  },
  // 속성 칸 강조: 칸이 살짝 커지며 밝은 알약이 되고(CSS: .lg-row-focus), 메뉴는 칸 왼쪽 끝에 맞춰 10px 밑에.
  // 밑에 자리가 없으면 칸 바로 위에. 메뉴가 닫히면 칸은 제자리로 (closeMenu)
  focusRow(menu, row) {
    const win = menu.ownerDocument.defaultView || window;
    const r = row.getBoundingClientRect();
    const h = menu.offsetHeight;
    const below = r.bottom + 10;
    const top = below + h <= win.innerHeight - 8 ? below : Math.max(8, r.top - 10 - h);
    menu.style.left = `${Math.max(8, r.left)}px`;
    menu.style.top = `${top}px`;
    row.classList.add("lg-row-focus");
    menu.lgRow = row;
  },
  // 편집창 탭 줄의 메뉴를 탭 줄 버튼 바로 밑에 둔다. 오른쪽 끝은 alignEl(탭) 오른쪽 끝,
  // 없으면 편집창 오른쪽 여백선(탭 줄 오른쪽 끝 - --lg-gap)
  // alignLeft: 기준 알약의 왼쪽 끝에 맞춘다 (경로 알약: ≡ 가 왼쪽 끝이다)
  placeUnderTabBar(menu, btn, alignEl, alignLeft = false) {
    const tabs = btn.closest(".workspace-tabs");
    const header = tabs && tabs.querySelector(":scope > .workspace-tab-header-container");
    if (!header) return;
    const win = menu.ownerDocument.defaultView || window;
    const gap = parseFloat(win.getComputedStyle(menu.ownerDocument.body).getPropertyValue("--lg-gap")) || 10;
    const right = alignEl ? alignEl.getBoundingClientRect().right : tabs.getBoundingClientRect().right - gap;
    const left = alignLeft && alignEl ? Math.max(gap, Math.min(win.innerWidth - menu.offsetWidth - gap, alignEl.getBoundingClientRect().left)) : Math.max(gap, right - menu.offsetWidth);
    menu.style.left = `${left}px`;
    const rowEl = btn.closest(".lg-path-pill, .lg-tab-tools") || (btn.matches(".workspace-tab-header-tab-list") ? btn : null);
    const bottom = rowEl ? layoutBottom(rowEl) : header.getBoundingClientRect().bottom - gap;
    menu.style.top = `${bottom + MENU_DROP}px`;
  },
  // 컴팩트 모드(설정)를 이 기기에서 쓰는지: 끔 / 데스크톱만 / 데스크톱·태블릿. 휴대폰은 늘 원래 효과
  reduceMotion() {
    const rm = this.settings.reduceMotion;
    return !import_obsidian11.Platform.isPhone && (import_obsidian11.Platform.isTablet ? rm === "pcTablet" : rm !== "off");
  },
  // 드롭다운을 Obsidian 메뉴로 연다: 항목마다 고른 것은 체크 표시. 고르면 드롭다운 값을 바꾸고 input·change 를 알려
  // 설정 화면 등이 운영체제 목록에서 고른 것과 똑같이 받는다.
  // at: 누른 자리 (컴팩트 모드일 때 그 자리에 연다). 없으면 드롭다운 오른쪽 아래 기준
  openDropdownMenu(sel, at) {
    const win = sel.ownerDocument.defaultView || window;
    const menu = new import_obsidian11.Menu();
    sel.lgPickIdx = 0;
    let idx = 0;
    for (const opt of Array.from(sel.options)) {
      if (opt.hidden) continue;
      if (opt.selected) sel.lgPickIdx = idx;
      idx++;
      menu.addItem((it) => {
        it.setTitle(opt.text).setChecked(opt.selected);
        if (opt.disabled) it.setDisabled(true);
        it.onClick(() => {
          if (sel.value === opt.value) return;
          sel.value = opt.value;
          sel.dispatchEvent(new win.Event("input", { bubbles: true }));
          sel.dispatchEvent(new win.Event("change", { bubbles: true }));
        });
      });
    }
    sel.classList.add("has-active-menu");
    menu.onHide(() => {
      sel.classList.remove("has-active-menu");
      if (sel.isConnected && !import_obsidian11.Platform.isMobile) sel.focus({ preventScroll: true });
    });
    if (at) {
      menu.showAtPosition({ x: at.x, y: at.y }, sel.ownerDocument);
      const dom = els(sel.ownerDocument.querySelectorAll("body > .menu:not(.lg-menu-ghost)")).pop();
      if (dom) {
        dom.classList.add("lg-dd-menu", "lg-bottom-auto");
        const below = win.innerHeight - 8 - at.y;
        const above = at.y - 8;
        const up = below < 120 && above > below;
        const room = up ? above : below;
        if (dom.offsetHeight > room) dom.style.maxHeight = `${room}px`;
        dom.style.top = `${up ? at.y - dom.offsetHeight : at.y}px`;
      }
      const inner = dom && dom.querySelector(".menu-scroll");
      if (inner) inner.addEventListener("mousemove", (e) => e.stopPropagation(), { capture: true });
      return;
    }
    const b = sel.getBoundingClientRect();
    menu.showAtPosition({ x: b.right, y: b.bottom, width: b.width, overlap: true, left: true }, sel.ownerDocument);
  },
  // 보관함 전환 메뉴: 버튼이 메뉴의 왼쪽 아래 꼭짓점에 오게 둔다(위에 자리가 없으면 왼쪽 위 꼭짓점).
  // 버튼은 메뉴 가운데를 향해 돌진하며 작아져 사라지고, 둘 사이 중간 지점에서 메뉴 창이 넓어져 나온다.
  // 창 크기만 바뀌고 안의 내용은 제자리에 그대로 있다
  // keep: 메뉴를 옮기지 않고 Obsidian 이 둔 자리에서 일반 메뉴처럼 연다 (Bases 보기 메뉴)
  morphMenu(menu, src, keep = false) {
    const win = menu.ownerDocument.defaultView || window;
    const b = src.getBoundingClientRect();
    const drop = src.matches("select");
    let up = false;
    if (drop) {
      const cssMin = parseFloat(win.getComputedStyle(menu).minWidth) || 0;
      menu.style.minWidth = `${Math.max(b.width, cssMin)}px`;
      menu.classList.add("lg-dd-menu");
      const below = win.innerHeight - 8 - b.top;
      const above = b.bottom - 8;
      up = below < 120 && above > below;
      const room = up ? above : below;
      if (menu.offsetHeight > room) menu.style.maxHeight = `${room}px`;
    }
    if (keep) {
      const mr2 = menu.getBoundingClientRect();
      const ax = Math.max(0, Math.min(mr2.width, b.left + b.width / 2 - mr2.left));
      menu.style.transformOrigin = `${ax.toFixed(1)}px ${(b.bottom - mr2.top).toFixed(1)}px`;
      menu.lgOrigin = { x: mr2.left + ax, y: b.bottom };
      menu.classList.remove("lg-menu-morph");
      return;
    }
    const more = src.matches(PHONE_MORE);
    if (more) menu.style.maxHeight = `${b.bottom - Math.max(8, parseFloat(win.getComputedStyle(menu.ownerDocument.body).getPropertyValue("--safe-area-inset-top")) || 0)}px`;
    const W = Math.max(menu.offsetWidth, b.width);
    const H = Math.max(menu.offsetHeight, b.height);
    menu.style.width = `${W}px`;
    menu.style.removeProperty("min-width");
    menu.classList.add("lg-morph-w");
    const downFirst = src.matches(".mod-community-modal .community-modal-search > .clickable-icon");
    const top = more ? b.bottom - H : drop ? up ? b.bottom - H : b.top : downFirst ? b.top + H <= win.innerHeight - 8 ? b.top : Math.max(8, b.bottom - H) : b.bottom - H >= 8 ? b.bottom - H : b.top;
    const left = more ? Math.max(8, this.moreRight(src) - W) : drop ? Math.max(8, b.right - W) : src.matches(PHONE_VAULT) ? 16 : src.matches(".workspace-drawer-vault-switcher") ? Math.max(16, b.left) : b.left;
    const anchor = drop ? "right" : "left";
    menu.style.left = `${left}px`;
    menu.style.top = `${top}px`;
    menu.classList.add("lg-bottom-auto");
    const mr = parseFloat(win.getComputedStyle(menu).borderTopLeftRadius) || 22;
    const full = { left, top, width: W, height: H, radius: mr };
    const bx = b.left + b.width / 2;
    const by = b.top + b.height / 2;
    const { ux, uy } = unitVec(bx, by, left + W / 2, top + H / 2);
    const dot = drop ? this.dotAt(bx, by, b.height) : this.dotAt(bx + ux * MORPH_DASH, by + uy * MORPH_DASH, b.height);
    menu.lgSrc = src;
    menu.lgMorph = { ux, uy, dot, anchor };
    if (!drop && !src.matches(PHONE_VAULT)) {
      if (src.lgHide) src.lgHide.cancel();
      src.lgHide = this.dashOut(src, ux, uy);
    }
    const inner = menu.querySelector(".menu-scroll");
    if (drop && inner) inner.addEventListener("mousemove", (e) => e.stopPropagation(), { capture: true });
    const picked = drop && inner && inner.querySelectorAll(".menu-item")[src.lgPickIdx];
    if (picked && inner.scrollHeight > inner.clientHeight) {
      const pr = picked.getBoundingClientRect();
      const ir = inner.getBoundingClientRect();
      inner.scrollTop += pr.top - ir.top - (inner.clientHeight - pr.height) / 2;
    }
    if (import_obsidian11.Platform.isPhone) {
      this.scaleBox(menu, inner, dot, full, true);
      return;
    }
    if (inner) this.pinSize(inner);
    const grow = this.growBox(menu, inner ? [{ el: inner, anchor: "left", layout: true }] : [], dot, full, 90);
    grow.onfinish = grow.oncancel = () => {
      if (inner) this.unpinSize(inner);
    };
    if (inner) inner.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 100, delay: 85, easing: "ease-out", fill: "backwards" });
  },
  // 말풍선 화살표 켜기: 메뉴는 원래 둥근 사각형(그림자·외곽선·모서리 모양 그대로)이고, 위 끝에 화살표 SVG(.lg-arrow-line)를 붙인다.
  // 예전엔 메뉴 전체를 "몸통 + 화살표" 경로로 잘라 그림자까지 잘렸다 (사용자 지적: 태블릿에서 그림자가 안 보임).
  // 화살표 채움은 메뉴 유리 채움색, 선은 메뉴 윗선과 같은 외곽선 색·두께. 밑동은 메뉴 윗선을 덮어 이어진다.
  // 화살표 끝은 버튼 가운데: 메뉴 크기(ResizeObserver)나 자리(Obsidian 이 style 로 옮김)가 바뀌면 다시 잰다
  // (사용자 지적: 태블릿에서 화살표가 버튼을 제대로 가리키지 않았다)
  arrowOn(menu) {
    const win = menu.ownerDocument.defaultView || window;
    let svg = menu.lgArrowSvg && menu.lgArrowSvg.parentElement === menu ? menu.lgArrowSvg : null;
    if (!svg) {
      svg = createSvg("svg", { cls: "lg-arrow-line", attr: { "aria-hidden": "true" } });
      svg.createSvg("path", { cls: "lg-arrow-base" });
      svg.createSvg("path", { cls: "lg-arrow-fill" });
      svg.createSvg("path", { cls: "lg-arrow-sheen" });
      svg.createSvg("path", { cls: "lg-arrow-stroke" });
      svg.setCssProps({ position: "absolute" });
      menu.append(svg);
      menu.lgArrowSvg = svg;
    }
    const fill = svg.querySelector(".lg-arrow-fill");
    const sheen = svg.querySelector(".lg-arrow-sheen");
    const base = svg.querySelector(".lg-arrow-base");
    const stroke = svg.querySelector(".lg-arrow-stroke");
    if (!fill || !stroke) return 0;
    let lastAx = 0;
    let lastTo = "";
    const sync = () => {
      if (!menu.isConnected) {
        if (menu.lgArrowRo) menu.lgArrowRo.disconnect();
        if (menu.lgArrowMo) menu.lgArrowMo.disconnect();
        menu.lgArrowRo = null;
        menu.lgArrowMo = null;
        return;
      }
      const cs = win.getComputedStyle(menu);
      const W = parseFloat(cs.width) || menu.offsetWidth;
      const fixed = cs.position === "fixed" || cs.position === "absolute" && menu.parentElement === menu.ownerDocument.body;
      const mrect = menu.getBoundingClientRect();
      let left = fixed ? parseFloat(cs.left) : mrect.left;
      if (!Number.isFinite(left)) left = mrect.left;
      const src = menu.lgSrc && menu.lgSrc.isConnected ? menu.lgSrc : null;
      const b = src && src.getBoundingClientRect();
      const R = Math.min(parseFloat(cs.borderTopLeftRadius) || parseFloat(cs.getPropertyValue("--lg-menu-radius")) || 18, (parseFloat(cs.height) || menu.offsetHeight) / 2);
      let top = fixed ? parseFloat(cs.top) : mrect.top;
      if (!Number.isFinite(top)) top = mrect.top;
      const Hb = parseFloat(cs.height) || menu.offsetHeight;
      const half = ARROW_W + ARROW_R;
      const lo = R + half;
      if (b && W > lo * 2 && menu.classList.contains("hover-popover") && menu.parentElement === menu.ownerDocument.body) {
        const want = b.left + b.width / 2 - left;
        const shift = want < lo ? want - lo : want > W - lo ? want - (W - lo) : 0;
        const nl = Math.max(4, Math.min(win.innerWidth - W - 4, left + shift));
        if (Math.abs(nl - left) > 0.5) {
          menu.style.left = `${nl.toFixed(2)}px`;
          left = nl;
        }
      }
      const ax = W > lo * 2 ? Math.max(lo, Math.min(W - lo, b ? b.left + b.width / 2 - left : W / 2)) : W / 2;
      const down = !!b && top + Hb / 2 < b.top + b.height / 2;
      if (menu.classList.contains("lg-arrow-down") !== down) menu.classList.toggle("lg-arrow-down", down);
      const bl = parseFloat(cs.borderLeftWidth) || 0;
      const bt = parseFloat(down ? cs.borderBottomWidth : cs.borderTopWidth) || 0;
      const yTop = down ? Hb - (parseFloat(cs.borderTopWidth) || 0) - ARROW_H : -ARROW_H - bt;
      const flip = down ? { transform: "scaleY(-1)", "transform-origin": `0 ${ARROW_H}px` } : { transform: "", "transform-origin": "" };
      const lw = bt || 1 / (win.devicePixelRatio || 1);
      const SW = half * 2 + 2;
      const cx = SW / 2;
      const yb = ARROW_H + lw / 2;
      svg.setAttribute("width", String(SW));
      svg.setAttribute("height", String(ARROW_H + lw + 2));
      svg.setCssProps({ left: `${(ax - cx - bl).toFixed(2)}px`, top: `${yTop.toFixed(2)}px`, ...flip });
      fill.setAttribute("style", `fill: ${cs.backgroundColor}`);
      const tip = arrowTip(cx, yb);
      fill.setAttribute("d", `${tip} L ${(cx + half).toFixed(2)} ${(ARROW_H + lw + 1).toFixed(2)} L ${(cx - half).toFixed(2)} ${(ARROW_H + lw + 1).toFixed(2)} Z`);
      if (sheen) sheen.setAttribute("d", fill.getAttribute("d") || "");
      if (base) {
        base.setAttribute("d", fill.getAttribute("d") || "");
        const behind = backdropColor(menu, mrect.left + mrect.width / 2, mrect.top + (down ? mrect.height - 12 : 12)) || "var(--background-primary)";
        const sa = /drop-shadow\(rgba\(0, 0, 0, ([\d.]+)\)/.exec(cs.filter);
        const fa = /,\s*([\d.]+)\)$/.exec(cs.backgroundColor) || /\/\s*([\d.]+)\)$/.exec(cs.backgroundColor);
        const dark = sa ? Number(sa[1]) * (fa ? Number(fa[1]) : 1) : 0;
        base.setAttribute("style", `fill: color-mix(in srgb, ${behind}, #000 ${(dark * 100).toFixed(1)}%)`);
      }
      stroke.setAttribute("d", tip);
      stroke.setAttribute("stroke-width", String(lw));
      menu.lgArrowAt = { ax, down };
      this.menuHi(menu);
      lastAx = ax;
      if (menu.classList.contains("lg-menu-arrow")) {
        const to = `${ax.toFixed(1)}px ${down ? `calc(100% + ${ARROW_H}px)` : `-${ARROW_H}px`}`;
        if (lastTo !== to) {
          menu.style.transformOrigin = to;
          lastTo = to;
        }
      }
      const gap = ARROW_W + arrowBaseT(ARROW_H + lw / 2);
      const gl = `${(ax - gap).toFixed(2)}px`;
      const gr = `${(ax + gap).toFixed(2)}px`;
      if (menu.style.getPropertyValue("--lg-arrow-gl") !== gl) menu.style.setProperty("--lg-arrow-gl", gl);
      if (menu.style.getPropertyValue("--lg-arrow-gr") !== gr) menu.style.setProperty("--lg-arrow-gr", gr);
    };
    menu.classList.add("lg-arrow-on");
    sync();
    if (!menu.lgArrowRo) {
      menu.lgArrowRo = new ResizeObserver(() => sync());
      menu.lgArrowRo.observe(menu);
    }
    if (!menu.lgArrowMo) {
      let busy = false;
      menu.lgArrowMo = new MutationObserver(() => {
        if (busy) return;
        busy = true;
        sync();
        win.requestAnimationFrame(() => busy = false);
      });
      menu.lgArrowMo.observe(menu, { attributes: true, attributeFilter: ["style"] });
    }
    return lastAx;
  },
  // 메뉴 안쪽 하이라이트(위아래 흰 선): 상자 그림자로는 모서리 곡선 어디서 끝낼지 정할 수 없어 SVG 선(.lg-arrow-hi)으로 그린다 (사용자 요청).
  // 위아래 선이 모서리 곡선의 HI_REACH(60%)까지 따라 돌고 끝으로 갈수록 옅어진다. 곡선은 메뉴 모서리 모양(corner-shape: 원 또는 superellipse)대로 계산한다.
  // 화살표가 있으면 그쪽 선은 화살표 안쪽을 따라 잇는다. 옆면의 옅은 하이라이트는 상자 그림자(테마)가 맡는다
  menuHi(menu) {
    const win = menu.ownerDocument.defaultView || window;
    let hi = menu.lgArrowHi && menu.lgArrowHi.parentElement === menu ? menu.lgArrowHi : null;
    if (!hi) {
      hi = createSvg("svg", { cls: "lg-arrow-hi", attr: { "aria-hidden": "true" } });
      const gid = `lg-hi-${Math.random().toString(36).slice(2, 8)}`;
      const defs = hi.createSvg("defs");
      for (const [k, c] of [["t", "--lg-hi-t-c"], ["b", "--lg-hi-b-c"]]) {
        const g = defs.createSvg("linearGradient", { cls: `lg-hi-g${k}`, attr: { id: `${gid}-${k}`, gradientUnits: "userSpaceOnUse", y1: "0", y2: "0" } });
        for (let i = 0; i < HI_STOPS.length * 2; i++) g.createSvg("stop", { attr: { style: `stop-color: var(${c})` } });
      }
      hi.createSvg("path", { cls: "lg-hi-top", attr: { fill: "none", stroke: `url(#${gid}-t)`, "stroke-width": "1" } });
      hi.createSvg("path", { cls: "lg-hi-bot", attr: { fill: "none", stroke: `url(#${gid}-b)`, "stroke-width": "1" } });
      hi.setCssProps({ position: "absolute" });
      menu.append(hi);
      menu.lgArrowHi = hi;
      menu.classList.add("lg-has-hi");
      if (!menu.lgHiRo) {
        menu.lgHiRo = new ResizeObserver(() => {
          if (!menu.isConnected) {
            if (menu.lgHiRo) menu.lgHiRo.disconnect();
            menu.lgHiRo = null;
            return;
          }
          this.menuHi(menu);
        });
        menu.lgHiRo.observe(menu);
      }
    }
    const grads = hi.querySelectorAll("linearGradient");
    const top = hi.querySelector(".lg-hi-top");
    const bot = hi.querySelector(".lg-hi-bot");
    if (grads.length < 2 || !top || !bot) return;
    const cs = win.getComputedStyle(menu);
    const W = parseFloat(cs.width) || menu.offsetWidth;
    const Hb = parseFloat(cs.height) || menu.offsetHeight;
    if (W < 20 || Hb < 20) return;
    const R = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, W / 2, Hb / 2);
    const bl = parseFloat(cs.borderLeftWidth) || 0;
    const bt = parseFloat(cs.borderTopWidth) || 0;
    const shape = cs.getPropertyValue("corner-shape") || "round";
    const km = /superellipse\(\s*([\d.]+)/.exec(shape);
    const n = km ? Math.pow(2, parseFloat(km[1])) : 2;
    const M = ARROW_H;
    const o = bt + 0.5;
    const r = Math.max(0, R - o);
    const f = (v) => v.toFixed(2);
    const pt = (phi) => {
      const c = Math.pow(Math.max(0, Math.cos(phi)), 2 / n);
      const sn = Math.pow(Math.max(0, Math.sin(phi)), 2 / n);
      return [o + r * (1 - c), M + o + r * (1 - sn)];
    };
    const p0 = Math.PI / 2 * (1 - HI_REACH);
    const steps = 10;
    const left = [];
    for (let i = 0; i <= steps; i++) {
      const [x, y] = pt(p0 + (Math.PI / 2 - p0) * i / steps);
      left.push(`${i ? "L" : "M"} ${f(x)} ${f(y)}`);
    }
    const right = [];
    for (let i = steps; i >= 0; i--) {
      const [x, y] = pt(p0 + (Math.PI / 2 - p0) * i / steps);
      right.push(`L ${f(W - x)} ${f(y)}`);
    }
    const yh = M + o;
    const at = menu.classList.contains("lg-arrow-on") ? menu.lgArrowAt : null;
    const line = (withArrow) => {
      if (!withArrow || !at) return `${left.join(" ")} L ${f(W - o - r)} ${f(yh)} ${right.join(" ")}`;
      const lw = bt || 1 / (win.devicePixelRatio || 1);
      const yb = ARROW_H + lw / 2;
      const hb = ARROW_W + arrowBaseT(yb);
      const dy = yh - yb;
      const tip = arrowTip(at.ax, yb).replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_m, x, y) => `${x} ${f(parseFloat(y) + dy)}`).replace(/^M/, "L");
      return `${left.join(" ")} L ${f(at.ax - hb)} ${f(yh)} ${tip} L ${f(W - o - r)} ${f(yh)} ${right.join(" ")}`;
    };
    hi.setAttribute("width", String(W));
    hi.setAttribute("height", String(Hb + M * 2));
    hi.setCssProps({ left: `${f(-bl)}px`, top: `${f(-bt - M)}px` });
    top.setAttribute("d", line(!!at && !at.down));
    bot.setAttribute("d", line(!!at && at.down));
    bot.setAttribute("transform", `matrix(1 0 0 -1 0 ${f(Hb + M * 2)})`);
    const xe = pt(p0)[0];
    const xd = Math.min(W / 2, Math.max(40, W * 0.2));
    const n0 = HI_STOPS.length;
    grads.forEach((grad) => {
      grad.setAttribute("x1", "0");
      grad.setAttribute("x2", f(W));
      grad.querySelectorAll("stop").forEach((st, i) => {
        const k = i < n0 ? i : n0 * 2 - 1 - i;
        const at0 = (xe + (xd - xe) * k / (n0 - 1)) / W;
        st.setAttribute("offset", String(i < n0 ? at0 : 1 - at0));
        st.setAttribute("stop-opacity", String(HI_STOPS[k]));
      });
    });
  },
  // 버튼·링크 같은 대상(src)을 가리키는 팝오버로 만든다: 화살표를 붙이고, 열리는 기준점을 화살표 끝으로.
  // 위·아래 어느 쪽 화살표인지는 창과 대상의 자리로 정한다 (Sync 상태 메뉴, 링크 미리보기 등)
  popArrow(el, src) {
    el.classList.add("lg-menu-arrow");
    el.lgSrc = src;
    const ax = this.arrowOn(el);
    const down = el.classList.contains("lg-arrow-down");
    const r = el.getBoundingClientRect();
    el.style.transformOrigin = `${ax.toFixed(1)}px ${down ? `calc(100% + ${ARROW_H}px)` : `-${ARROW_H}px`}`;
    el.lgOrigin = { x: r.left + ax, y: down ? r.bottom + ARROW_H : r.top - ARROW_H };
    if (!import_obsidian11.Platform.isPhone) this.layerStill(el);
  },
  // 링 그림자 층을 따로 합성되는 층으로 두는 표시(.lg-layer-still, 테마가 링 층 ::before 에 will-change 를 건다)를 여는 애니메이션이 끝난 직후에 붙인다.
  // 메뉴 전체에 처음부터 걸면 0.2배에서 커지기 시작할 때 그린 그림을 그대로 늘려 써 글자가 흐렸고 (사용자 지적),
  // 아예 안 걸면 125% 배율에서 링 그림자가 오른쪽으로 치우치고, 애니메이션이 끝나 합성이 풀릴 때 깜빡였다
  layerStill(el) {
    const done = () => {
      if (el.isConnected) el.classList.add("lg-layer-still");
    };
    const anims = el.getAnimations().filter((a) => a.playState !== "finished");
    if (!anims.length) return done();
    Promise.all(anims.map((a) => a.finished)).then(done, done);
  },
  // 캔버스: 카드 위 도구 막대는 xl 흰 유리 알약(테마), 그 안 색상 버튼을 누르면 뜨는 색 고르기는 색상 버튼을 가리키는 팝오버 (사용자 요청)
  canvasArrows(wrap) {
    const bar = wrap.querySelector(".canvas-menu");
    if (!bar || !bar.childElementCount || !bar.getClientRects().length) return;
    if (this.refractOn()) this.refractor.attach(bar, 26, false);
    const sub = bar.querySelector(":scope > .canvas-submenu");
    const color = bar.querySelector(":scope > .clickable-icon:has(.lucide-palette)") || bar.querySelector(":scope > .clickable-icon.is-active");
    if (sub && color && sub.lgSrc !== color) this.popArrow(sub, color);
  },
  // 캔버스 아래 가운데의 카드 추가 버튼 묶음을 오른쪽 조작 버튼 묶음 밑으로 옮긴다 (사용자 요청). 버튼에 걸린 끌기 동작은 요소를 옮겨도 그대로다.
  // 플러그인을 끄면 원래 자리로 돌려놓는다 (core.ts 정리)
  canvasCards(root) {
    const ctl = root.querySelector(".canvas-controls");
    const undo = ctl && ctl.querySelector(".canvas-control-item .lucide-undo-2");
    const undoGroup = undo && undo.closest(".canvas-control-group");
    if (undoGroup && !undoGroup.classList.contains("lg-canvas-undo")) undoGroup.classList.add("lg-canvas-undo");
    const cards = root.querySelector(".canvas-card-menu");
    if (!cards || !ctl || cards.parentElement === ctl) return;
    cards.lgHome = cards.parentElement;
    cards.classList.add("lg-canvas-cards");
    ctl.appendChild(cards);
  },
  // 휴대폰 서랍 맨 아래 줄에서 보이는 버튼들의 오른쪽 끝 (··· 옆의 설정·동기화 버튼)
  moreRight(btn) {
    const drawer = btn.closest(".workspace-drawer");
    const icons = drawer ? els(drawer.querySelectorAll(".workspace-drawer-header .workspace-drawer-header-icon")) : [];
    return Math.max(btn.getBoundingClientRect().right, ...icons.map((i) => i.getBoundingClientRect()).filter((r) => r.width > 0).map((r) => r.right));
  },
  // 휴대폰에서 시트가 아니라 그 자리에 뜨는 목록 메뉴 (Obsidian 1.16.2 가 select 를 이렇게 연다. 서랍의 보관함 이름).
  // 보관함 이름은 데스크톱 보관함 버튼과 같은 점에서 메뉴가 펼쳐져 이름 자리를 덮는다. 이름은 글자라 움직이지 않는다 (사용자 요청)
  phonePop(menu) {
    const doc = menu.ownerDocument;
    const src = menu.matches(".lg-more-menu") ? doc.querySelector(`${PHONE_MORE}.has-active-menu`) : doc.querySelector("select.has-active-menu");
    if (!src) return;
    this.phoneSubs(menu);
    menu.classList.add("lg-menu-morph");
    menu.style.removeProperty("max-height");
    if (src.instanceOf(HTMLSelectElement)) src.lgPickIdx = src.selectedIndex;
    const name = src.closest(PHONE_VAULT);
    if (name) menu.setCssStyles({ minWidth: "250px" });
    const shield = createDiv({ cls: [INJECTED, "lg-sub-shield"] });
    shield.addEventListener("mousedown", (e) => e.stopPropagation());
    shield.addEventListener("click", (e) => {
      e.stopPropagation();
      this.tellMenus(doc.body, "click");
    });
    doc.body.insertBefore(shield, menu);
    menu.lgLift = () => {
      menu.lgLift = null;
      shield.remove();
    };
    try {
      this.morphMenu(menu, name || src);
    } catch (err) {
      console.error("[glass-shelf] menu", err);
    } finally {
      menu.classList.add("lg-menu-ready");
      this.menuHi(menu);
      this.layerStill(menu);
      menu.lgReady = true;
    }
  },
  // 메뉴가 닫히면(Obsidian 이 떼어 낸 직후, 그리기 전) 똑같은 사본을 띄워 사라지는 모습을 그린다.
  // 보통 메뉴는 커졌던 기준점으로 줄며 흐려지고, 보관함 메뉴는 중간 지점으로 줄어든 뒤
  // 버튼이 거기서 나타나 메뉴 반대쪽으로 관성으로 지나쳤다가 제자리로 온다
  closeMenu(menu, doc) {
    if (menu.lgSnap) return;
    const lift = menu.lgLift;
    const rides = !!lift && menu.matches(".lg-row-menu") && menu.lgReady && !menu.lgReplaced;
    if (lift && !rides) lift();
    if (menu.lgRow && !menu.lgReplaced) menu.lgRow.classList.remove("lg-row-focus");
    if (!menu.lgReady || menu.lgReplaced) return;
    try {
      const win = doc.defaultView || window;
      const ghost = menu.cloneNode(true);
      ghost.classList.add("lg-menu-ghost");
      doc.body.appendChild(ghost);
      win.setTimeout(() => ghost.remove(), 900);
      if (menu.lgKey) this.lastShut = { key: menu.lgKey, rect: ghost.getBoundingClientRect(), t: win.performance.now(), ghost };
      const src = menu.lgSrc;
      if (menu.lgMorph && src && src.isConnected) {
        const { ux, uy, dot, anchor } = menu.lgMorph;
        const r = ghost.getBoundingClientRect();
        const mr = parseFloat(win.getComputedStyle(ghost).borderTopLeftRadius) || 22;
        const full = { left: r.left, top: r.top, width: r.width, height: r.height, radius: mr };
        const drop = src.matches("select");
        const inner = ghost.querySelector(".menu-scroll");
        if (import_obsidian11.Platform.isPhone) this.scaleBox(ghost, inner, dot, full, false).onfinish = () => ghost.remove();
        else {
          if (inner) this.pinSize(inner);
          if (inner) inner.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 60, easing: "ease-in", fill: "forwards" });
          this.shrinkBox(ghost, inner && !drop ? [{ el: inner, anchor: anchor || "left", layout: true }] : [], full, dot).onfinish = () => ghost.remove();
        }
        if (src.lgHide) {
          src.lgHide.cancel();
          src.lgHide = null;
        }
        if (!drop && !src.matches(PHONE_VAULT)) this.dashBack(src, ux, uy, 110);
      } else if (rides && lift) {
        lift(ghost);
      } else {
        let top = menu;
        while (top.lgParent && !top.lgParent.isConnected) top = top.lgParent;
        const o = top.lgOrigin;
        if (o) {
          const r = ghost.getBoundingClientRect();
          ghost.style.transformOrigin = `${(o.x - r.left).toFixed(1)}px ${(o.y - r.top).toFixed(1)}px`;
        }
        ghost.animate(
          [
            { opacity: 1, transform: "scale(1)" },
            { opacity: 0, transform: "scale(0.5)" }
          ],
          { duration: 110, easing: EASE.exit, fill: "forwards" }
        ).onfinish = () => ghost.remove();
      }
    } catch (err) {
      console.error("[glass-shelf] menu-close", err);
    }
  },
  // 버튼이 메뉴를 연다. 이 버튼이 연 메뉴가 열려 있으면 새로 열지 않고 닫는다.
  // 메뉴는 이 버튼을 부모(setParentElement)로 두므로, 열려 있는 동안 Obsidian 이 버튼에 has-active-menu 를 붙인다
  // (CSS: 버튼 기호가 회색. Obsidian 기본 버튼과 같은 표시)
  toggleMenu(el, open) {
    const wasOpen = el.lgWasOpen;
    el.lgWasOpen = false;
    if (wasOpen || el.classList.contains("has-active-menu")) {
      this.tellMenus(el, "click");
      return;
    }
    open();
  },
  // Obsidian 메뉴는 창의 mousedown·click 으로 바깥 누름을 알아채 닫힌다. 버튼은 이벤트 전파를 막으므로 창에 따로 알린다.
  // mousedown: 부모가 이 버튼인 메뉴는 두고 나머지를 닫는다. click: 이 버튼이 연 메뉴도 닫는다
  tellMenus(el, type) {
    try {
      const win = el.ownerDocument.defaultView || window;
      const ev = new win.MouseEvent(type, { bubbles: false, cancelable: true });
      Object.defineProperty(ev, "targetNode", { value: el });
      Object.defineProperty(ev, "target", { value: el });
      win.dispatchEvent(ev);
    } catch (err) {
      console.error("[glass-shelf] menus", err);
    }
  },
  // 버튼이 메뉴를 여는지: 정렬 버튼(이름·기호)이거나, 전에 눌렀을 때 메뉴가 열렸던 버튼
  opensMenu(b) {
    const label = b.getAttribute("aria-label") || "";
    if (this.menuButtons && this.menuButtons.has(label)) return true;
    const svg = b.querySelector("svg");
    const icon = svg ? strs(svg.classList).join(" ") : "";
    return /정렬|sort/i.test(label) || /lucide-(sort|arrow-up-narrow|arrow-down-narrow|arrow-up-down|ellipsis|more-horizontal)/.test(icon);
  },
  // 메뉴 항목 목록 읽기: 제목·기호·체크·비활성·구분선
  readMenu(m) {
    return els(m.querySelectorAll(".menu-item, .menu-separator")).map((el) => {
      if (el.classList.contains("menu-separator")) return { sep: true };
      const svg = el.querySelector(".menu-item-icon:not(.mod-checked) svg");
      const icon = svg ? strs(svg.classList).find((c) => c.startsWith("lucide-")) : null;
      return {
        title: ((el.querySelector(".menu-item-title") || el).textContent || "").trim(),
        icon,
        checked: el.classList.contains("mod-checked") || !!el.querySelector(".mod-checked"),
        disabled: el.classList.contains("is-disabled")
      };
    });
  },
  // 버튼이 여는 Obsidian 메뉴를 보이지 않게 열어 run(메뉴)을 한 뒤 닫는다 (run 이 항목을 누르면 Obsidian 이 알아서 닫는다).
  // 이 메뉴는 애니메이션·닫힘 사본을 만들지 않는다 (lgSnap: setupMenu·closeMenu 가 건너뛴다)
  withHiddenMenu(b, run) {
    return new Promise((resolve) => {
      const doc = b.ownerDocument;
      const win = doc.defaultView || window;
      const head = b.closest(".nav-header");
      const before = new Set(doc.querySelectorAll(".menu"));
      doc.body.classList.add("lg-menu-snap");
      if (head) head.classList.add("lg-nav-proxy");
      let m = null;
      try {
        b.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true, view: win }));
        m = els(doc.querySelectorAll(".menu")).find((x) => !before.has(x)) || null;
      } catch (err) {
        console.error("[glass-shelf] nav menu", err);
      }
      const done = (v) => {
        doc.body.classList.remove("lg-menu-snap");
        if (head) head.classList.remove("lg-nav-proxy");
        resolve(v);
      };
      if (!m) return done(null);
      const menu = m;
      menu.lgSnap = true;
      win.setTimeout(() => {
        let v = null;
        try {
          v = run(menu);
        } catch (err) {
          console.error("[glass-shelf] nav menu", err);
        }
        if (menu.isConnected) this.tellMenus(b, "click");
        win.setTimeout(() => {
          if (menu.isConnected) menu.remove();
          done(v);
        }, menu.isConnected ? 40 : 0);
      }, 40);
    });
  },
  // 검색 탭의 추가 옵션 버튼 (Obsidian 1.16.2 부터): 원래 버튼은 테마가 숨겨 자리가 없어, 대신 누르면 메뉴가 화면 왼쪽 위에 열린다.
  // 보기의 추가 옵션 메뉴를 보이는 버튼(anchor) 기준으로 연다. 이 버튼이 아니거나 옛 버전이면 false
  openViewMore(b, anchor) {
    if (!b.matches(".search-row > .clickable-icon") || !b.querySelector(".lucide-ellipsis, .lucide-more-horizontal")) return false;
    const leaves = [];
    this.app.workspace.iterateAllLeaves((l) => void leaves.push(l));
    const found = leaves.find((l) => l.view.containerEl.contains(b));
    if (!found || typeof found.onOpenMoreOptionsMenu !== "function") return false;
    found.onOpenMoreOptionsMenu(anchor);
    return true;
  },
  // 원래 버튼을 대신 눌러 준다. 원래 버튼이 여는 메뉴(정렬 등)는 anchor 아래(drop 만큼 띄워)에 뜬다.
  // Obsidian 메뉴는 부모로 정한 버튼이 화면에 없으면(0.5초마다 확인) 스스로 닫힌다. 버튼 줄은 숨겨 두었으므로
  // 메뉴가 떠 있는 동안 버튼 줄을 보이지 않게 자리만 잡아 둔다(.lg-nav-proxy). 메뉴가 닫히면(has-active-menu 해제) 푼다
  clickOriginal(b, anchor, drop = MENU_DROP) {
    if (this.openViewMore(b, anchor)) return;
    const r = anchor.getBoundingClientRect();
    const head = b.closest(".nav-header");
    window.setTimeout(() => {
      if (head) head.classList.add("lg-nav-proxy");
      b.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window, clientX: r.left, clientY: r.bottom + drop }));
      if (!head) return;
      const release = () => head.classList.remove("lg-nav-proxy");
      if (!b.classList.contains("has-active-menu")) return release();
      (this.menuButtons || (this.menuButtons = /* @__PURE__ */ new Set())).add(b.getAttribute("aria-label") || "");
      const obs = new MutationObserver(() => {
        if (b.classList.contains("has-active-menu") && b.isConnected) return;
        obs.disconnect();
        release();
      });
      obs.observe(b, { attributes: true, attributeFilter: ["class"] });
    }, 0);
  }
};

// src/morph.ts
var easeAt = (easing, t) => {
  const e = new KeyframeEffect(null, null, { duration: 1e3, easing, fill: "both" });
  new Animation(e).currentTime = t * 1e3;
  return e.getComputedTiming().progress ?? t;
};
var SCALE_MIN = 0.35;
var morphMethods = {
  // 창이 작은 동안 안의 내용이 따라 줄지 않게 크기를 잠시 고정한다
  pinSize(el) {
    el.style.width = `${el.offsetWidth}px`;
    el.style.height = `${el.offsetHeight}px`;
    el.classList.add("lg-pinned");
  },
  unpinSize(el) {
    el.style.removeProperty("width");
    el.style.removeProperty("height");
    el.classList.remove("lg-pinned");
  },
  // 돌진한 버튼이 사라지는 지점의 작은 원 (버튼 높이의 60%)
  dotAt(x, y, h) {
    const d = h * 0.6;
    return { left: x - d / 2, top: y - d / 2, width: d, height: d, radius: d / 2 };
  },
  // 상자(left·top·width·height·모서리)를 from → to 로 바꾼다. 안의 내용(kids)은 keep 상자 기준 자리에
  // 머물도록 반대로 옮긴다 (anchor: 내용이 붙어 있는 쪽, left 또는 right)
  // 상자(left·top·width·height·모서리)를 frames 대로 바꾼다. frames: [{ box, radius?, offset?, easing? }]
  // (box 가 없으면 모서리만). 안의 내용(kids)은 keep 상자 기준 자리에 머물도록 반대로 옮긴다
  // (anchor: 내용이 붙어 있는 쪽, left 또는 right)
  boxMorph(el, kids, frames, keep, opt) {
    const meta = (fr, k) => {
      if (fr.offset != null) k.offset = fr.offset;
      if (fr.easing) k.easing = fr.easing;
      return k;
    };
    const anim = el.animate(
      frames.map((fr) => {
        const k = {};
        if (fr.box) {
          k.left = `${fr.box.left}px`;
          k.top = `${fr.box.top}px`;
          k.width = `${fr.box.width}px`;
          k.height = `${fr.box.height}px`;
        }
        const r = fr.radius != null ? fr.radius : fr.box && fr.box.radius;
        if (r != null) k.borderRadius = `${r}px`;
        return meta(fr, k);
      }),
      opt
    );
    for (const kid of kids) {
      const ax = (x) => kid.anchor === "right" ? x.left + x.width : x.left;
      kid.el.animate(
        frames.map(
          (fr) => meta(
            fr,
            !fr.box ? {} : kid.layout ? { marginLeft: `${ax(keep) - ax(fr.box)}px`, marginTop: `${keep.top - fr.box.top}px` } : { translate: `${ax(keep) - ax(fr.box)}px ${keep.top - fr.box.top}px` }
          )
        ),
        opt
      );
    }
    return anim;
  },
  // 작은 원(dot)에서 창(full)으로 넓어지며 나타난다. 넓어지는 도중엔 더 둥글다가 다 펼쳐지면 원래 곡률,
  // 살짝 지나친 크기에서 천천히 제 크기로 돌아온다. 좌표는 el 의 위치 기준 좌표계
  growBox(el, kids, dot, full, delay) {
    const grow = (p) => full[p] + (full[p] - dot[p]) * 0.02;
    const over = { left: grow("left"), top: grow("top"), width: grow("width"), height: grow("height") };
    const round = Math.min(full.width, full.height) / 2;
    const opt = { duration: 300, delay, easing: "linear", fill: "backwards" };
    el.animate([{ opacity: 0 }, { offset: 0.2, opacity: 1 }, { opacity: 1 }], opt);
    const { ux, uy } = unitVec(dot.left + dot.width / 2, dot.top + dot.height / 2, full.left + full.width / 2, full.top + full.height / 2);
    el.animate(
      [
        { translate: "0 0", easing: EASE.burst },
        { offset: 0.42, translate: `${(ux * MORPH_NUDGE).toFixed(1)}px ${(uy * MORPH_NUDGE).toFixed(1)}px`, easing: EASE.ret },
        { translate: "0 0" }
      ],
      opt
    );
    return this.boxMorph(
      el,
      kids,
      [
        { box: dot, easing: EASE.burst },
        // 펼쳐지는 도중에 가장 둥글고, 다 펼쳐질 때(지나친 지점) 이미 원래 곡률
        { radius: round, offset: 0.18, easing: "cubic-bezier(0.3, 0, 0.5, 1)" },
        { box: over, radius: full.radius, offset: 0.42, easing: EASE.ret },
        { box: full }
      ],
      full,
      opt
    );
  },
  // 휴대폰용 growBox·shrinkBox: 창 크기가 바뀌는 모습은 같지만 left·width 대신 확대(transform)로 창을 키우고,
  // 안의 목록에는 순간마다 정확히 반대 배율을 걸어 글자가 제 크기로 제자리에 있게 한다 (사용자 요청: 창 크기가 바뀌는 게 드롭다운의 핵심).
  // 크기를 바꾸면 메인 스레드가 매 프레임 배치·그리기를 다시 해 120Hz 화면을 못 따라갔다 (사용자 지적: 렉. 휴대폰 녹화 측정,
  // 펼치는 동안 프레임 간격 평균 약 12ms). 유리판만 따로 떼어 크기를 바꾸거나 clip-path 로 가려도 같았다. 확대는 합성기 혼자 그린다.
  // 작은 창일 때 모서리도 배율만큼 작아진다. 곡률을 반대로 키워 맞추면 창을 매번 다시 그려 평균 20ms 로 더 느려져 두었다
  scaleBox(el, inner, dot, full, open) {
    const over = 1.02;
    const p = open ? (t) => t < 0.42 ? over * easeAt(EASE.burst, t / 0.42) : over + (1 - over) * easeAt(EASE.ret, (t - 0.42) / 0.58) : (t) => 1 - easeAt(EASE.exit, t);
    const opt = open ? { duration: 300, delay: 90, easing: "linear", fill: "backwards" } : { duration: 150, easing: "linear", fill: "forwards" };
    const N = Math.round(opt.duration / 7.5);
    const win = [];
    const list = [];
    for (let i = 0; i <= N; i++) {
      const k = p(i / N);
      const x = (dot.left - full.left) * (1 - k);
      const y = (dot.top - full.top) * (1 - k);
      const sx = (dot.width + (full.width - dot.width) * k) / full.width;
      const sy = (dot.height + (full.height - dot.height) * k) / full.height;
      win.push({ transform: `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})` });
      const cx = Math.max(sx, SCALE_MIN);
      const cy = Math.max(sy, SCALE_MIN);
      list.push({ transform: `scale(${(1 / cx).toFixed(4)}, ${(1 / cy).toFixed(4)}) translate(${(-x).toFixed(2)}px, ${(-y).toFixed(2)}px)` });
    }
    el.classList.add("lg-win");
    el.setCssStyles({ transformOrigin: "0 0" });
    if (inner) {
      inner.setCssStyles({ transformOrigin: `${-inner.offsetLeft - el.clientLeft}px ${-inner.offsetTop - el.clientTop}px` });
      inner.animate(list, opt);
      inner.animate([{ opacity: open ? 0 : 1 }, { opacity: open ? 1 : 0 }], open ? { duration: 100, delay: 105, easing: "ease-out", fill: "backwards" } : { duration: 80, easing: "ease-in", fill: "forwards" });
    }
    el.animate(open ? [{ opacity: 0 }, { offset: 0.2, opacity: 1 }, { opacity: 1 }] : [{ opacity: 1 }, { offset: 0.7, opacity: 1 }, { opacity: 0 }], opt);
    const anim = el.animate(win, opt);
    if (open) anim.onfinish = anim.oncancel = () => {
      el.classList.remove("lg-win");
      if (inner) inner.style.removeProperty("transform-origin");
    };
    return anim;
  },
  // 창(full)이 작은 원(dot)으로 줄며 사라진다 (반동 없이, 도중엔 더 둥글게)
  shrinkBox(el, kids, full, dot) {
    const round = Math.min(full.width, full.height) / 2;
    const opt = { duration: 150, easing: EASE.exit, fill: "forwards" };
    el.animate([{ opacity: 1 }, { offset: 0.7, opacity: 1 }, { opacity: 0 }], opt);
    return this.boxMorph(el, kids, [{ box: full }, { radius: round, offset: 0.45 }, { box: dot }], full, opt);
  },
  // 알약 버튼(가로가 긴 것)이 원이 되려면 유리 층을 양옆에서 얼마나 줄여야 하는지. 원형 버튼이면 0
  pillInset(el) {
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    if (el.matches(".lg-kb-group")) return (w - h * KB_PILL_DOT) / 2;
    return el.matches(".workspace-drawer-vault-switcher") && w > h * 1.3 ? (w - h) / 2 : 0;
  },
  // 버튼이 흐려지고 나타나는 효과. 요소 자체의 opacity 를 움직이면 그동안 요소가 뒤 화면을 떠 오는 경계(Backdrop Root)가 되어
  // 유리 층(::after)의 채움·색조·굴절이 꺼졌다가 애니메이션이 끝나야 돌아온다. 그래서 유리 층과 안의 내용에 따로 건다.
  // 유리 층이 없는 묶음(그래프 버튼들)은 그 안의 버튼마다 같은 방식으로 건다
  fadeParts(el, frames, opt) {
    if (el.lgFade) el.lgFade.forEach((a) => a.cancel());
    const win = el.ownerDocument.defaultView || window;
    const glassy = (n) => win.getComputedStyle(n, "::after").backdropFilter !== "none";
    const anims = [];
    const walk = (n, top) => {
      if (n.classList.contains("lg-hover-glass")) return;
      if (glassy(n)) {
        anims.push(n.animate(frames, { ...opt, pseudoElement: "::after" }));
        for (const c of n.children) walk(c, false);
      } else if (top) {
        for (const c of n.children) walk(c, false);
      } else {
        anims.push(n.animate(frames, opt));
      }
    };
    walk(el, true);
    el.lgFade = anims;
  },
  // 버튼이 (ux, uy) 방향으로 MORPH_DASH 만큼 움직이며 투명하게 사라진다 (사라진 채로 남는다)
  dashOut(el, ux, uy) {
    const d = MORPH_DASH;
    el.classList.add("lg-dashed");
    const c = this.pillInset(el);
    const slow = el.matches(".lg-kb-group");
    const dur = slow ? KB_DASH_MS : 160;
    if (el.lgGlassAnim) el.lgGlassAnim.cancel();
    el.lgGlassAnim = c ? el.animate([{ left: "0px", right: "0px" }, { left: `${c}px`, right: `${c}px` }], {
      duration: slow ? dur * 0.7 : dur,
      easing: "cubic-bezier(0.4, 0, 0.6, 1)",
      fill: "forwards",
      pseudoElement: "::after"
    }) : null;
    const opt = { duration: dur, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "forwards" };
    this.fadeParts(el, slow ? [{ opacity: 1 }, { offset: 0.7, opacity: 1 }, { opacity: 0 }] : [{ opacity: 1 }, { opacity: 0 }], opt);
    if (slow) {
      for (const k of el.children) el.lgFade?.push(k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 90, easing: "ease-in", fill: "forwards" }));
    }
    const out = this.dashMove(el, [{ translate: "0 0" }, { translate: `${(ux * d).toFixed(1)}px ${(uy * d).toFixed(1)}px` }], opt);
    out.id = "lg-dash-out";
    return out;
  },
  // 사라졌던 버튼이 돌진했던 자리에서 나타나 제자리를 반대쪽으로 MORPH_OVERSHOOT 만큼 지나쳤다가 돌아온다
  dashBack(el, ux, uy, delay) {
    const d = MORPH_DASH;
    el.classList.remove("lg-dashed");
    const o = MORPH_OVERSHOOT;
    if (el.lgGlassAnim) {
      el.lgGlassAnim.cancel();
      el.lgGlassAnim = null;
    }
    const c = this.pillInset(el);
    if (c) {
      el.animate(
        [
          { left: `${c}px`, right: `${c}px` },
          { offset: 0.6, left: "-2px", right: "-2px" },
          { left: "0px", right: "0px" }
        ],
        { duration: 360, delay, easing: "ease-out", fill: "backwards", pseudoElement: "::after" }
      );
    }
    const opt = { duration: 360, delay, easing: "ease-out", fill: "backwards" };
    this.fadeParts(el, [{ opacity: 0 }, { offset: 0.3, opacity: 1 }, { opacity: 1 }], opt);
    const back = this.dashMove(
      el,
      [
        { translate: `${(ux * d).toFixed(1)}px ${(uy * d).toFixed(1)}px` },
        { offset: 0.6, translate: `${(-ux * o).toFixed(1)}px ${(-uy * o).toFixed(1)}px` },
        { translate: "0 0" }
      ],
      opt
    );
    back.id = "lg-dash-back";
    return back;
  },
  // 돌진 움직임
  dashMove(el, frames, opt) {
    return el.animate(frames, opt);
  },
  // 그래프 설정 창: 설정 버튼(원)이 창의 오른쪽 위 꼭짓점. 버튼은 창 가운데를 향해 돌진하며 사라지고,
  // 둘 사이 중간 지점에서 창이 넓어져 나온다. 창 크기만 바뀌고 안의 내용은 제자리에 있다.
  // 창은 부모 안의 절대 위치라, 화면 좌표를 부모 기준 좌표로 바꿔 움직인다
  graphBoxes(gc, panel, btn) {
    const op = gc.offsetParent || gc.parentElement || gc.ownerDocument.body;
    const o = op.getBoundingClientRect();
    const ox = o.left + op.clientLeft;
    const oy = o.top + op.clientTop;
    const win = gc.ownerDocument.defaultView || window;
    const radius = parseFloat(win.getComputedStyle(gc).borderTopLeftRadius) || btn / 2;
    const full = { left: panel.left - ox, top: panel.top - oy, width: panel.width, height: panel.height, radius };
    const gx = panel.right - btn / 2;
    const gy = panel.top + btn / 2;
    const { ux, uy } = unitVec(gx, gy, panel.left + panel.width / 2, panel.top + panel.height / 2);
    const dot = this.dotAt(gx + ux * MORPH_DASH - ox, gy + uy * MORPH_DASH - oy, btn);
    return { full, dot, ux, uy };
  },
  // 창 안의 내용: 흐르는 부분(설정 묶음)은 왼쪽, 닫기·초기화 버튼은 오른쪽에 붙어 있다
  graphKids(el) {
    return els(el.children).map((c) => ({ el: c, anchor: c.classList.contains("graph-controls-button") ? "right" : "left" }));
  },
  graphOpen(gc) {
    if (!gc || !gc.parentElement) return;
    const parent = gc.parentElement;
    try {
      const doc = gc.ownerDocument;
      const win = doc.defaultView || window;
      const btn = parseFloat(win.getComputedStyle(doc.body).getPropertyValue("--lg-btn")) || 34;
      const ghost = gc.cloneNode(true);
      ghost.classList.add("lg-graph-ghost");
      parent.appendChild(ghost);
      win.setTimeout(() => ghost.remove(), 900);
      win.requestAnimationFrame(() => {
        if (gc.classList.contains("is-close")) return ghost.remove();
        const box = this.graphBoxes(gc, gc.getBoundingClientRect(), btn);
        this.dashOut(ghost, box.ux, box.uy).onfinish = () => ghost.remove();
        const kids = this.graphKids(gc);
        const fixed = kids.filter((k) => k.anchor === "left").map((k) => {
          k.el.style.width = `${k.el.offsetWidth}px`;
          return k.el;
        });
        const tgs = gc.querySelectorAll(".checkbox-container");
        tgs.forEach((t) => t.classList.add("lg-tg-float"));
        const anim = this.growBox(gc, kids, box.dot, box.full, 90);
        const done = () => {
          fixed.forEach((c) => c.style.removeProperty("width"));
          win.requestAnimationFrame(() => win.requestAnimationFrame(() => tgs.forEach((t) => t.classList.remove("lg-tg-float"))));
        };
        anim.onfinish = done;
        anim.oncancel = done;
      });
    } catch (err) {
      console.error("[glass-shelf] graph-open", err);
    }
  },
  // 닫기: 열린 창의 사본이 중간 지점의 원으로 줄어 사라지고, 접힌 버튼들이 거기서 나타나
  // 반대쪽으로 조금 지나쳤다가 제자리로 온다
  graphClose(gc) {
    if (!gc || gc.classList.contains("is-close") || !gc.parentElement) return;
    const parent = gc.parentElement;
    try {
      const doc = gc.ownerDocument;
      const win = doc.defaultView || window;
      const btn = parseFloat(win.getComputedStyle(doc.body).getPropertyValue("--lg-btn")) || 34;
      const box = this.graphBoxes(gc, gc.getBoundingClientRect(), btn);
      const ghost = gc.cloneNode(true);
      ghost.classList.add("lg-graph-ghost");
      parent.appendChild(ghost);
      win.setTimeout(() => ghost.remove(), 900);
      const kids = this.graphKids(ghost);
      kids.forEach((k) => {
        if (k.anchor === "left") k.el.style.width = `${k.el.offsetWidth}px`;
        k.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 60, easing: "ease-in", fill: "forwards" });
      });
      this.shrinkBox(ghost, kids, box.full, box.dot).onfinish = () => ghost.remove();
      win.requestAnimationFrame(() => this.dashBack(gc, box.ux, box.uy, 110));
    } catch (err) {
      console.error("[glass-shelf] graph-close", err);
    }
  }
};

// src/folders.ts
var import_obsidian12 = require("obsidian");
var TAB_ICON_CONTRAST = 3;
var NN_BG_CHECK_MS = 2e3;
var glyphKey = (type) => type.toLowerCase().replace(/[^a-z0-9-]/g, "_");
var GLYPH_INK = "rgb(0 0 0 / 0.4)";
var glyphInk = (rgb) => `rgb(${rgb.map((v) => Math.round(v * 0.72)).join(" ")} / 0.92)`;
var glyphUrl = (body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-0.3 -0.3 14.6 17.6'>${body}</svg>`)}")`;
var GLYPH_FALLBACK = {
  base: (c) => `<rect x='2.8' y='7.3' width='8.4' height='6.9' rx='1.3' fill='none' stroke='${c}' stroke-width='1.3'/><path d='M2.8 10.1h8.4M6.3 10.1v4.1' fill='none' stroke='${c}' stroke-width='1.3' stroke-linecap='round'/>`,
  canvas: (c) => [[2.8, 7.3, 3.5, 6.9], [7.7, 7.3, 3.5, 2.8], [7.7, 11.5, 3.5, 2.7]].map(([x, y, w, h]) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' rx='0.9' fill='none' stroke='${c}' stroke-width='1.3'/>`).join(""),
  kanban: (c) => [[2.6, 7.2], [5.75, 4.6], [8.9, 5.9]].map(([x, h]) => `<rect x='${x}' y='7.2' width='2.5' height='${h}' rx='0.8' fill='${c}'/>`).join(""),
  draw: (c) => `<path d='M3.4 14l.6-2.6 5.6-5.6 2 2-5.6 5.6z M8.3 7.1l2 2' fill='none' stroke='${c}' stroke-width='1.3' stroke-linejoin='round' stroke-linecap='round'/>`
};
var foldersMethods = {
  // 폴더 기호 색 (CSS: --lg-folder-icon). 파랑은 테마의 기호를 그대로 쓴다.
  // 그 밖의 색은 테마 파랑 폴더와 같은 짜임으로 다시 그린다: 앞판 아래 = 고른 색, 앞판 위 = 흰색 22%, 뒤판 = 검정 15%, 빛 선 = 흰색 55%
  applyFolderColor(doc) {
    const b = doc.body;
    if (!b) return;
    const s = this.settings;
    if (s.folderColor === "accent" || s.folderColor === "custom") b.setCssProps({ "--lg-folder-tint": s.folderColor === "accent" ? "var(--interactive-accent)" : s.folderColorCustom });
    else b.style.removeProperty("--lg-folder-tint");
    if (s.folderColor !== "accent" && s.folderColor !== "custom") return b.style.removeProperty("--lg-folder-icon");
    const rgb = resolveRgb(doc, s.folderColor === "accent" ? "var(--interactive-accent)" : s.folderColorCustom);
    if (!rgb) return b.style.removeProperty("--lg-folder-icon");
    b.style.setProperty("--lg-folder-icon", folderIconUrl(rgb));
  },
  // ---------- 폴더 색 ----------
  // 색은 폴더 이름 기준: 공유 설정(data.json)의 folderColorsByName { 폴더 이름: "#hex" }. 이름이 같은 폴더는 어디에 있든
  // (최상위 포함) 같은 색이고, 같은 이름으로 새로 만든 폴더도 바로 그 색이 된다 (사용자 요청. PARA 범주마다 같은 분야 폴더가 생긴다).
  // 예전 경로 기준(folderColors)은 한 번 이름 기준으로 옮긴다.
  // 파일 탐색기의 색 지정 폴더(.nav-folder)에 lg-fc 클래스와 변수(--lg-fc 색, --lg-folder-icon 그 색 기호)를 붙이면
  // 하위 폴더는 변수를 물려받아 같은 색이 된다 (하위에 따로 지정한 색이 있으면 그 색). 글자·화살표·세로줄은 CSS(styles.css)가 칠한다.
  // :has() 로 경로를 찾지 않으려고 플러그인이 요소에 직접 붙인다 (넓은 범위 :has 는 끌기 렉)
  async setupFolderColors(raw) {
    if (!raw.folderColorsByName || typeof raw.folderColorsByName !== "object") {
      const byPath = raw.folderColors && typeof raw.folderColors === "object" ? raw.folderColors : null;
      const byName = {};
      for (const [path, hex] of Object.entries(byPath || {})) if (hexToRgb(hex)) byName[path.split("/").pop() || path] = hex;
      this.shared.folderColorsByName = byName;
      delete this.shared.folderColors;
      await this.saveData(this.shared);
    }
    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (!(file instanceof import_obsidian12.TFolder) || file.isRoot()) return;
        menu.addItem((item) => item.setTitle(tr("\uD3F4\uB354 \uC0C9", "Folder color")).setIcon("palette").onClick(() => this.pickFolderColor(file)));
      })
    );
    const nameUsed = (name) => this.app.vault.getAllFolders().some((f) => f.name === name);
    this.registerEvent(
      this.app.vault.on("rename", (file, oldPath) => {
        if (!(file instanceof import_obsidian12.TFolder)) return;
        const map = this.shared.folderColorsByName;
        const oldName = oldPath.split("/").pop();
        if (oldName === file.name || !map[oldName] || nameUsed(oldName)) return;
        if (!map[file.name]) map[file.name] = map[oldName];
        delete map[oldName];
        void this.saveFolderColors();
      })
    );
    this.registerEvent(
      this.app.vault.on("delete", (file) => {
        if (!(file instanceof import_obsidian12.TFolder)) return;
        const map = this.shared.folderColorsByName;
        if (!map[file.name] || nameUsed(file.name)) return;
        delete map[file.name];
        void this.saveFolderColors();
      })
    );
    this.app.workspace.onLayoutReady(() => this.requestFolderColors());
  },
  async saveFolderColors() {
    await this.saveData(this.shared);
    this.requestFolderColors(true);
    this.requestRefresh();
  },
  // 문서가 든 폴더의 색: 가장 가까운 색 지정 폴더(이름 기준)의 색. 파일 탐색기에서 하위 폴더·문서가 물려받는 색과 같다. 없으면 빈 문자열
  folderColorOf(path) {
    const map = this.shared && this.shared.folderColorsByName || {};
    const parts = path.split("/");
    parts.pop();
    for (let i = parts.length - 1; i >= 0; i--) if (map[parts[i]]) return map[parts[i]];
    return "";
  },
  // 폴더 색 탭 줄의 색: 문서가 든 폴더의 색 그대로 (사용자 요청: 바탕색을 섞지 않는다). 사이드바에 Notebook Navigator 가 보이면
  // 그 플러그인에서 정한 폴더 배경색을 쓴다 (사용자 요청). 끄거나 휴대폰이거나 색이 없으면 빈 문자열
  folderTintOf(view) {
    if (!this.settings.folderTint || import_obsidian12.Platform.isPhone || !(view instanceof import_obsidian12.FileView) || !view.file) return "";
    const path = view.file.path;
    if (this.nnShown()) {
      const nn = this.nnBg;
      return nn ? nn.fileColors[path] || this.nnColorOf(nn.colors, path) : "";
    }
    return this.folderColorOf(path);
  },
  // 폴더 색 탭 줄의 알약 색: Notebook Navigator 가 보이고 그 플러그인에서 폴더 글자색(색상)을 정했으면 그 색 (사용자 요청).
  // 배경색·글자색 모두 문서에 따로 정한 색이 폴더 색보다 앞선다 (사용자 요청)
  // 알약은 이 색을 기준으로 칠하고, 유리판은 배경색(folderTintOf)을 따른다. 없으면 빈 문자열
  folderPillOf(view) {
    if (!this.settings.folderTint || import_obsidian12.Platform.isPhone || !(view instanceof import_obsidian12.FileView) || !view.file || !this.nnShown()) return "";
    const nn = this.nnBg;
    return nn ? nn.fileText[view.file.path] || this.nnColorOf(nn.text, view.file.path) : "";
  },
  // 사이드바에 Notebook Navigator 가 보이는지. 보이면 그 플러그인의 폴더 색을 읽어 둔다(loadNnBg)
  nnShown() {
    const shown = this.app.workspace.getLeavesOfType("notebook-navigator").some((l) => !!l.tabHeaderEl && l.tabHeaderEl.classList.contains("is-active") && l.view.containerEl.closest(".is-sidedock-collapsed") === null && l.view.containerEl.isConnected);
    if (shown) this.loadNnBg();
    return shown;
  },
  // Notebook Navigator 경로별 색에서 문서가 든 폴더의 색: 가장 가까운 폴더부터, 물려받기를 끈 경우 바로 위 폴더만
  nnColorOf(map, path) {
    const parts = path.split("/");
    parts.pop();
    for (let i = parts.length; i > 0; i--) {
      const hex = map[parts.slice(0, i).join("/")];
      if (hex) return hex;
      if (this.nnBg && !this.nnBg.inherit) break;
    }
    return "";
  },
  // Notebook Navigator 설정 파일(data.json)에서 폴더 배경색을 읽어 둔다. 파일이 바뀌었을 때만 다시 읽고, 읽으면 탭 줄을 다시 칠한다
  loadNnBg() {
    const now = Date.now();
    if (now - (this.nnBgAt || 0) < NN_BG_CHECK_MS) return;
    this.nnBgAt = now;
    const adapter = this.app.vault.adapter;
    const file = `${this.app.vault.configDir}/plugins/notebook-navigator/data.json`;
    void (async () => {
      try {
        const st = await adapter.stat(file);
        if (!st || this.nnBg && this.nnBg.mtime === st.mtime) return;
        const d = JSON.parse(await adapter.read(file));
        this.nnBg = {
          colors: d.folderBackgroundColors || {},
          text: d.folderColors || {},
          fileColors: d.fileBackgroundColors || {},
          fileText: d.fileColors || {},
          inherit: d.inheritFolderColors !== false,
          mtime: st.mtime
        };
        if (!this.unloaded) this.requestRefresh();
      } catch {
      }
    })();
  },
  // 편집창 탭·문서 제목의 기호(Iconic 플러그인이 넣은 것)도 파일 탐색기처럼 폴더 색을 물려받는다 (사용자 요청). 탭과 보기 칸에 .lg-tab-fc 와 --lg-tab-fc 를 단다.
  // Iconic 에서 색을 고르면 기호에 직접 칠해져 그 색이 우선이다
  tabFolderColor(leaf) {
    const head = leaf.tabHeaderEl;
    if (!head) return;
    const v = leaf.view;
    let path = v instanceof import_obsidian12.FileView && v.file ? v.file.path : "";
    if (!path) {
      const st = leaf.getViewState();
      const f = st && st.state ? st.state.file : null;
      if (typeof f === "string") path = f;
    }
    const hex = path ? this.folderColorOf(path) : "";
    for (const el of [head, v && v.containerEl]) {
      if (!el) continue;
      el.classList.toggle("lg-tab-fc", !!hex);
      if (hex) {
        if (el.style.getPropertyValue("--lg-tab-fc") !== hex) el.style.setProperty("--lg-tab-fc", hex);
      } else el.style.removeProperty("--lg-tab-fc");
    }
    this.tabIconFix(head);
  },
  // 편집창 탭의 Iconic 기호가 폴더 색을 물려받아 탭 줄 판과 색이 비슷하면(대비 TAB_ICON_CONTRAST 미만) 색상·채도는 두고 명도만 옮긴 색을
  // --lg-tab-ic 로 단다 (사용자 요청: 그림자·바탕 사각형 대신, 어느 판 색·모드에서도). 판은 칠한 탭 줄이면 그 색, 아니면 편집창 바탕색.
  // Iconic 에서 직접 고른 색(기호에 바로 칠한 색)은 건드리지 않는다
  tabIconFix(head) {
    const fc = head.style.getPropertyValue("--lg-tab-fc");
    const icon = head.querySelector(".workspace-tab-header-inner-icon.iconic-icon");
    const tabs = head.closest(".workspace-tabs");
    let fix = null;
    if (fc && icon && tabs && tabs.closest(".mod-root")) {
      const doc = head.ownerDocument;
      const tint = tabs.classList.contains("lg-web-tinted") ? tabs.style.getPropertyValue("--lg-web-tint") : "";
      const fg = resolveRgb(doc, fc);
      const bg = resolveRgb(doc, tint || "var(--background-primary)");
      if (fg && bg) fix = contrastFix(fg, bg, TAB_ICON_CONTRAST);
    }
    if (fix) {
      if (head.style.getPropertyValue("--lg-tab-ic") !== fix) head.style.setProperty("--lg-tab-ic", fix);
    } else head.style.removeProperty("--lg-tab-ic");
  },
  // 색 고르기: 그 이름에 색을 정한다 (같은 이름 폴더 모두)
  pickFolderColor(folder) {
    const map = this.shared.folderColorsByName;
    new FolderColorModal(this.app, folder, map[folder.name], (hex) => {
      if (hex) map[folder.name] = hex;
      else delete map[folder.name];
      const n = this.app.vault.getAllFolders().filter((f) => f.name === folder.name).length;
      if (n > 1) new import_obsidian12.Notice(tr(`'${folder.name}' \uC774\uB984\uC758 \uD3F4\uB354 ${n}\uAC1C\uC5D0 ${hex ? "\uC0C9\uC744 \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4." : "\uC9C0\uC815\uD55C \uC0C9\uC744 \uC9C0\uC6E0\uC2B5\uB2C8\uB2E4."}`, `${hex ? "Applied the color to" : "Cleared the color of"} ${n} folders named '${folder.name}'.`));
      void this.saveFolderColors();
    }, this.folderPalette()).open();
  },
  // 색 고르기 창의 팔레트: 설정에서 고친 것(공유 data.json 의 folderPalette [[이름, "#hex"], …]), 없으면 기본(FOLDER_PALETTE)
  folderPalette() {
    const p = this.shared && this.shared.folderPalette;
    return Array.isArray(p) ? p : FOLDER_PALETTE;
  },
  // 아직 폴더 색·줄무늬 감시를 달지 않은 파일 탐색기 목록이 있는지
  hasNewExplorer() {
    if (!this.fcWatched) return true;
    for (const doc of this.docs) {
      for (const list of doc.querySelectorAll('.workspace-leaf-content[data-type="file-explorer"] .nav-files-container:not(.lg-lift-shell)')) if (!this.fcWatched.has(list)) return true;
    }
    return false;
  },
  // 이 이름을 쓰는 폴더 수
  folderCount(name) {
    return this.app.vault.getAllFolders().filter((f) => f.name === name).length;
  },
  // 폴더가 새로 그려질 때(펼치기·새 폴더) 다시 칠한다. 파일 탐색기 목록마다 한 번 감시를 단다
  requestFolderColors(all) {
    if (this.unloaded) return;
    if (all) this.fcAll = true;
    if (this.fcFrame) return;
    this.fcFrame = window.requestAnimationFrame(() => {
      this.fcFrame = 0;
      const full = !!this.fcAll;
      this.fcAll = false;
      this.applyFolderColors(full);
    });
  },
  // Iconic 플러그인(사용자 설치)이 기호를 넣은 줄에 lg-iconic 을 단다. Iconic 은 줄 바로 아래의 .tree-item-icon(폴더는 Obsidian 펼침 화살표,
  // 문서는 새로 만든 칸)에 기호를 넣고 iconic-icon 을 붙인다. 테마는 이 표시로 문서 줄의 종이 아이콘을 빼고 Iconic 기호를 폴더 화살표처럼
  // 폴더 색으로 칠한다 (사용자 요청). 요소는 옮기지 않는다: Iconic 이 다시 그릴 때 그 자리에서 찾는다. :has() 대신 표시를 단다(목록 렉)
  markIconicRow(icon) {
    const row = icon.parentElement;
    if (!row || !row.classList.contains("tree-item-self")) return;
    const on = icon.classList.contains("iconic-icon");
    if (row.classList.contains("lg-iconic") !== on) row.classList.toggle("lg-iconic", on);
  },
  markIconic(records) {
    for (const r of records) {
      const t = r.target;
      if (r.type === "attributes") {
        if (t.classList && t.classList.contains("tree-item-icon")) this.markIconicRow(t);
        continue;
      }
      for (const nd of els(r.addedNodes).filter(isEl)) {
        if (nd.classList.contains("tree-item-icon")) this.markIconicRow(nd);
        else nd.querySelectorAll(".tree-item-self > .tree-item-icon").forEach((ic) => this.markIconicRow(ic));
      }
      if (els(r.removedNodes).some((nd) => isEl(nd) && nd.classList.contains("tree-item-icon")) && t.classList && t.classList.contains("lg-iconic")) t.classList.remove("lg-iconic");
    }
  },
  applyFolderColors(full) {
    const map = this.shared && this.shared.folderColorsByName || {};
    if (!this.fcWatched) {
      this.fcWatched = /* @__PURE__ */ new WeakSet();
      this.register(() => {
        for (const doc of this.docs) doc.querySelectorAll(".nav-folder.lg-fc").forEach((f) => delete f.dataset.lgFc);
      });
    }
    for (const doc of this.docs) {
      for (const list of doc.querySelectorAll('.workspace-leaf-content[data-type="file-explorer"] .nav-files-container:not(.lg-lift-shell)')) {
        if (!this.fcWatched.has(list)) {
          this.fcWatched.add(list);
          const win = doc.defaultView || window;
          const obs = new win.MutationObserver((records) => {
            this.markIconic(records);
            for (const r of records) {
              if (r.target.closest && r.target.closest(".lg-stripes")) continue;
              if (r.type === "childList") {
                if (els(r.addedNodes).concat(els(r.removedNodes)).every((nd) => nd.classList && nd.classList.contains("lg-stripes"))) continue;
                return this.requestFolderColors();
              }
              if (r.target.classList.contains("tree-item-self")) this.stripeUnder(list);
              const now = r.target.classList.contains("is-collapsed");
              const was = (r.oldValue || "").split(/\s+/).includes("is-collapsed");
              if (now !== was) {
                this.followStripes(list);
                return this.requestFolderColors();
              }
            }
          });
          obs.observe(list, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"], attributeOldValue: true });
          list.querySelectorAll(".tree-item-self > .tree-item-icon").forEach((ic) => this.markIconicRow(ic));
          const hover = () => this.stripeUnder(list);
          list.addEventListener("pointerover", hover, { passive: true });
          list.addEventListener("pointerleave", hover, { passive: true });
          this.register(() => {
            list.removeEventListener("pointerover", hover);
            list.removeEventListener("pointerleave", hover);
          });
          this.observers.push(obs);
          const ro = new win.ResizeObserver(() => this.requestFolderColors());
          ro.observe(list);
          this.observers.push(ro);
        }
        for (const title of list.querySelectorAll(".nav-folder-title[data-path]")) {
          const f = title.parentElement;
          if (!f) continue;
          const hex = map[title.dataset.path.split("/").pop()];
          const was = f.dataset.lgFc || "";
          if ((hex || "") === was && !full) continue;
          if (hex) {
            const rgb = hexToRgb(hex);
            f.dataset.lgFc = hex;
            f.classList.add("lg-fc");
            f.style.setProperty("--lg-fc", hex);
            if (rgb) {
              f.style.setProperty("--lg-folder-icon", folderIconUrl(rgb));
              f.style.setProperty("--lg-file-icon", fileIconUrl(rgb));
              f.setCssProps(this.glyphProps(glyphInk(rgb)));
            }
          } else if (was) {
            delete f.dataset.lgFc;
            f.classList.remove("lg-fc");
            f.style.removeProperty("--lg-fc");
            f.style.removeProperty("--lg-folder-icon");
            f.style.removeProperty("--lg-file-icon");
            for (const p of [...f.style].filter((n) => n.startsWith("--lg-glyph-"))) f.style.removeProperty(p);
          }
        }
        this.applyGlyphs(doc, list);
        this.stripesSoon(list);
      }
    }
  },
  // 파일 탐색기 줄무늬 (사용자 요청, macOS Finder 목록 보기 참고): 한 줄 건너 한 줄에 흰 줄 (CSS: .lg-stripes, 줄 곡률 그대로).
  // 줄 자체 배경으로 칠하면 들여쓰기 세로선을 덮어서, 목록 맨 뒤 층(.lg-stripes, z-index -1)에 막대를 따로 그린다.
  // 몇째 줄인지는 Finder 처럼 보이는 줄의 순서로 센다: 처음 그려진 줄의 번호만 위치(목록 위 여백을 뺀 거리 / 줄 높이)로 정하고
  // (Obsidian 은 보이는 부분만 그린다), 그다음은 DOM 순서대로 하나씩 더한다. 예전엔 줄마다 위치로 셌는데, 열고 닫는
  // 애니메이션 중에 움직이는 줄은 위치가 줄 높이의 배수가 아니라 줄무늬가 켜졌다 꺼졌다 깜빡였다(사용자 지적).
  // 막대는 줄마다 하나씩 붙여 두고(stripeBars) 그 줄을 따라 움직인다. 열리고 닫히는 폴더 안쪽 줄은 그 폴더의 보이는 영역으로 자른다.
  // 폭은 목록 안쪽 폭에서 맨 위 단계 줄의 좌우 여백을 뺀 값 (스크롤바가 생겨도 무늬 폭이 줄 폭을 따라 들쭉날쭉하지 않게).
  // 설정에서 끄면(fileStripes) 층을 비운다
  // 문서 종류 기호 (사용자 요청): 문서마다 어느 보기가 여는지 알아내 그 보기의 아이콘을 종이 기호 안에 그린다 (테마 .lg-glyph).
  // 종류는 Obsidian 의 확장자 → 보기 목록으로 알고, md 문서는 '<보기 이름>-plugin' 속성으로 안다 (Kanban 의 kanban-plugin 처럼 플러그인들이 쓰는 관례).
  // 아이콘은 그 보기가 열릴 때 배운 것(learnViewIcons)을 쓴다. 아직 모르는 종류는 data-lg-type 만 달아 테마의 기본 기호(베이스·캔버스·칸반·Excalidraw)가 대신한다
  applyGlyphs(doc, list) {
    const reg = this.app.viewRegistry;
    const byExt = reg && reg.typeByExtension || {};
    const byType = reg && reg.viewByType || {};
    const urls = this.glyphUrlMap();
    this.glyphBodyVars(doc, urls);
    for (const title of list.querySelectorAll(".nav-file-title[data-path]")) {
      const path = title.dataset.path;
      const dot = path.lastIndexOf(".");
      let type = dot > path.lastIndexOf("/") ? byExt[path.slice(dot + 1).toLowerCase()] : void 0;
      if (type === "markdown") {
        type = void 0;
        const fm = this.app.metadataCache.getCache(path)?.frontmatter;
        if (fm) {
          for (const key of Object.keys(fm)) {
            const t = key.endsWith("-plugin") ? key.slice(0, -7) : "";
            if (t && t !== "markdown" && t in byType) {
              type = t;
              break;
            }
          }
        }
      }
      if (type) {
        if (title.dataset.lgType !== type) title.dataset.lgType = type;
      } else if (title.dataset.lgType) delete title.dataset.lgType;
      const has = !!type && urls.has(type);
      title.classList.toggle("lg-glyph", has);
      const glyph = has ? `var(--lg-glyph-v-${glyphKey(type)})` : "";
      if (title.style.getPropertyValue("--lg-glyph") !== glyph) {
        if (glyph) title.style.setProperty("--lg-glyph", glyph);
        else title.style.removeProperty("--lg-glyph");
      }
    }
  },
  // 배운 아이콘마다 종이 안에 그릴 그림(data URL). 아이콘은 Obsidian 아이콘(getIcon)을 받아 반투명 검정으로 칠한다:
  // 폴더 색으로 물든 종이 위에서는 그 색의 진한 쪽으로 보인다 (사용자 요청)
  glyphUrlMap(ink = GLYPH_INK) {
    if (!this.glyphUrls) this.glyphUrls = /* @__PURE__ */ new Map();
    const have = this.glyphUrls.get(ink);
    if (have) return have;
    const map = /* @__PURE__ */ new Map();
    for (const [type, name] of Object.entries(this.settings.viewIcons || {})) {
      const svg = (0, import_obsidian12.getIcon)(name);
      if (!svg) continue;
      const inner = svg.innerHTML.replace(/currentColor/g, ink);
      const vb = svg.getAttribute("viewBox") || "0 0 24 24";
      const vw = parseFloat(vb.split(/[\s,]+/)[2]) || 24;
      const stroked = svg.hasAttribute("stroke");
      const paint = stroked ? `fill='none' stroke='${ink}' stroke-width='${+(2.6 * vw / 24).toFixed(2)}' stroke-linecap='round' stroke-linejoin='round'` : `fill='${ink}'`;
      map.set(type, glyphUrl(`<svg x='2.5' y='6.6' width='9' height='9' viewBox='${vb}' ${paint}>${inner}</svg>`));
    }
    this.glyphUrls.set(ink, map);
    return map;
  },
  // 색 지정 폴더에 다는 기호 변수: 그 색으로 그린 기본 기호(--lg-glyph-*)와 배운 보기 아이콘(--lg-glyph-v-*)
  glyphProps(ink) {
    const props = {};
    for (const [name, draw] of Object.entries(GLYPH_FALLBACK)) props[`--lg-glyph-${name}`] = glyphUrl(draw(ink));
    for (const [type, url] of this.glyphUrlMap(ink)) props[`--lg-glyph-v-${glyphKey(type)}`] = url;
    return props;
  },
  // 문서(창)마다 body 에 종류별 그림 변수를 단다. 바뀐 게 없으면 다시 달지 않는다 (줄이 바뀔 때마다 불린다)
  glyphBodyVars(doc, urls) {
    if (!this.glyphDocs) this.glyphDocs = /* @__PURE__ */ new WeakMap();
    const sig = [...urls.keys()].join(",");
    if (!doc.body || this.glyphDocs.get(doc) === sig) return;
    this.glyphDocs.set(doc, sig);
    const props = {};
    for (const [type, url] of urls) props[`--lg-glyph-v-${glyphKey(type)}`] = url;
    doc.body.setCssProps(props);
  },
  // 열린 보기의 아이콘을 배운다: 문서를 여는 보기(마크다운 제외)의 아이콘 이름을 기억해 두고, 바뀌면 기호를 다시 그린다.
  // 문서를 여는 보기만 친다: 그 확장자를 맡은 보기이거나, md 문서의 '<보기 이름>-plugin' 속성이 가리키는 보기.
  // 개요·백링크처럼 문서에 딸린 옆 패널 보기도 FileView 라 예전엔 같이 배웠다 (측정). 그런 것은 지운다
  learnViewIcons() {
    const known = this.settings.viewIcons || {};
    const next = { ...known };
    const reg = this.app.viewRegistry;
    const byExt = reg && reg.typeByExtension || {};
    let changed = false;
    this.app.workspace.iterateAllLeaves((leaf) => {
      const v = leaf.view;
      if (!(v instanceof import_obsidian12.FileView) || !v.file) return;
      const type = v.getViewType();
      if (type === "markdown") return;
      const ext = v.file.extension.toLowerCase();
      const fm = ext === "md" ? this.app.metadataCache.getFileCache(v.file)?.frontmatter : void 0;
      const opens = byExt[ext] === type || !!fm && `${type}-plugin` in fm;
      if (!opens) {
        if (type in next) {
          delete next[type];
          changed = true;
        }
        return;
      }
      const icon = v.getIcon();
      if (!icon || next[type] === icon) return;
      next[type] = icon;
      changed = true;
    });
    if (!changed) return;
    this.settings.viewIcons = next;
    this.glyphUrls = null;
    void this.saveSettings();
    this.requestFolderColors(true);
  },
  applyStripes(list) {
    if (this.settings.fileStripes && !import_obsidian12.Platform.isMobile && !laidOut(list)) return;
    const m = this.rowExtent(list);
    let layer = list.querySelector(":scope > .lg-stripes");
    if (!this.settings.fileStripes || import_obsidian12.Platform.isMobile) {
      if (layer) layer.remove();
      list.classList.remove("lg-has-stripes");
      return;
    }
    if (!layer) {
      layer = createDiv({ cls: ["lg-stripes", INJECTED] });
      list.appendChild(layer);
    }
    list.classList.add("lg-has-stripes");
    if (!this.stripeBars) this.stripeBars = /* @__PURE__ */ new WeakMap();
    const rows = m.rows, rects = m.rects, lr = m.lr;
    const scrolled = list.scrollTop;
    const top = (rc) => rc.top - lr.top + scrolled;
    let step = list.lgStripeStep || 0;
    if (!step) {
      step = Infinity;
      for (let i = 1; i < rects.length; i++) {
        const d = rects[i].top - rects[i - 1].top;
        if (d > 4 && d < step) step = d;
      }
      if (!isFinite(step)) step = rows[0] && rows[0].offsetHeight || 28;
      else list.lgStripeStep = step;
    }
    const pad = parseFloat(getComputedStyle(list).paddingTop) || 0;
    const left = `${m.gl + list.scrollLeft}px`;
    const width = `${list.clientWidth - m.gl}px`;
    const k0 = rows.length ? Math.round((top(rects[0]) - pad) / step) : 0;
    const ends = /* @__PURE__ */ new Map();
    const endOf = (c) => {
      let v = ends.get(c);
      if (v === void 0) ends.set(c, v = lr.top + (c.getBoundingClientRect().bottom - lr.top) * m.k);
      return v;
    };
    const put = [];
    rows.forEach((r, i) => {
      if ((k0 + i) % 2 !== 1) return;
      const rc = rects[i];
      let bottom = rc.bottom;
      for (let c = r.parentElement && r.parentElement.closest(".tree-item-children"); c && list.contains(c); c = c.parentElement && c.parentElement.closest(".tree-item-children")) {
        bottom = Math.min(bottom, endOf(c));
      }
      const h = bottom - rc.top;
      if (h > 0.5) put.push({ r, top: `${top(rc)}px`, height: `${h}px` });
    });
    const keep = /* @__PURE__ */ new Set();
    for (const { r, ...at } of put) {
      let bar = this.stripeBars.get(r);
      if (!bar || bar.parentElement !== layer) {
        bar = layer.createDiv("lg-stripe-bar");
        this.stripeBars.set(r, bar);
      }
      keep.add(bar);
      bar.setCssStyles({ ...at, left, width });
    }
    for (const bar of els(layer.children)) if (!keep.has(bar)) bar.remove();
    this.stripeUnder(list);
  },
  // 하이라이트(호버·선택·끌기)가 깔린 줄의 줄무늬 막대를 숨긴다 (CSS: .lg-stripe-bar.lg-stripe-hide, 사용자 요청).
  // 하이라이트가 반투명이라 줄무늬 위에서만 옅어 보였다
  stripeUnder(list) {
    if (!this.stripeBars) return;
    for (const r of list.querySelectorAll(".tree-item-self")) {
      const bar = this.stripeBars.get(r);
      if (!bar || !bar.isConnected) continue;
      const on = r.matches(".is-active, .is-selected, .is-being-dragged-over, .is-being-dragged, .is-clickable:hover");
      if (bar.classList.contains("lg-stripe-hide") !== on) bar.classList.toggle("lg-stripe-hide", on);
    }
  },
  // 줄 하이라이트(CSS: 파일 탐색기 .tree-item-self::before)를 줄무늬와 같은 폭으로: 왼쪽은 목록 왼쪽 끝에서 알약 간격(--lg-gap),
  // 오른쪽은 목록 안쪽 끝(스크롤바 칸 왼쪽 끝)까지. 맨 위 단계 줄(가장 넓은 줄)로 잰다 (사용자 요청)
  // 보이는 줄과 그 자리를 돌려준다 (applyStripes 가 같은 측정을 쓴다)
  // 폴더 색을 칠한 뒤 줄무늬·줄 하이라이트 폭을 맞춘다. 시작한 뒤 STARTUP_QUIET_MS 동안은 쉬는 틈에: 줄 자리를 재느라 화면 전체 스타일을
  // 한 번 더 계산했다 (사용자 결정, 재시작 측정: 약 66ms). 그동안 줄무늬·줄 하이라이트 폭이 잠깐 늦게 맞는다
  stripesSoon(list) {
    if (window.performance.now() >= (this.coreStartAt || 0) + STARTUP_QUIET_MS) return this.applyStripes(list);
    if (list.lgStripeIdle) return;
    const win = list.ownerDocument.defaultView || window;
    const run = () => {
      list.lgStripeIdle = false;
      if (!this.unloaded && list.isConnected) this.applyStripes(list);
    };
    list.lgStripeIdle = true;
    if (win.requestIdleCallback) win.requestIdleCallback(run, { timeout: 500 });
    else win.setTimeout(run, 50);
  },
  rowExtent(list) {
    const lr = list.getBoundingClientRect();
    const gl = this.rowGapLeft(list);
    const k = lr.width > 0.5 && list.offsetWidth ? list.offsetWidth / lr.width : 1;
    const un = (rc) => Math.abs(k - 1) < 1e-3 ? rc : new DOMRect(lr.left + (rc.left - lr.left) * k, lr.top + (rc.top - lr.top) * k, rc.width * k, rc.height * k);
    let wide = null;
    const rows = [];
    const rects = [];
    for (const r of list.querySelectorAll(".tree-item-self")) {
      let rc = un(r.getBoundingClientRect());
      if (!rc.width) continue;
      if (import_obsidian12.Platform.isMobile && rc.width > r.offsetWidth + 0.6) rc = unscaled(rc, parseFloat(getComputedStyle(r).scale) || 1);
      rows.push(r);
      rects.push(rc);
      if (!wide || rc.width > wide.width) wide = rc;
    }
    const inner = list.clientLeft + list.clientWidth;
    rows.forEach((r, i) => {
      const l = `${Math.round((rects[i].left - lr.left - gl) * 10) / 10}px`;
      if (r.style.getPropertyValue("--lg-row-ext-l") !== l) r.style.setProperty("--lg-row-ext-l", l);
    });
    const out = { rows, rects, lr, gl, k };
    if (!wide) return out;
    const right = Math.max(0, lr.left + inner - wide.right - (import_obsidian12.Platform.isMobile ? gl : 0));
    const rr = `${Math.round(right * 10) / 10}px`;
    if (list.style.getPropertyValue("--lg-row-ext-r") !== rr) list.style.setProperty("--lg-row-ext-r", rr);
    return out;
  },
  // 줄무늬·줄 하이라이트의 왼쪽 끝: 목록 왼쪽 끝에서 알약 간격(--lg-gap) (사용자 요청)
  rowGapLeft(list) {
    return parseFloat(getComputedStyle(list).getPropertyValue("--lg-gap")) || 10;
  },
  // 폴더를 열고 닫으면 Obsidian 애니메이션(약 0.2초) 동안 줄이 움직이므로, 그동안 매 프레임 막대를 줄 위치에 다시 맞춘다
  followStripes(list) {
    if (!this.settings.fileStripes || import_obsidian12.Platform.isMobile) return;
    const win = list.ownerDocument.defaultView || window;
    list.lgStripeUntil = win.performance.now() + STRIPE_FOLLOW_MS;
    if (list.lgStripeLoop) return;
    const step = () => {
      if (!list.isConnected) return list.lgStripeLoop = 0;
      this.applyStripes(list);
      if (win.performance.now() < list.lgStripeUntil) list.lgStripeLoop = win.requestAnimationFrame(step);
      else list.lgStripeLoop = 0;
    };
    list.lgStripeLoop = win.requestAnimationFrame(step);
  },
  // 파일 탐색기 줄 높이를 다시 재게 한다: 탐색기는 보이는 줄만 그리고 나머지는 처음 잰 줄 높이로 자리를 잡는데,
  // 줄 간격을 바꿔도 예전 높이를 그대로 써서 스크롤할 때 화면과 스크롤바가 한쪽으로 튀었다 (사용자 지적, 앱을 다시 켜면 괜찮았다).
  // 탐색기가 폭이 바뀔 때 스스로 부르는 다시 재기(invalidateAll)를 부른다. 새 간격이 그려진 뒤에 한다
  remeasureExplorers() {
    window.requestAnimationFrame(() => {
      this.app.workspace.getLeavesOfType("file-explorer").forEach((leaf) => {
        const scroll = leaf.view && leaf.view.tree && leaf.view.tree.infinityScroll;
        if (scroll && typeof scroll.invalidateAll === "function") scroll.invalidateAll();
      });
    });
  }
};

// src/sidebar.ts
var import_obsidian13 = require("obsidian");

// src/tab-hold.ts
var FLICK_MS = 100;
var TAP_MS = 200;
var MENU_MS = 500;
var SLOP = 10;
var holdTabs = (list, lens) => {
  const win = list.ownerDocument.defaultView || window;
  let press = null;
  let replay = false;
  const active = () => list.querySelector(":scope > .workspace-tab-header.is-active");
  const start = (e) => {
    cancel();
    lens.flush();
    const t = e.touches[0];
    const tab = e.target.closest(".workspace-tab-header");
    if (e.touches.length !== 1 || !tab) return;
    const from = active();
    const r = tab.getBoundingClientRect();
    press = { x: t.clientX, y: t.clientY, t: e.timeStamp, tab, on: !!from && lens.holdStart(from, r.left + r.width / 2), moved: false };
  };
  const move = (e) => {
    if (!press || !press.on) return;
    const t = e.touches[0];
    if (!press.moved && Math.hypot(t.clientX - press.x, t.clientY - press.y) > SLOP) {
      if (e.timeStamp - press.t < FLICK_MS) return cancel();
      press.moved = true;
    }
    if (!press.moved && e.timeStamp - press.t < FLICK_MS) return;
    if (e.cancelable) e.preventDefault();
    e.stopPropagation();
    if (press.moved) lens.holdMove(t.clientX);
  };
  const end = (e) => {
    const p = press;
    press = null;
    if (!p || !p.on) return;
    if (e.cancelable) e.preventDefault();
    const from = active();
    const held = e.timeStamp - p.t;
    const menu = !p.moved && held >= MENU_MS;
    const to = menu ? from : p.moved ? lens.holdTab() : p.tab;
    const tap = !p.moved && held < TAP_MS;
    lens.holdEnd(to, tap);
    if (menu) {
      replay = true;
      p.tab.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true, view: win, clientX: p.x, clientY: p.y }));
      replay = false;
    } else if (to && to !== from) {
      if (tap) lens.whenNear(() => to.click());
      else to.click();
    }
  };
  const cancel = () => {
    if (press && press.on) lens.holdEnd(active());
    press = null;
  };
  const context = (e) => {
    if (replay || !press || !press.on) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  list.addEventListener("touchstart", start, { passive: true });
  list.addEventListener("touchmove", move, { passive: false });
  list.addEventListener("touchend", end, { passive: false });
  list.addEventListener("touchcancel", cancel, { passive: true });
  list.addEventListener("contextmenu", context, { capture: true });
  return () => {
    cancel();
    list.removeEventListener("touchstart", start);
    list.removeEventListener("touchmove", move);
    list.removeEventListener("touchend", end);
    list.removeEventListener("touchcancel", cancel);
    list.removeEventListener("contextmenu", context, { capture: true });
  };
};

// src/sidebar.ts
var NN_SMOOTH_MS = 24;
var NN_WAIT_MS = 500;
var sidebarMethods = {
  // 좌우 패널 투명(아크릴)에서 패널 위 알약·버튼 밑 구멍 (사용자 요청): 알약 유리는 Obsidian 화면만 떠 와 창 뒤 아크릴을 비추지 못하므로,
  // 패널 바탕은 패널 밖 바로 뒤의 층(.lg-panel-under, 패널 자리·크기를 따라간다)에 칠하고, 그 층을 패널마다 문서 안 SVG 마스크
  // (#lg-holes-left, #lg-holes-right)로 버튼 모양만큼 비운다. 패널 자신은 유리가 뒤를 떠 오는 범위(backdrop root)라, 모든 버튼이
  // 패널 안 내용(목록 등)만 굴절하고 바탕은 한 겹만 남는다 (보관함 줄 버튼도 목록을 굴절한다, 사용자 요청).
  // 패널을 접고 펴는 동안(너비 전환)은 따라가지 않고 패널을 불투명한 패널색으로 막는다(.lg-under-busy, 사용자 요청).
  // 버튼이 메뉴로 바뀌며 돌진하는 움직임(morph 의 lg-dash-out·lg-dash-back)은 구멍이 따라가지 않는다: 메뉴가 열릴 때 한 번에 닫히고,
  // 닫힌 뒤 버튼이 돌아오는 움직임이 끝나면 서서히 열린다(사용자 요청).
  // 구멍은 버튼을 매 프레임 따라 그리지 않고 따로 움직인다: 버튼과 그 위 묶음에 걸린 애니메이션(플러그인 animate, 테마 CSS 전환)을
  // 그대로 읽어(getAnimations) 같은 키프레임·시간·곡선·시작 시각으로 구멍 층에도 건다. 버튼 쪽 값이 바뀌어도 구멍 쪽은 고칠 것이 없다.
  // 크기·자리를 바꾸는 애니메이션(검색 칸 넓어짐 등)만은 끝날 때까지 매 프레임 자리를 다시 잰다.
  // 가로로 긴 알약이 제자리에서 줄며 사라지거나 커지며 나타날 때는 구멍의 가로를 더 빨리 줄인다(사용자 요청): 같은 비율이면 양옆 테두리가
  // 세로보다 훨씬 많이 움직여 조금만 어긋나도 티가 난다. 구멍은 긴 알약에서 최종 높이만 한 크기로 접혀, 줄어드는 내내 양옆이 버튼 유리 안쪽에 있다.
  // 구멍은 버튼보다 화면 픽셀 1칸 안쪽까지만 뚫는다: 버튼 가장자리와 구멍 가장자리가 같은 픽셀에서 반씩 걸치면 그 픽셀만 패널도 버튼도 덜 덮여
  // 버튼 둘레에 어두운 실선이 생긴다(측정). 가장자리 픽셀은 패널 위에 버튼이 얹히게 둔다.
  // 투명도만은 그대로 옮기지 않는다: 버튼 채움(약 80%)이 패널(70%)보다 진해, 구멍이 버튼 투명도(o)만큼 열리면 흐려지는 동안
  // 그 자리가 패널보다 더 비쳐 어두운 원이 생긴다(측정). 구멍 깊이를 o³ 으로 해 그 자리가 패널과 버튼 사이에서 거의 고르게 이어지게 한다
  // (정확한 값 1-(1-o)/(1-0.8·o) 에 가장 가까운 어림값, 사용자 요청). 구멍 층을 세 겹으로 겹치고 겹마다 버튼과 같은 투명도 애니메이션을 건다.
  // 구멍의 투명도 변화는 버튼 시간의 HOLE_SPAN(90%) 안에 끝낸다(사용자 요청): 사라질 때는 앞쪽에서 먼저 닫히고, 나타날 때는 늦게 시작해 함께 끝난다
  acrylicHoles(on) {
    if (this.holesOff) {
      this.holesOff();
      this.holesOff = null;
    }
    if (!on) return;
    const BTN = ".lg-nav-run, .lg-nav-rest > .clickable-icon, .lg-nav-more, .lg-panel-toggle, .workspace-tab-header-container-inner, .workspace-drawer-vault-switcher, .workspace-drawer-vault-actions .clickable-icon, .graph-controls.is-close .graph-controls-button";
    const ROWS = ".workspace-tab-header-container, .workspace-sidedock-vault-profile, .graph-controls";
    const EVENTS = ["transitionrun", "transitionend", "transitioncancel", "animationstart", "animationend"];
    const HOLE_SPAN = 0.9;
    const IDLE = /^(offset|easing|composite|computedOffset|background.*|color|boxShadow|border.*Color|outline.*|filter|backdropFilter|webkitBackdropFilter|fill|stroke|--.*)$/;
    const radii = (btn, w, h) => {
      const v = getComputedStyle(btn).borderTopLeftRadius;
      const parts = v.match(/calc\([^)]*\)|\S+/g) || ["0"];
      const [a, b = a] = parts;
      const len = (s, of) => {
        let sum = 0;
        for (const m of s.replace(/-\s+/g, "-").matchAll(/(-?[\d.]+)(%|px)?/g)) sum += m[2] === "%" ? parseFloat(m[1]) / 100 * of : parseFloat(m[1]) || 0;
        return sum;
      };
      return [len(a, w), len(b, h)];
    };
    const n3 = (v) => String(+v.toFixed(3));
    const setAttrs = (el, attrs) => {
      for (const k in attrs) if (el.getAttribute(k) !== attrs[k]) el.setAttribute(k, attrs[k]);
    };
    const setStyle = (el, prop, v) => {
      if (el.style[prop] !== v) el.style[prop] = v;
    };
    const uniformScale = (t) => {
      if (typeof t !== "string") return null;
      const m = /^scale\(([\d.]+)\)$/.exec(t) || /^matrix\(([\d.]+), 0, 0, ([\d.]+), 0, 0\)$/.exec(t);
      return m && (m[2] === void 0 || m[1] === m[2]) ? +m[1] : null;
    };
    const relevant = (a) => {
      const fx = a.effect;
      if (!(fx instanceof KeyframeEffect) || a.playState === "idle") return null;
      const kfs = fx.getKeyframes();
      if (a.id.startsWith("lg-dash")) return { fx, kfs, shape: true, geo: false, moved: true };
      let shape = false;
      let geo = false;
      let moved = false;
      for (const k of kfs)
        for (const p of Object.keys(k)) {
          if (p === "transform" || p === "opacity") shape = true;
          else if (!IDLE.test(p)) geo = true;
          if (p === "scale" || p === "translate" || p === "rotate") moved = true;
        }
      return { fx, kfs, shape, geo, moved };
    };
    const around = (t, origin) => {
      const [ox, oy] = origin.split(",").map(Number);
      const mid = typeof t === "string" && t !== "none" ? ` ${t}` : "";
      return `translate(${ox}px, ${oy}px)${mid} translate(${-ox}px, ${-oy}px)`;
    };
    const side = (splitSel, id) => {
      const svg = createSvg("svg", { cls: [INJECTED, "lg-holes-svg"], attr: { "aria-hidden": "true" } });
      const mask = svg.createSvg("mask", { attr: { id, maskUnits: "userSpaceOnUse", maskContentUnits: "userSpaceOnUse", x: "-10000", y: "-10000", width: "20000", height: "20000" } });
      mask.createSvg("rect", { attr: { x: "-10000", y: "-10000", width: "20000", height: "20000", fill: "#fff" } });
      document.body.appendChild(svg);
      const holes = /* @__PURE__ */ new Map();
      const frac = /* @__PURE__ */ new WeakMap();
      let dock = null;
      let frame = 0;
      const under = createDiv({ cls: [INJECTED, "lg-panel-under", id] });
      const place = () => {
        if (!dock || under.classList.contains("lg-busy")) return;
        const r = dock.getBoundingClientRect();
        setStyle(dots[0], "left", `${r.left}px`);
        setStyle(dots[0], "top", `${r.top}px`);
        setStyle(dots[1], "left", `${r.right - 1}px`);
        setStyle(dots[1], "top", `${r.bottom - 1}px`);
        setStyle(under, "left", `${r.left}px`);
        setStyle(under, "top", `${r.top}px`);
        setStyle(under, "width", `${r.width}px`);
        setStyle(under, "height", `${r.height}px`);
      };
      const boxOf = (el, still) => {
        let x = 0;
        let y = 0;
        for (let e = el; e && e !== dock; ) {
          const p = e.offsetParent;
          x += e.offsetLeft;
          y += e.offsetTop;
          if (!p || !p.instanceOf(HTMLElement)) break;
          x += p.clientLeft - (p === dock ? 0 : p.scrollLeft);
          y += p.clientTop - (p === dock ? 0 : p.scrollTop);
          e = p;
        }
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        if (still && dock) {
          const r = el.getBoundingClientRect();
          const d = dock.getBoundingClientRect();
          const bx = r.left - d.left;
          const by = r.top - d.top;
          frac.set(el, [bx - x, by - y]);
          return { x: bx, y: by, w: r.width, h: r.height };
        }
        const [fx, fy] = frac.get(el) || [0, 0];
        return { x: x + fx, y: y + fy, w, h };
      };
      const mirror = (layer, a, fx, kfs, own) => {
        const ms = [];
        if (kfs.some((k) => "transform" in k)) {
          const tks = kfs.filter((k) => "transform" in k);
          const ss = tks.map((k) => uniformScale(k.transform));
          const smin = Math.min(...ss.map((v) => v == null ? 1 : v));
          const wide = own && own.w > own.h * 1.2 && ss.every((v) => v != null) && smin <= 0.6 ? own : null;
          const sx = (v) => !wide || v >= 1 ? v : ((v - smin) * wide.w + smin * wide.h * (1 - v)) / ((1 - smin) * wide.w);
          const out = tks.map((k, i) => {
            const v = ss[i];
            const t = wide && v != null ? `scale(${n3(sx(v))}, ${v})` : k.transform;
            return { offset: k.offset, easing: k.easing, composite: k.composite, transform: around(t, layer.origin) };
          });
          ms.push(layer.gs[0].animate(out, fx.getTiming()));
        }
        if (kfs.some((k) => "opacity" in k)) {
          const out = kfs.filter((k) => "opacity" in k).map((k) => ({ offset: k.offset, easing: k.easing, composite: k.composite, opacity: k.opacity }));
          const tm = fx.getTiming();
          const dur = Number(tm.duration) || 0;
          const ops = out.map((k) => Number(k.opacity));
          const fading = ops[0] > ops[ops.length - 1];
          const span = {
            ...tm,
            duration: dur * HOLE_SPAN,
            delay: (tm.delay || 0) + (fading ? 0 : dur * (1 - HOLE_SPAN)),
            fill: fading ? tm.fill === "backwards" || tm.fill === "both" ? "both" : "forwards" : "both"
          };
          for (const g of layer.gs) ms.push(g.animate(out, span));
        }
        for (const m of ms) m.playbackRate = a.playbackRate;
        const mine = () => layer.mirrors.get(a) === ms;
        const sync = () => {
          if (mine() && a.startTime != null) {
            for (const m of ms) if (m.startTime !== a.startTime) m.startTime = a.startTime;
          }
        };
        layer.mirrors.set(a, ms);
        sync();
        a.ready.then(sync, () => {
        });
        a.addEventListener("cancel", () => mine() && ms.forEach((m) => m.cancel()));
        a.addEventListener("finish", () => {
          if (mine()) ms.forEach((m) => m.finish());
          schedule();
        });
      };
      const DASH_OPEN_MS = 300;
      const dashHole = (hole, a, fx) => {
        if (hole.dash) hole.dash.cancel();
        let m;
        if (a.id === "lg-dash-out") {
          m = hole.root.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" });
          const later = () => window.requestAnimationFrame(() => window.requestAnimationFrame(() => hole.dash === m && m.cancel()));
          a.addEventListener("cancel", later);
          a.addEventListener("remove", later);
        } else {
          const t = fx.getComputedTiming();
          const tm = fx.getTiming();
          m = hole.root.animate([{ opacity: 0 }, { opacity: 1 }], { delay: (Number(tm.delay) || 0) + (Number(t.activeDuration) || 0), duration: DASH_OPEN_MS, easing: "ease-in-out", fill: "backwards" });
          a.addEventListener("finish", () => schedule());
          const sync = () => {
            if (hole.dash === m && a.startTime != null) m.startTime = a.startTime;
          };
          sync();
          a.ready.then(sync, () => {
          });
        }
        hole.dash = m;
      };
      const clear = (layer) => {
        layer.mirrors.forEach((ms) => ms.forEach((m) => m.cancel()));
        layer.mirrors.clear();
      };
      const drop = (h) => {
        h.layers.forEach(clear);
        h.root.remove();
      };
      const scan = () => {
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        if (!dock || !dock.isConnected) return;
        place();
        let follow = false;
        const seen = /* @__PURE__ */ new Set();
        for (const btn of els(dock.querySelectorAll(BTN))) {
          if (btn.matches(".workspace-tab-header-container-inner") && btn.closest(".lg-tab-list")) continue;
          seen.add(btn);
          let h = holes.get(btn);
          if (!h) {
            const root = mask.createSvg("g");
            h = { root, rect: root.createSvg("rect", { attr: { fill: "#000" } }), layers: [] };
            holes.set(btn, h);
          }
          if (!btn.offsetParent || !btn.offsetWidth) {
            h.root.setAttribute("visibility", "hidden");
            continue;
          }
          h.root.removeAttribute("visibility");
          const chain = [];
          let still = true;
          for (let e = btn; e && e !== dock; e = e.parentElement) {
            const cs = getComputedStyle(e);
            const as = e.getAnimations();
            const rs = as.map(relevant);
            if (rs.some((r) => r && r.geo)) follow = true;
            const shaped = rs.some((r) => r && r.shape);
            const moved = rs.some((r) => r && r.moved) || cs.scale !== "none" || cs.translate !== "none" || cs.rotate !== "none";
            if (shaped || moved || cs.transform !== "none") still = false;
            if (shaped || cs.transform !== "none" || +cs.opacity < 0.99) chain.unshift({ el: e, cs, as, rs });
          }
          const hole = h;
          if (chain.length !== hole.layers.length || chain.some((c, i) => c.el !== hole.layers[i].el)) {
            hole.layers.forEach(clear);
            hole.root.empty();
            let parent = hole.root;
            hole.layers = chain.map((c) => {
              const gs = [];
              for (let k = 0; k < 3; k++) {
                const g = parent.createSvg("g");
                gs.push(g);
                parent = g;
              }
              return { el: c.el, gs, origin: "", mirrors: /* @__PURE__ */ new Map() };
            });
            hole.rect = parent.createSvg("rect", { attr: { fill: "#000" } });
          }
          chain.forEach((c, i) => {
            const layer = hole.layers[i];
            const b2 = boxOf(c.el, still);
            const [ox, oy] = c.cs.transformOrigin.split(" ").map(parseFloat);
            const origin = `${n3(b2.x + (ox || 0))},${n3(b2.y + (oy || 0))}`;
            if (origin !== layer.origin) {
              layer.origin = origin;
              clear(layer);
            }
            const op = +c.cs.opacity < 0.99 ? c.cs.opacity : "";
            setStyle(layer.gs[0], "transform", around(c.cs.transform, origin));
            for (const g of layer.gs) setStyle(g, "opacity", op);
            for (const [a, ms] of layer.mirrors)
              if (!c.as.includes(a)) {
                ms.forEach((m) => m.cancel());
                layer.mirrors.delete(a);
              }
            c.as.forEach((a, j) => {
              const r = c.rs[j];
              if (!r || !r.shape || layer.mirrors.has(a)) return;
              if (a.id.startsWith("lg-dash")) {
                dashHole(hole, a, r.fx);
                layer.mirrors.set(a, []);
              } else mirror(layer, a, r.fx, r.kfs, c.el === btn ? { w: btn.offsetWidth, h: btn.offsetHeight } : null);
            });
          });
          const b = boxOf(btn, still);
          const [rx, ry] = radii(btn, b.w, b.h);
          const px = 1 / (window.devicePixelRatio || 1);
          const w = Math.max(0, b.w - 2 * px);
          const hh = Math.max(0, b.h - 2 * px);
          setAttrs(hole.rect, { x: n3(b.x + px), y: n3(b.y + px), width: n3(w), height: n3(hh), rx: n3(Math.max(0, Math.min(rx - px, w / 2))), ry: n3(Math.max(0, Math.min(ry - px, hh / 2))) });
        }
        for (const [btn, h] of holes)
          if (!seen.has(btn)) {
            drop(h);
            holes.delete(btn);
          }
        if (follow) schedule();
      };
      const schedule = () => {
        if (!frame) frame = window.requestAnimationFrame(scan);
      };
      const ro = new ResizeObserver(() => scan());
      const busy = (on2) => {
        if (!dock) return;
        dock.classList.toggle("lg-under-busy", on2);
        under.classList.toggle("lg-busy", on2);
        if (!on2) place();
      };
      const onWidth = (e) => {
        if (e.target !== dock || !(e instanceof TransitionEvent) || e.propertyName !== "width") return;
        busy(e.type === "transitionrun");
      };
      const mo = new MutationObserver((recs) => {
        if (recs.some((r) => isEl(r.target) && (r.target === dock || r.target.matches(".workspace-tabs") || !!r.target.closest(ROWS)))) schedule();
      });
      const onAnim = (e) => {
        if (isEl(e.target) && e.target.closest(ROWS)) schedule();
      };
      const DAMAGE_MS = 600;
      let damageTimer = 0;
      const dots = [createDiv({ cls: [INJECTED, "lg-dmg-dot"] }), createDiv({ cls: [INJECTED, "lg-dmg-dot"] })];
      const damageOff = () => {
        damageTimer = 0;
        dots.forEach((d) => d.classList.remove("lg-damage"));
      };
      const DAMAGE_ON = ["pointermove", "pointerdown", "pointerup", "scroll", "wheel", "keydown", "transitionrun", "animationstart"];
      const onActivity = (e) => {
        if (!dock || isEl(e.target) && e.target.classList.contains("lg-dmg-dot")) return;
        if (damageTimer) window.clearTimeout(damageTimer);
        else dots.forEach((d) => d.classList.add("lg-damage"));
        damageTimer = window.setTimeout(damageOff, DAMAGE_MS);
      };
      const unbindDock = () => {
        if (!dock) return;
        if (damageTimer) window.clearTimeout(damageTimer);
        damageTimer = 0;
        dock.classList.remove("lg-holes", "lg-under-busy");
        dots.forEach((d) => d.classList.remove("lg-damage"));
        under.classList.remove("lg-busy");
        for (const t of EVENTS) dock.removeEventListener(t, onAnim, true);
        for (const t of ["transitionrun", "transitionend", "transitioncancel"]) dock.removeEventListener(t, onWidth);
      };
      const bind = () => {
        const d = document.querySelector(splitSel);
        if (d !== dock) {
          unbindDock();
          dock = d;
          if (dock) {
            dock.classList.add("lg-holes");
            for (const t of EVENTS) dock.addEventListener(t, onAnim, true);
            for (const t of ["transitionrun", "transitionend", "transitioncancel"]) dock.addEventListener(t, onWidth);
            if (dock.parentElement) dock.parentElement.insertBefore(under, dock);
            if (import_obsidian13.Platform.isWin) for (const d2 of dots) document.body.appendChild(d2);
          }
        }
        ro.disconnect();
        mo.disconnect();
        if (!dock) return;
        ro.observe(dock);
        for (const hc of els(dock.querySelectorAll(ROWS))) ro.observe(hc);
        mo.observe(dock, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "style"] });
        scan();
      };
      const refs = [this.app.workspace.on("layout-change", bind)];
      window.addEventListener("resize", schedule);
      if (import_obsidian13.Platform.isWin) for (const t of DAMAGE_ON) document.addEventListener(t, onActivity, { capture: true, passive: true });
      bind();
      return () => {
        ro.disconnect();
        mo.disconnect();
        if (frame) window.cancelAnimationFrame(frame);
        refs.forEach((r) => this.app.workspace.offref(r));
        window.removeEventListener("resize", schedule);
        for (const t of DAMAGE_ON) document.removeEventListener(t, onActivity, { capture: true });
        holes.forEach(drop);
        holes.clear();
        unbindDock();
        dock = null;
        under.remove();
        dots.forEach((d) => d.remove());
        svg.remove();
      };
    };
    const offs = [side(".workspace-split.mod-left-split", "lg-holes-left"), side(".workspace-split.mod-right-split", "lg-holes-right")];
    this.holesOff = () => offs.forEach((off) => off());
  },
  // 설정 창의 드롭다운 줄 표시 (테마가 :has 로 보던 것): 드롭다운이 든 조작부 .lg-dd-ctrl, 그 줄 .lg-dd-row,
  // 강조 버튼(.mod-cta, 언어의 숨은 재시작 버튼)이 아닌 버튼도 있으면 .lg-dd-btn. 창이 뜨거나 내용이 바뀌면 그 자리에서(그리기 전) 붙인다
  markDropdownRows(root) {
    root.querySelectorAll(".setting-item-control").forEach((c) => {
      const dd = !!c.querySelector(":scope > .dropdown");
      c.classList.toggle("lg-dd-ctrl", dd);
      const row = c.parentElement;
      if (!row || !row.classList.contains("setting-item")) return;
      row.classList.toggle("lg-dd-row", dd);
      row.classList.toggle("lg-dd-btn", dd && !!c.querySelector(":scope > button:not(.mod-cta)"));
    });
    root.querySelectorAll(".bases-toolbar-menu-form .input-row").forEach((r) => {
      const dd = !!r.querySelector(":scope > .input-row-content > select.dropdown");
      if (r.classList.contains("lg-dd-row") !== dd) r.classList.toggle("lg-dd-row", dd);
    });
  },
  // 사이드바 보기 중 머리 줄(.nav-header)에 버튼 줄 말고 보이는 것이 없는 보기에 lg-bare-head 를 붙인다.
  // 테마는 이런 보기의 내용을 탭 줄 밑까지 올려 그 아래로 스크롤되게 한다.
  // 예전엔 테마가 :has(… [style*="display: none"]) 로 직접 판정했는데, 파일·개요 항목을 끌 때 Obsidian 이
  // 매 움직임마다 인라인 스타일을 바꿔 그 판정이 계속 다시 돌며 렉이 걸렸다(추정). 판정은 머리 줄이 바뀔 때만 한다
  markBareHeads(split) {
    const c = split && split.containerEl;
    if (!c) return;
    if (!this.bareWatched) this.bareWatched = /* @__PURE__ */ new WeakSet();
    c.querySelectorAll(".workspace-leaf-content").forEach((el) => {
      const sync = () => {
        const head2 = el.querySelector(":scope > .nav-header");
        const bare = !head2 || !els(head2.children).some((k) => !k.classList.contains("nav-buttons-container") && k.style.display !== "none");
        el.classList.toggle("lg-bare-head", bare);
      };
      sync();
      if (this.bareWatched.has(el)) return;
      this.bareWatched.add(el);
      const obs = new MutationObserver((recs) => {
        if (recs.some((r) => r.target === el || r.target.closest && r.target.closest(".nav-header") && r.target.closest(".workspace-leaf-content") === el)) sync();
      });
      obs.observe(el, { childList: true });
      const head = el.querySelector(":scope > .nav-header");
      if (head) obs.observe(head, { childList: true, subtree: true, attributes: true, attributeFilter: ["style"] });
      this.observers.push(obs);
    });
  },
  // 탭 전환 효과 "목록"·"심플"을 쓰는 패널 (CSS: .workspace-split.lg-tab-list·lg-tab-plain, 태블릿은 서랍 .workspace-drawer). 패널마다 따로 고른다 (사용자 요청)
  markTabList(split, side) {
    if (!split || !split.containerEl) return;
    split.containerEl.classList.toggle("lg-tab-list", this.tabAnimOf(side) === "list");
    split.containerEl.classList.toggle("lg-tab-plain", this.tabPlainOf(side));
  },
  setupSidebar(split, side) {
    if (!split || !split.containerEl) return;
    this.markTabList(split, side);
    this.markTabWidget(split, side);
    this.scFoldSync();
    const groups = split.containerEl.querySelectorAll(".workspace-tabs");
    groups.forEach((tabsEl, i) => {
      this.watchSegments(tabsEl);
      const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
      if (!header) return;
      if (!header.querySelector(":scope > .lg-nav-more")) {
        const btn = this.makeButton(
          "lg-nav-more",
          "more-horizontal",
          tr("\uBA54\uB274", "Menu"),
          (e, el) => this.toggleMenu(el, () => this.openNavMenu(tabsEl, el))
        );
        header.appendChild(btn);
      }
      if (i === 0 && !split.containerEl.querySelector(".lg-panel-toggle")) {
        const left = side === "left";
        const close = this.makeButton(
          "lg-panel-toggle",
          left ? "panel-left-close" : "panel-right-close",
          left ? tr("\uC67C\uCABD \uD328\uB110 \uB2EB\uAE30", "Close left sidebar") : tr("\uC624\uB978\uCABD \uD328\uB110 \uB2EB\uAE30", "Close right sidebar"),
          () => split.collapse()
        );
        if (left) {
          close.addClass("lg-panel-toggle-left");
          header.appendChild(close);
        } else {
          header.prepend(close);
        }
      }
      if (i === 0) this.keepDragBand(header);
      if (!this.foldWatched) this.foldWatched = /* @__PURE__ */ new WeakSet();
      if (!this.foldWatched.has(header)) {
        this.foldWatched.add(header);
        let lastW = -1;
        const ro = new ResizeObserver(() => {
          const w = header.clientWidth;
          if (w === lastW) return;
          lastW = w;
          this.navFoldCheck(tabsEl);
          this.navSearchSync(tabsEl);
          if (tabsEl.closest(".lg-tab-widget")) this.widgetTitle(tabsEl, this.activeLeafOf(tabsEl));
        });
        ro.observe(header);
        this.register(() => ro.disconnect());
      }
      this.updateNavMore(tabsEl);
    });
  },
  // 패널 안 탭 묶음의 자리 (테마 .lg-sb-top 맨 위 줄, .lg-sb-last 맨 아래 줄, .lg-sb-l·.lg-sb-r 패널 왼쪽·오른쪽 끝). 패널 안을 좌우로 나눈 분할(Sidebar Columns 플러그인 등, 사용자 요청으로 호환)
  // 안의 묶음도 테마가 자리를 알 수 있게 Obsidian 배치 나무를 따라간다: 위아래 분할은 위·아래 끝을 첫째·마지막 칸만, 왼쪽·오른쪽 끝은 모든 칸이 물려받는다.
  // 좌우 분할은 반대로 왼쪽·오른쪽 끝을 첫째·마지막 칸만, 위·아래 끝은 모든 칸이 물려받는다.
  // 패널 바로 아래 묶음만 보던 테마 규칙(:nth-child)은 분할 안 묶음을 맨 위·맨 아래로 보지 못했다
  markSidePos(split) {
    const mark = (el, cls, on) => {
      if (el.classList.contains(cls) !== on) el.classList.toggle(cls, on);
    };
    const walk = (it, top, last, l, r) => {
      if (it instanceof import_obsidian13.WorkspaceTabs) {
        const el = it.containerEl;
        mark(el, "lg-sb-top", top);
        mark(el, "lg-sb-last", last);
        mark(el, "lg-sb-l", l);
        mark(el, "lg-sb-r", r);
        return;
      }
      const kids = it.children;
      if (!kids) return;
      const across = it.direction === "vertical";
      const open = kids.filter((c) => !(c.containerEl && c.containerEl.classList.contains("lg-sc-fold")));
      kids.forEach((c, i) => {
        const at = open.indexOf(c);
        walk(c, top && (across || i === 0), last && (across || i === kids.length - 1), l && (!across || at === 0), r && (!across || at === open.length - 1));
      });
    };
    walk(split, true, true, true, true);
  },
  // Sidebar Columns 플러그인의 접힌 칸 (사용자 요청: 접은 칸 자리를 옆 칸이 다 차지하고, 펼치기 버튼은 옆 칸 오른쪽 위 ··· 왼쪽에).
  // 그 플러그인은 접은 칸을 32px 줄(.sidebar-columns-rail)로 남기고 그 안에 펼치기 버튼(.sidebar-columns-restore)을 둔다.
  // 그 요소는 옮기지 않는다: 옆 칸 맨 위 묶음 머리 줄에 우리 버튼(.lg-sc-open)을 따로 달아 누르면 그 펼치기 버튼을 누르고,
  // 접은 칸은 테마가 자리를 비운다(.lg-sc-fold, --lg-sc-w 는 그 플러그인이 정한 접힌 폭). 우리 버튼을 달았을 때만 .lg-sc-fold 를 붙이므로,
  // 그 플러그인이 업데이트로 이름·구조를 바꾸면 아무것도 하지 않고 그 플러그인 원래 모습(접힌 줄)이 남는다
  scFoldSync() {
    if (import_obsidian13.Platform.isMobile || this.unloaded) return;
    const ws = this.app.workspace;
    if (!this.scObs) {
      const obs = new MutationObserver((recs) => {
        const flip = recs.some((r) => isEl(r.target) && (r.oldValue || "").split(" ").includes("sidebar-columns-collapsed") !== r.target.classList.contains("sidebar-columns-collapsed"));
        if (flip) this.scFoldSync();
      });
      this.scObs = obs;
      this.register(() => {
        obs.disconnect();
        this.scObs = null;
      });
    }
    for (const sd of [ws.leftSplit, ws.rightSplit]) {
      const root = sd && sd.containerEl;
      if (!root) continue;
      for (const c of els(root.querySelectorAll(".workspace-split.mod-vertical > :is(.workspace-tabs, .workspace-split)"))) {
        this.scObs.observe(c, { attributes: true, attributeFilter: ["class"], attributeOldValue: true });
      }
      const keep = /* @__PURE__ */ new Set();
      const touched = /* @__PURE__ */ new Set();
      for (const col of els(root.querySelectorAll(".workspace-split.mod-vertical > .sidebar-columns-collapsed"))) {
        const restore = col.querySelector(".sidebar-columns-rail .sidebar-columns-restore");
        const sibs = els(col.parentElement ? col.parentElement.children : []).filter((c) => c.matches(".workspace-tabs, .workspace-split"));
        const at = sibs.indexOf(col);
        const open = (c) => !c.classList.contains("sidebar-columns-collapsed");
        const host = sibs.slice(at + 1).find(open) || sibs.slice(0, at).reverse().find(open) || null;
        const group = host && (host.matches(".workspace-tabs") ? host : host.querySelector(".workspace-tabs.lg-sb-top") || host.querySelector(".workspace-tabs"));
        const header = group && group.querySelector(":scope > .workspace-tab-header-container");
        const ok = !!restore && !!header;
        if (col.classList.contains("lg-sc-fold") !== ok) col.classList.toggle("lg-sc-fold", ok);
        if (!ok || !header || !host || !group) continue;
        const w = `${col.offsetWidth}px`;
        if (col.style.getPropertyValue("--lg-sc-w") !== w) col.style.setProperty("--lg-sc-w", w);
        let btn = els(header.querySelectorAll(":scope > .lg-sc-open")).find((b) => b.lgScFor === col) || null;
        if (!btn) {
          const icon = sibs.indexOf(host) > at ? "panel-left-open" : "panel-right-open";
          btn = this.makeButton("lg-sc-open", icon, tr("\uCE78 \uD3BC\uCE58\uAE30", "Expand column"), (_e, el) => {
            const c = el.lgScFor;
            const r = c && c.querySelector(".sidebar-columns-rail .sidebar-columns-restore");
            if (r) r.click();
          });
          btn.lgScFor = col;
          header.insertBefore(btn, header.querySelector(":scope > .lg-nav-more"));
          touched.add(group);
        }
        keep.add(btn);
      }
      for (const b of els(root.querySelectorAll(".lg-sc-open"))) {
        if (keep.has(b)) continue;
        const g = b.closest(".workspace-tabs");
        b.remove();
        if (g) touched.add(g);
      }
      for (const c of els(root.querySelectorAll(".lg-sc-fold"))) {
        if (!c.classList.contains("sidebar-columns-collapsed")) c.classList.remove("lg-sc-fold");
      }
      this.markSidePos(sd);
      touched.forEach((g) => this.balanceSide(g));
    }
  },
  // 넓게 모드에서 버튼 줄이 탭 줄 폭에 다 들어가지 않으면 줄을 숨기고 ··· 하나로 묶는다 (사용자 요청: 패널을 줄이거나 창이 작아질 때).
  // ··· 은 보기의 버튼을 모두 메뉴로 보인다. 잠깐 펴서 버튼 줄에 필요한 폭과 받은 폭을 잰다(그리기 전이라 화면에는 보이지 않는다)
  // 넓게 모드처럼 버튼 줄을 펼치는 탭 묶음: 탭 줄 넓게 설정이거나, 목록·위젯 방식 패널 (둘 다 넓게의 첫 줄 버튼을 그대로 쓴다)
  tabWideOf(tabsEl) {
    return tabsEl.ownerDocument.body.classList.contains("lg-tab-wide") || !!tabsEl.closest(".lg-tab-list, .lg-tab-widget");
  },
  navFoldCheck(tabsEl) {
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    const row = header && header.querySelector(":scope > .lg-nav-row");
    const wide = this.tabWideOf(tabsEl);
    if (!row || !wide || tabsEl.classList.contains("lg-one") || row.classList.contains("lg-nav-none")) {
      tabsEl.classList.remove("lg-nav-fold");
      return;
    }
    const was = tabsEl.classList.contains("lg-nav-fold");
    const more = header.querySelector(":scope > .lg-nav-more");
    const moreRect = was && more ? more.getBoundingClientRect() : null;
    if (was) tabsEl.classList.remove("lg-nav-fold");
    if (!laidOut(row)) {
      if (was) tabsEl.classList.add("lg-nav-fold");
      return;
    }
    const parts = els(row.querySelectorAll(":scope > .lg-nav-run, :scope > .lg-nav-rest")).filter((p) => p.childElementCount > 0);
    const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
    const ns = tabsEl.lgSearchIn;
    const extra = ns ? ns.p.offsetWidth - ns.p.offsetHeight : 0;
    const need = parts.reduce((sum, p) => sum + p.offsetWidth, 0) + gap * Math.max(0, parts.length - 1) - extra;
    const fold = need > row.getBoundingClientRect().width + 0.5;
    const animate2 = tabsEl.lgFoldSeen && fold !== was;
    tabsEl.lgFoldSeen = true;
    if (animate2 && fold) this.foldGhost(row, header, row.getBoundingClientRect());
    tabsEl.classList.toggle("lg-nav-fold", fold);
    if (!animate2) return;
    if (fold) {
      if (more) this.navBtnEnter(more);
    } else {
      if (more && moreRect) this.foldGhost(more, header, moreRect);
      parts.forEach((p) => this.navBtnEnter(p));
    }
  },
  // 사라지는 버튼 줄이나 ··· 의 복제본을 그 자리(rect)에 띄워 줄어들며 흐려지게 한 뒤 지운다. 원래 것은 바로 숨는다
  foldGhost(el, header, rect) {
    if (!rect || !rect.width) return;
    const g = el.cloneNode(true);
    g.classList.add(INJECTED, "lg-fold-ghost");
    g.removeAttribute("aria-label");
    g.setAttribute("aria-hidden", "true");
    header.appendChild(g);
    const op = g.offsetParent || header;
    const or = op.getBoundingClientRect();
    g.setCssStyles({
      display: "flex",
      position: "absolute",
      margin: "0",
      left: `${rect.left - or.left - op.clientLeft}px`,
      top: `${rect.top - or.top - op.clientTop}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      pointerEvents: "none"
    });
    const anim = g.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.6)", opacity: 0 }
      ],
      { duration: 200, easing: EASE.exit, fill: "forwards" }
    );
    const done = () => g.remove();
    anim.onfinish = anim.oncancel = done;
    window.setTimeout(done, 400);
  },
  // 넓게 모드의 버튼 줄: 지금 보기의 버튼(파일 탐색기의 새 노트·정렬 등)을 ··· 메뉴 대신 펼쳐 둔다.
  // 실행 버튼은 알약(.lg-nav-run) 하나로 묶고, 토글·메뉴 버튼은 단독 원형 버튼(.lg-nav-rest)으로 둔다.
  // 각 버튼은 원래 버튼을 대신 누른다. 원래 버튼의 상태(켜짐·기호·이름)가 바뀌면 따라 바꾼다. 보일지는 테마가 정한다
  renderNavRow(tabsEl) {
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    if (!header) return;
    let row = header.querySelector(":scope > .lg-nav-row");
    if (!row) {
      row = createDiv({ cls: ["lg-nav-row", INJECTED] });
      row.createDiv("lg-nav-run");
      row.createDiv("lg-nav-rest");
      header.appendChild(row);
    }
    const leaf = this.activeLeafOf(tabsEl);
    const root = leaf && leaf.view ? leaf.view.containerEl : null;
    if (tabsEl.lgNavRoot !== root) {
      if (tabsEl.lgNavObs) tabsEl.lgNavObs.disconnect();
      tabsEl.lgNavRoot = root;
      tabsEl.lgNavObs = null;
      if (root) {
        const obs = new MutationObserver(() => {
          if (tabsEl.lgNavTimer) return;
          tabsEl.lgNavTimer = window.setTimeout(() => {
            tabsEl.lgNavTimer = 0;
            this.renderNavRow(tabsEl);
          }, 0);
        });
        root.querySelectorAll(":scope > .nav-header, :scope > .search-row, :scope > .view-content > .search-row").forEach(
          (el) => obs.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-label", "style"] })
        );
        tabsEl.lgNavObs = obs;
        this.register(() => obs.disconnect());
      }
    }
    const buttons = this.navItemsOf(leaf);
    const kinds = buttons.map((b) => this.navKind(b));
    const run = row.querySelector(":scope > .lg-nav-run");
    const rest = row.querySelector(":scope > .lg-nav-rest");
    const order = buttons.map((b, i) => i).filter((i) => kinds[i] === "run").concat(buttons.map((b, i) => i).filter((i) => kinds[i] !== "run"));
    const key = kinds.join(",");
    let entering = null;
    if (row.lgNavKey !== key || row.lgNavLeaf !== leaf) {
      const animate2 = row.lgNavKey != null && row.isConnected && (row.offsetParent !== null || row.classList.contains("lg-nav-none") && laidOut(tabsEl));
      row.lgNavKey = key;
      row.lgNavLeaf = leaf;
      if (run.lgPillAnim) run.lgPillAnim.cancel();
      const oldRun = run.querySelectorAll(":scope > .lg-nav-btn:not(.lg-nav-leaving)").length;
      const newRun = kinds.filter((k) => k === "run").length;
      const pillLeave = animate2 && oldRun > 0 && newRun === 0;
      const pillEnter = animate2 && oldRun === 0 && newRun > 0;
      const olds = els(row.querySelectorAll(".lg-nav-btn:not(.lg-nav-leaving)"));
      if (animate2) this.navBtnMeasure(olds);
      if (pillLeave) this.navPillPin(run);
      const restEmpty = animate2 && rest.querySelector(":scope > .lg-nav-btn:not(.lg-nav-leaving)") && !kinds.some((k) => k !== "run");
      if (restEmpty) {
        this.navPillPin(rest);
        window.clearTimeout(rest.lgUnpinTimer);
        rest.lgUnpinTimer = window.setTimeout(() => rest.classList.remove("lg-nav-pinned"), 260);
      }
      for (const old of olds) {
        if (!animate2) old.remove();
        else if (pillLeave && old.parentElement === run) old.classList.add("lg-nav-leaving");
        else this.navBtnLeave(old);
      }
      if (pillLeave) this.navPillLeave(run);
      if (animate2) entering = [];
      run.lgPillEnter = !!pillEnter;
      order.forEach((i) => {
        const p = (kinds[i] === "run" ? run : rest).createDiv({ cls: ["clickable-icon", "lg-nav-btn"] });
        if (entering) entering.push(p);
        p.addEventListener("mousedown", (e) => {
          e.stopPropagation();
          p.lgWasOpen = p.classList.contains("has-active-menu") || !!(p.lgSrc && p.lgSrc.classList.contains("has-active-menu"));
          this.tellMenus(p, "mousedown");
        });
        p.addEventListener("pointerdown", (e) => e.stopPropagation());
        p.addEventListener("pointerover", (e) => p.classList.toggle("lg-nav-typing", isEl(e.target) && !!e.target.closest(".search-input-container")));
        p.addEventListener("pointerleave", () => p.classList.remove("lg-nav-typing"));
        p.addEventListener("click", (e) => {
          if (isEl(e.target) && e.target.closest(".search-input-container")) return;
          p.lgClickAt = performance.now();
          e.preventDefault();
          e.stopPropagation();
          const src = p.lgSrc;
          if (!src || !src.isConnected) return;
          if (p.lgWasOpen) {
            p.lgWasOpen = false;
            this.tellMenus(src, "click");
            return;
          }
          this.clickOriginal(src, p);
        });
      });
    }
    const proxies = els(row.querySelectorAll(".lg-nav-btn:not(.lg-nav-leaving)"));
    order.forEach((bi, pi) => {
      const b = buttons[bi];
      const p = proxies[pi];
      if (!p) return;
      p.lgSrc = b;
      const svg = b.querySelector("svg");
      p.classList.toggle("lg-nav-find", !!svg && svg.classList.contains("lucide-search"));
      const icon = svg ? svg.getAttribute("class") : "";
      if (p.lgIcon !== icon) {
        p.lgIcon = icon;
        p.empty();
        if (svg) p.appendChild(svg.cloneNode(true));
      }
      const label = b.getAttribute("aria-label") || "";
      if (p.getAttribute("aria-label") !== label) (0, import_obsidian13.setTooltip)(p, label);
      p.classList.toggle("is-active", b.classList.contains("is-active"));
      p.classList.toggle("has-active-menu", b.classList.contains("has-active-menu"));
    });
    if (entering) {
      if (run.lgPillEnter) this.navBtnEnter(run);
      entering.forEach((p) => {
        if (!(run.lgPillEnter && p.parentElement === run)) this.navBtnEnter(p);
      });
    }
    window.clearTimeout(row.lgNoneTimer);
    if (buttons.length === 0 && row.querySelector(".lg-nav-leaving")) {
      if (tabsEl.classList.contains("lg-nav-two") && !row.classList.contains("lg-nav-row-out")) {
        const h0 = header.offsetHeight;
        const cb = row.offsetParent;
        const rr = row.getBoundingClientRect();
        const cr = cb ? cb.getBoundingClientRect() : null;
        tabsEl.classList.remove("lg-nav-two");
        if (cb && header.offsetHeight < h0) {
          row.setCssProps({ "--lg-rx": `${rr.left - cr.left - cb.clientLeft}px`, "--lg-ry": `${rr.top - cr.top - cb.clientTop}px`, "--lg-rw": `${rr.width}px` });
          row.classList.add("lg-nav-row-out");
          this.navRowCollapse(tabsEl, header, h0);
        } else tabsEl.classList.add("lg-nav-two");
      }
      row.lgNoneTimer = window.setTimeout(() => {
        const none = !row.querySelector(".lg-nav-btn:not(.lg-nav-leaving)");
        row.classList.remove("lg-nav-row-out");
        row.classList.toggle("lg-nav-none", none);
        tabsEl.classList.toggle("lg-nav-two", !none);
      }, 260);
    } else {
      if (row.classList.contains("lg-nav-row-out")) {
        row.classList.remove("lg-nav-row-out");
        if (tabsEl.lgCollapseEnd) tabsEl.lgCollapseEnd();
      }
      row.classList.toggle("lg-nav-none", buttons.length === 0);
      tabsEl.classList.toggle("lg-nav-two", buttons.length > 0);
    }
    if (entering) {
      this.refractNow(run);
      entering.forEach((p) => this.refractNow(p));
    }
    this.nnTabRow(tabsEl, leaf);
    this.widgetSync(tabsEl, leaf);
    const inner = header.querySelector(":scope > .workspace-tab-header-container-inner");
    const count = inner ? inner.querySelectorAll(":scope > .workspace-tab-header").length : 0;
    const listed = !!tabsEl.closest(".lg-tab-list");
    tabsEl.classList.toggle("lg-one", !listed && count === 1);
    const n = String(Math.max(1, count));
    if (tabsEl.style.getPropertyValue("--lg-tab-n") !== n) tabsEl.setCssProps({ "--lg-tab-n": n });
    let sec = header.querySelector(":scope > .lg-list-section");
    const withSec = listed && count > 1;
    tabsEl.classList.toggle("lg-sec", withSec);
    if (withSec) {
      if (!sec) sec = header.createDiv({ cls: ["lg-list-section", INJECTED] });
      const name = leaf ? leaf.getDisplayText() : "";
      if (sec.textContent !== name) sec.setText(name);
    } else if (sec) sec.remove();
    this.navSearchSync(tabsEl);
  },
  // 패널 검색 (넓게 모드, 사용자 요청): 버튼 줄에 자리가 넉넉하면 돋보기 버튼이 알약으로 넓어지고 Obsidian 검색 칸이 그 안에 들어간다
  // (칸반 검색과 같은 방식). 켜고 끄는 것은 Obsidian 이 정하고(원래 버튼), 여기서는 켜져 있는 동안 검색 칸 자리만 옮긴다.
  // 남는 폭이 NAV_SEARCH_MIN 보다 적으면 머리 줄의 원래 자리에 둔다. 옮겨 온 동안은 tabsEl.lgSearchIn 에 기억한다.
  // 넓게 썼으면 true (머리 줄 검색창의 나타남·사라짐 움직임은 건너뛴다)
  navSearchSync(tabsEl) {
    const doc = tabsEl.ownerDocument;
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    const row = header && header.querySelector(":scope > .lg-nav-row");
    const leaf = this.activeLeafOf(tabsEl);
    const root = leaf && leaf.view ? leaf.view.containerEl : null;
    const cur = tabsEl.lgSearchIn || null;
    if (row && !laidOut(row)) return !!cur;
    const ok = row && root && !this.unloaded && this.tabWideOf(tabsEl) && !tabsEl.classList.contains("lg-nav-fold");
    const p = ok ? els(row.querySelectorAll(".lg-nav-btn:not(.lg-nav-leaving)")).find(
      (x) => x.lgSrc && x.lgSrc.isConnected && root.contains(x.lgSrc) && x.lgSrc.querySelector(".lucide-search")
    ) : null;
    const head = p ? p.lgSrc.closest(".nav-header") : null;
    const sc = cur && cur.head === head ? cur.sc : head && head.querySelector(":scope > .search-input-container");
    let w = 0;
    if (p && sc && sc.style.display !== "none") {
      const base = p.offsetHeight;
      const parts = els(row.querySelectorAll(":scope > .lg-nav-run, :scope > .lg-nav-rest")).filter((x) => x.childElementCount > 0);
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      const need = parts.reduce((sum, x) => sum + x.offsetWidth, 0) + gap * Math.max(0, parts.length - 1) - (p.offsetWidth - base);
      const free = row.getBoundingClientRect().width - need;
      if (free >= NAV_SEARCH_MIN) w = base + Math.min(NAV_SEARCH_MAX - base, free);
    }
    if (cur && (!w || cur.p !== p || cur.sc !== sc)) this.navSearchOut(tabsEl);
    if (!w) return !!cur;
    p.setCssProps({ "--lg-ns-w": `${w}px` });
    if (!tabsEl.lgSearchIn) {
      const input = sc.querySelector("input");
      const focused = !!input && doc.activeElement === input;
      p.appendChild(sc);
      p.classList.add("lg-nav-search");
      if (input && (focused || performance.now() - (p.lgClickAt || 0) < 600)) input.focus();
      const mo = new MutationObserver(() => this.navSearchSync(tabsEl));
      mo.observe(sc, { attributes: true, attributeFilter: ["style"] });
      tabsEl.lgSearchIn = { p, sc, head, mo };
    }
    return true;
  },
  // 넓혀 둔 검색 칸을 원래 머리 줄로 돌려보내고 버튼을 원으로 되돌린다 (머리 줄이 닫힌 보기여도 돌려보낸다)
  // 버튼이 사라지는 중이면(다른 보기로 바뀜) 버튼은 넓은 채로 두고 검색 칸 사본을 남겨, 버튼과 함께 줄며 흐려지게 한다.
  // 켜진 채로 돌려보내면(패널이 좁아짐) 머리 줄 검색창이 나타나는 움직임을 건다
  navSearchOut(tabsEl) {
    const cur = tabsEl.lgSearchIn;
    if (!cur) return;
    tabsEl.lgSearchIn = null;
    cur.mo.disconnect();
    const leaving = cur.p.classList.contains("lg-nav-leaving");
    const show = !leaving && !this.unloaded && cur.sc.style.display !== "none" && cur.head.isConnected;
    const below = show ? this.headBelow(cur.head) : null;
    if (leaving) {
      const ghost = cur.sc.cloneNode(true);
      const input = cur.sc.querySelector("input");
      const gInput = ghost.querySelector("input");
      if (input && gInput) gInput.value = input.value;
      ghost.classList.add(INJECTED);
      cur.p.appendChild(ghost);
    }
    cur.head.appendChild(cur.sc);
    if (!leaving) {
      cur.p.classList.remove("lg-nav-search");
      cur.p.style.removeProperty("--lg-ns-w");
    }
    if (show) queueMicrotask(() => cur.sc.getClientRects().length && this.headSearchIn(cur.sc, below));
  },
  // 머리 줄 아래 내용의 지금 자리. 칸이 아니라 안의 첫 내용으로 잰다: 머리 줄 판정(lg-bare-head)이 바뀌면 칸의 위 여백이 함께 바뀌어
  // 칸 자체는 탭 줄 높이만큼 더 움직이지만 내용은 검색창 높이만큼만 움직인다
  headBelow(head) {
    const out = [];
    for (let k = head.nextElementSibling; k; k = k.nextElementSibling) out.push([k, (k.firstElementChild || k).getBoundingClientRect().top]);
    return out;
  },
  // 머리 줄 아래 내용이 headBelow 로 잰 자리에서 지금 자리로 미끄러진다
  headSlide(below, duration) {
    for (const [k, top] of below) {
      const dy = top - (k.firstElementChild || k).getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5) k.animate([{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }], { duration, easing: EASE.settle });
    }
  },
  // 머리 줄 검색창이 나타남: 0.4배에서 살짝 넘치며 커지고, 아래 내용은 미끄러져 내려간다
  headSearchIn(sc, below) {
    const opt = { duration: 260, easing: EASE.pop };
    this.headSlide(below, opt.duration);
    sc.animate(
      [
        { transform: "scale(0.4)", opacity: 0 },
        { transform: "scale(1)", opacity: 1 }
      ],
      opt
    );
  },
  // 넓게 모드 버튼 줄의 버튼이 나타나고 사라지는 움직임 (사용자 요청): 제자리에서 가로세로가 같이 줄어들며 흐려지고,
  // 나타날 때는 반대로 제자리에서 커지며 또렷해진다. 자리를 밀거나 당기지 않는다.
  // 사라지는 버튼은 원래 자리 그대로 띄워(배치에서 빼) 새 버튼이 처음부터 제자리에 놓이게 한다 (CSS: .lg-nav-leaving).
  // 부모(알약 .lg-nav-run 또는 원형 버튼 묶음)는 바꾸지 않는다: 원형 버튼의 유리는 부모 기준 규칙이라 옮기면 사라진다.
  // 띄우는 기준은 위치 기준 요소(offsetParent)
  // 모두 잰 다음에 쓴다: 번갈아 하면 버튼마다 배치를 다시 계산한다
  navBtnMeasure(btns) {
    const at = btns.map((p) => {
      const cb = p.offsetParent;
      if (!cb) return null;
      const cr = cb.getBoundingClientRect();
      const br = p.getBoundingClientRect();
      return { "--lg-gx": `${br.left - cr.left - cb.clientLeft}px`, "--lg-gy": `${br.top - cr.top - cb.clientTop}px`, "--lg-gw": `${br.width}px`, "--lg-gh": `${br.height}px` };
    });
    btns.forEach((p, i) => {
      if (!at[i]) return;
      p.setCssProps(at[i]);
      p.lgMeasured = true;
    });
  },
  // 둘째 줄이 빠질 때 내용이 올라오는 움직임: 헤더는 내용 위에 떠 있고 내용은 탭 줄 높이(--header-height)만큼 내려 두므로,
  // 그 값을 옛 높이에서 새 높이로 프레임마다 줄인다. 그동안 헤더 자체는 새 높이로 묶어 탭 알약이 움직이지 않게 한다
  // Notebook Navigator(사용자 설치)가 보이는 맨 위 묶음: 넓게 모드에서 첫 줄(버튼 줄)이 비므로 탭 알약을 첫 줄(패널 접기 버튼 옆)로 올리고
  // 머리 줄을 한 줄로 줄인다 (사용자 요청, 테마 .lg-nn-one). 오갈 때 탭 알약은 옛 자리에서 새 자리로 미끄러지고, 내용 칸도 함께 미끄러진다
  nnTabRow(tabsEl, leaf) {
    const nn = !!leaf && !!leaf.view && leaf.view.getViewType() === "notebook-navigator";
    tabsEl.classList.toggle("lg-nn", nn);
    const shown = this.nnShown();
    if (this.nnWasShown !== shown) {
      this.nnWasShown = shown;
      this.requestRefresh();
    }
    const split = tabsEl.closest(".workspace-split");
    if (split) split.classList.toggle("lg-nn-shown", !!split.querySelector(":scope > .workspace-tabs.lg-nn"));
    const list = !!tabsEl.closest(".lg-tab-list");
    const want = nn && tabsEl.classList.contains("mod-top") && (list || this.tabWideOf(tabsEl) && !tabsEl.closest(".lg-tab-widget"));
    const cls = list ? "lg-nn-list" : "lg-nn-one";
    tabsEl.classList.remove(list ? "lg-nn-one" : "lg-nn-list");
    if (tabsEl.classList.contains(cls) === want) return;
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    const inner = header && header.querySelector(":scope > .workspace-tab-header-container-inner");
    if (!header || !inner || header.offsetParent === null) {
      tabsEl.classList.toggle(cls, want);
      return;
    }
    const h0 = header.offsetHeight;
    const r0 = inner.getBoundingClientRect();
    const row = header.querySelector(":scope > .lg-nav-row");
    const cb = row && row.offsetParent;
    if (want && !list && row && cb && !row.classList.contains("lg-nav-row-out") && row.querySelector(".lg-nav-leaving")) {
      const rr = row.getBoundingClientRect();
      const cr = cb.getBoundingClientRect();
      row.setCssProps({ "--lg-rx": `${rr.left - cr.left - cb.clientLeft}px`, "--lg-ry": `${rr.top - cr.top - cb.clientTop}px`, "--lg-rw": `${rr.width}px` });
      row.classList.add("lg-nav-row-out");
      window.setTimeout(() => {
        if (!row.isConnected || !row.classList.contains("lg-nav-row-out") || row.querySelector(".lg-nav-leaving")) return;
        row.classList.toggle("lg-nav-none", !row.querySelector(".lg-nav-btn"));
        row.classList.remove("lg-nav-row-out");
      }, 260);
    }
    const sec = list ? header.querySelector(":scope > .lg-list-section") : null;
    const s0 = sec ? sec.getBoundingClientRect() : null;
    tabsEl.classList.toggle(cls, want);
    const r1 = inner.getBoundingClientRect();
    const opt = { duration: 240, easing: EASE.settle };
    const anims = [];
    const run = (el, kf) => {
      if (el.lgNnAnim) el.lgNnAnim.cancel();
      el.lgNnAnim = el.animate(kf, opt);
      anims.push(el.lgNnAnim);
    };
    const from = { transform: `translate(${(r0.left - r1.left).toFixed(1)}px, ${(r0.top - r1.top).toFixed(1)}px)` };
    const to = { transform: "none" };
    const dw = r1.width - r0.width;
    if (list && Math.abs(dw) > 0.5) {
      if (dw < 0) {
        from.marginInlineEnd = `${dw.toFixed(1)}px`;
        to.marginInlineEnd = "0px";
      } else {
        const right = !!tabsEl.closest(".mod-right-split");
        const pad = right ? "paddingInlineStart" : "paddingInlineEnd";
        from[pad] = `${dw.toFixed(1)}px`;
        to[pad] = "0px";
        if (right) from.transform = `translate(0px, ${(r0.top - r1.top).toFixed(1)}px)`;
      }
    }
    run(inner, [from, to]);
    if (sec && s0) {
      const s1 = sec.getBoundingClientRect();
      if (Math.abs(s0.top - s1.top) > 0.5) run(sec, [{ transform: `translateY(${(s0.top - s1.top).toFixed(1)}px)` }, { transform: "none" }]);
    }
    const dh = h0 - header.offsetHeight;
    const cont = tabsEl.querySelector(":scope > .workspace-tab-container");
    if (cont && Math.abs(dh) > 0.5) run(cont, [{ transform: `translateY(${dh.toFixed(1)}px)` }, { transform: "none" }]);
    anims.forEach((a) => a.pause());
    const t0 = window.performance.now();
    let last = t0;
    let calm = 0;
    const wait = (now) => {
      calm = now - last < NN_SMOOTH_MS ? calm + 1 : 0;
      last = now;
      if (calm >= 2 || now - t0 > NN_WAIT_MS) anims.forEach((a) => a.playState === "paused" && a.play());
      else window.requestAnimationFrame(wait);
    };
    window.requestAnimationFrame(wait);
  },
  navRowCollapse(tabsEl, header, h0) {
    if (tabsEl.lgCollapseEnd) tabsEl.lgCollapseEnd();
    const h1 = header.offsetHeight;
    header.setCssProps({ height: `${h1}px` });
    const t0 = window.performance.now();
    let raf = 0;
    const end = () => {
      window.cancelAnimationFrame(raf);
      tabsEl.style.removeProperty("--header-height");
      header.style.removeProperty("height");
      if (tabsEl.lgCollapseEnd === end) tabsEl.lgCollapseEnd = null;
    };
    const step = (now) => {
      const u = Math.min(1, Math.max(0, (now - t0) / 240));
      const e = 1 - Math.pow(1 - u, 3);
      tabsEl.setCssProps({ "--header-height": `${h0 + (h1 - h0) * e}px` });
      if (u < 1) raf = window.requestAnimationFrame(step);
      else end();
    };
    tabsEl.lgCollapseEnd = end;
    step(t0);
  },
  navBtnLeave(p) {
    if (!p.lgMeasured) return p.remove();
    p.classList.add("lg-nav-leaving");
    const anim = p.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.4)", opacity: 0 }
      ],
      { duration: 200, easing: EASE.exit, fill: "forwards" }
    );
    const done = () => p.remove();
    anim.onfinish = anim.oncancel = done;
    window.setTimeout(done, 400);
  },
  // 알약째 사라질 때: 크기를 지금 그대로 고정하고(안의 버튼이 배치에서 빠져도 접히지 않게) 제자리에서 줄어들며 흐려진다
  navPillPin(run) {
    const r = run.getBoundingClientRect();
    run.setCssProps({ "--lg-pw": `${r.width}px`, "--lg-ph": `${r.height}px` });
    run.classList.add("lg-nav-pinned");
  },
  navPillLeave(run) {
    const anim = run.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.4)", opacity: 0 }
      ],
      { duration: 200, easing: EASE.exit, fill: "forwards" }
    );
    run.lgPillAnim = anim;
    let ended = false;
    const done = () => {
      if (ended) return;
      ended = true;
      if (run.lgPillAnim === anim) run.lgPillAnim = null;
      run.querySelectorAll(":scope > .lg-nav-leaving").forEach((g) => g.remove());
      run.classList.remove("lg-nav-pinned");
      anim.cancel();
    };
    anim.onfinish = anim.oncancel = done;
    window.setTimeout(done, 400);
  },
  navBtnEnter(p) {
    p.animate([{ transform: "scale(0.4)" }, { transform: "scale(1)" }], { duration: 240, easing: EASE.settle });
    p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240 * 0.3 });
  },
  // 버튼 종류: "menu" = 누르면 메뉴가 뜬다, "toggle" = 켜고 끈다(모두 접기·펼치기 포함, 사용자 요청), "run" = 눌러서 실행
  navKind(b) {
    if (this.opensMenu(b)) return "menu";
    const label = b.getAttribute("aria-label") || "";
    const svg = b.querySelector("svg");
    const icon = svg ? svg.getAttribute("class") || "" : "";
    this.toggleLabels = this.toggleLabels || /* @__PURE__ */ new Set();
    if (b.classList.contains("is-active")) this.toggleLabels.add(label);
    if (this.toggleLabels.has(label)) return "toggle";
    if (/lucide-(chevrons-down-up|chevrons-up-down|gallery-vertical|sliders)/.test(icon)) return "toggle";
    if (/접기|펼치기|자동|보기|표시|설정|필터|collapse|expand|auto|show|toggle|setting|filter/i.test(label)) return "toggle";
    return "run";
  },
  // 패널 탭 알약을 패널 머리 줄 가운데에 둔다. 알약 양옆 버튼(닫기····)의 폭 차이만큼 좁은 쪽에 빈칸을 둔다.
  // 자리가 넉넉하면 가운데, 모자라면 빈칸부터 줄어 알약이 밀리고, 그래도 모자라면 알약 안에서 스크롤된다.
  // ··· 이 접히고 펼쳐지는 애니메이션과 같이 움직이도록, 재는 값은 애니메이션 중의 자리가 아니라 접힘 여부로 정한다
  balanceSide(tabsEl) {
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    const inner = header && header.querySelector(":scope > .workspace-tab-header-container-inner");
    if (!inner) return;
    let sp = header.querySelector(":scope > .lg-side-balance");
    if (!sp) {
      sp = createDiv({ cls: ["lg-side-balance", INJECTED] });
      header.insertBefore(sp, inner);
    }
    if (!header.querySelector(":scope > .lg-ptab-ring")) header.insertBefore(createDiv({ cls: ["lg-ptab-ring", INJECTED] }), inner);
    if (!laidOut(header)) return;
    const cs = getComputedStyle(header);
    const gap = parseFloat(cs.columnGap) || 0;
    const kids = els(header.children).filter(
      (c) => c !== sp && c !== inner && !c.classList.contains("lg-seg-indicator") && c.getClientRects().length && getComputedStyle(c).position !== "absolute"
    );
    let L = parseFloat(cs.paddingLeft) || 0;
    let R = parseFloat(cs.paddingRight) || 0;
    if (header.closest(".mod-left-split")) {
      const ribbon = header.ownerDocument.querySelector(".workspace-ribbon:is(.mod-left, .mod-primary)");
      const rr = ribbon && ribbon.getClientRects().length ? ribbon.getBoundingClientRect() : null;
      const hl = header.getBoundingClientRect().left;
      if (rr && rr.width > 0.5 && rr.left < hl) L += hl - rr.left;
    }
    let after = false;
    for (const c of els(header.children)) {
      if (c === inner) after = true;
      if (!kids.includes(c)) continue;
      const w2 = c.classList.contains("lg-nav-more-off") ? 0 : c.offsetWidth + gap;
      if (after) R += w2;
      else L += w2;
    }
    const diff = R - L;
    const w = Math.abs(diff);
    if (w < 1) {
      sp.style.removeProperty("flex-basis");
      sp.classList.toggle("lg-basis-0", true);
      return;
    }
    const want = diff > 0 ? inner : inner.nextSibling;
    if (diff > 0 ? sp.nextSibling !== inner : sp.previousSibling !== inner) header.insertBefore(sp, want);
    sp.classList.toggle("lg-basis-0", false);
    sp.style.flexBasis = `${w.toFixed(1)}px`;
  },
  // 사이드바 탭의 ··· 메뉴에 넣을 원래 버튼들: 버튼 줄(숨겨지지 않은 것) + 검색 탭의 검색 설정 버튼
  navItemsOf(leaf) {
    if (!leaf || !leaf.view || !leaf.view.containerEl) return [];
    const root = leaf.view.containerEl;
    const items = els(root.querySelectorAll(":scope > .nav-header .nav-buttons-container > .clickable-icon")).filter(
      (b) => b.style.display !== "none"
    );
    const searchSettings = root.querySelector(":is(:scope, :scope > .view-content) > .search-row > .clickable-icon");
    if (searchSettings) items.push(searchSettings);
    return items;
  },
  // 메뉴에 넣을 게 없는 탭이면 ··· 을 접는다
  updateNavMore(tabsEl) {
    const btn = tabsEl.querySelector(":scope > .workspace-tab-header-container > .lg-nav-more");
    if (!btn) return;
    btn.classList.toggle("lg-nav-more-off", this.navItemsOf(this.activeLeafOf(tabsEl)).length === 0);
    this.renderNavRow(tabsEl);
    this.balanceSide(tabsEl);
    this.navFoldCheck(tabsEl);
    window.clearTimeout(tabsEl.lgFoldTimer);
    tabsEl.lgFoldTimer = window.setTimeout(() => !this.unloaded && this.navFoldCheck(tabsEl), 300);
  },
  openNavMenu(tabsEl, anchor) {
    const leaf = this.activeLeafOf(tabsEl);
    const buttons = this.navItemsOf(leaf);
    if (buttons.length === 1 && this.openViewMore(buttons[0], anchor)) return;
    if (!anchor.lgNavSnap) {
      const subs = buttons.filter((b) => this.opensMenu(b));
      if (subs.length) {
        anchor.lgNavSnap = true;
        const snaps = /* @__PURE__ */ new Map();
        void subs.reduce((p, b) => p.then(() => this.withHiddenMenu(b, (m) => this.readMenu(m)).then((v) => v && snaps.set(b, v))), Promise.resolve()).then(() => {
          anchor.lgNavSnap = false;
          this.showNavMenu(buttons, anchor, snaps);
        });
        return;
      }
    }
    this.showNavMenu(buttons, anchor, /* @__PURE__ */ new Map());
  },
  showNavMenu(buttons, anchor, snaps) {
    const menu = new import_obsidian13.Menu();
    if (buttons.length === 0) {
      menu.addItem((item) => item.setTitle(tr("\uC0AC\uC6A9\uD560 \uBA54\uB274\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4", "No menu items available")).setDisabled(true));
    }
    for (const b of buttons) {
      const svg = b.querySelector("svg");
      const icon = svg ? strs(svg.classList).find((c) => c.startsWith("lucide-")) : null;
      const snap = snaps.get(b);
      if (snap && snap.length) {
        menu.addItem((item) => {
          item.setTitle(b.getAttribute("aria-label") || "").setIcon(icon || null);
          const sub = item.setSubmenu();
          snap.forEach((it, i) => {
            if (it.sep) return sub.addSeparator();
            sub.addItem((si) => {
              si.setTitle(it.title).setIcon(it.icon || null);
              if (it.checked) si.setChecked(true);
              if (it.disabled) si.setDisabled(true);
              si.onClick(() => window.setTimeout(() => {
                void this.withHiddenMenu(b, (m) => {
                  const el = m.querySelectorAll(".menu-item, .menu-separator")[i];
                  if (el) el.click();
                });
              }, 0));
            });
          });
        });
        continue;
      }
      menu.addItem((item) => {
        item.setTitle(b.getAttribute("aria-label") || "").setIcon(icon || null);
        if (b.hasClass("is-active")) item.setChecked(true);
        item.onClick(() => this.clickOriginal(b, anchor, 0));
      });
    }
    const r = anchor.getBoundingClientRect();
    menu.setParentElement(anchor);
    menu.showAtPosition({ x: r.right - 1, y: r.bottom + MENU_DROP, width: 1, overlap: true, left: true });
  },
  // 모바일 서랍의 보기 전환 줄(테마가 Obsidian 보기 목록을 가로 알약으로 펼친 것)에 렌즈를 붙인다.
  // 목록 항목의 .is-active 는 Obsidian 이 바꾼다 (recomputeChildrenDimensions)
  watchDrawerTabs(drawer) {
    const opts = drawer && drawer.containerEl && drawer.containerEl.querySelector(".workspace-drawer-tab-options");
    const list = opts && opts.querySelector(":scope > .workspace-drawer-tab-options-list");
    if (!list || this.segWatched.has(opts)) return;
    this.segWatched.add(opts);
    const lens = new SegmentLens(opts, list, this);
    lens.keepH = true;
    if (import_obsidian13.Platform.isPhone) this.register(holdTabs(list, lens));
    const bakeRo = new ResizeObserver(() => lens.prebakeAll());
    bakeRo.observe(list);
    this.register(() => bakeRo.disconnect());
    const current = () => list.querySelector(":scope > .workspace-tab-header.is-active");
    let last = current();
    const obs = new MutationObserver(() => {
      const cur = current();
      if (cur && last && cur !== last && last.isConnected && list.children.length > 1) lens.moveTo(last, cur);
      last = cur;
    });
    obs.observe(list, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    this.observers.push(obs);
    this.register(() => lens.stop());
  },
  // 모바일 서랍: 지금 보기의 버튼 줄(새 노트·새 폴더·정렬 등, 테마가 숨긴다)을 서랍 머리 오른쪽 ··· 버튼의 메뉴로 모은다.
  // 메뉴 항목을 누르면 원래 버튼을 눌러 Obsidian 동작을 그대로 쓴다. 버튼 줄이 없는 보기에서는 ··· 을 숨긴다
  setupDrawerMore(drawer) {
    const c = drawer && drawer.containerEl;
    const head = c && c.querySelector(".workspace-drawer-header");
    const content = c && c.querySelector(".workspace-drawer-active-tab-content");
    if (!head || !content || head.querySelector(":scope > .lg-drawer-more")) return;
    if (import_obsidian13.Platform.isPhone) {
      const win = c.ownerDocument.defaultView || window;
      const put = () => {
        const h = head.offsetHeight;
        if (!h) return;
        const v = `${h}px`;
        if (c.style.getPropertyValue("--lg-dhead-h") !== v) c.style.setProperty("--lg-dhead-h", v);
      };
      const ro = new win.ResizeObserver(put);
      ro.observe(head);
      put();
      this.register(() => {
        ro.disconnect();
        c.style.removeProperty("--lg-dhead-h");
      });
    }
    const btn = head.createDiv({ cls: ["clickable-icon", "workspace-drawer-header-icon", "mod-raised", "lg-drawer-more", INJECTED] });
    (0, import_obsidian13.setIcon)(btn, "more-horizontal");
    btn.setAttribute("aria-label", tr("\uBA54\uB274", "Menu"));
    const buttons = () => {
      const bar = content.querySelector(".nav-buttons-container");
      const list = bar ? els(bar.querySelectorAll(":scope > .clickable-icon")).filter((b) => b.style.display !== "none" && !b.classList.contains("is-hidden")) : [];
      const searchSettings = content.querySelector('.workspace-leaf-content[data-type="search"] .search-row > .clickable-icon');
      if (searchSettings) list.push(searchSettings);
      return list;
    };
    const side = drawer === this.app.workspace.leftSplit ? "left" : "right";
    const kids = () => (drawer.children || []).length;
    const sync = () => {
      btn.toggle(buttons().length > 0 || this.drawerSplitOn() && kids() > 1);
      if (drawer) this.phoneMoreSync(drawer);
    };
    sync();
    this.register(() => {
      c.classList.remove("lg-no-more");
      if (drawer) drawer.lgMoreView = null;
    });
    btn.addEventListener("click", (e) => {
      if (btn.classList.contains("has-active-menu")) {
        this.tellMenus(btn, "click");
        return;
      }
      if (btn.ownerDocument.querySelector(".menu:not(.lg-menu-ghost)")) this.tellMenus(btn, "mousedown");
      const list = buttons();
      if (!list.length && !(this.drawerSplitOn() && kids() > 1)) return;
      const menu = new import_obsidian13.Menu();
      for (const b of list) {
        const svg = b.querySelector("svg");
        const icon = svg && strs(svg.classList).find((k) => k !== "svg-icon");
        menu.addItem((item) => {
          item.setTitle(b.getAttribute("aria-label") || "");
          if (icon) item.setIcon(icon);
          if (b.classList.contains("is-active")) item.setChecked(true);
          item.onClick(() => window.setTimeout(() => b.isConnected && b.click(), 0));
        });
      }
      if (drawer) this.drawerSplitMenu(menu, drawer, side);
      const r = btn.getBoundingClientRect();
      const winH = btn.ownerDocument.documentElement.clientHeight;
      const up = r.top + r.height / 2 > winH / 2;
      menu.setParentElement(btn);
      menu.showAtPosition({ x: r.right - 1, y: up ? r.top - MENU_DROP : r.bottom + MENU_DROP, width: 1, overlap: true, left: true });
    });
    const LIST = ".nav-files-container, .tree-item-children, .search-result-container, .search-results-children";
    const obs = new MutationObserver((recs) => {
      if (recs.every((r) => r.target.nodeType === 1 && r.target.closest(LIST))) return;
      sync();
    });
    obs.observe(content, { subtree: true, childList: true });
    this.observers.push(obs);
  },
  // 사이드바 탭 그룹마다 렌즈 하나를 붙이고 선택 변화를 지켜본다
  watchSegments(tabsEl) {
    if (this.segWatched.has(tabsEl)) return;
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    const inner = header && header.querySelector(":scope > .workspace-tab-header-container-inner");
    if (!inner) return;
    this.segWatched.add(tabsEl);
    const lens = new SegmentLens(header, inner, this);
    lens.prebakeAll();
    this.registerDomEvent(inner, "scroll", () => inner.style.setProperty("--lg-sx", `${inner.scrollLeft}px`), { passive: true });
    const win = header.ownerDocument.defaultView || window;
    let rb = 0;
    let bakeT = 0;
    const ro = new win.ResizeObserver(() => {
      win.clearTimeout(bakeT);
      bakeT = win.setTimeout(() => !this.unloaded && header.isConnected && lens.prebakeAll(), 300);
      if (rb) return;
      rb = win.requestAnimationFrame(() => {
        rb = 0;
        if (header.isConnected && header.getBoundingClientRect().width > 0) this.balanceSide(tabsEl);
      });
    });
    ro.observe(header);
    this.register(() => ro.disconnect());
    const current = () => inner.querySelector(":scope > .workspace-tab-header.is-active");
    let last = current();
    const obs = new MutationObserver(() => {
      const cur = current();
      const hiddenBar = !!tabsEl.closest(".lg-tab-widget") && !tabsEl.classList.contains("lg-wg-open");
      if (cur && last && cur !== last && last.isConnected && inner.children.length > 1 && !hiddenBar) lens.moveTo(last, cur);
      if (cur !== last) this.updateNavMore(tabsEl);
      else {
        this.renderNavRow(tabsEl);
        lens.prebakeAll();
      }
      last = cur;
    });
    obs.observe(inner, { subtree: true, childList: true, attributes: true, attributeFilter: ["class"] });
    this.observers.push(obs);
    this.register(() => lens.stop());
  }
};

// src/tabs.ts
var import_obsidian14 = require("obsidian");

// src/web-page.ts
var isWebView = (v) => !!v && typeof v.getViewType === "function" && v.getViewType() === "webviewer";
var WEB_KEYS_PASS = /* @__PURE__ */ new Set(["Enter", "Escape", "ArrowUp", "ArrowDown", "Tab"]);
var WEB_CARD_K = 2;
var WEB_PAGE_SCRIPT = `(() => {
  const prevX = window.__lgInset;
  window.__lgInset = __LG_INSET__;
  // \uACE0\uC815 \uC694\uC18C\uAC00 \uC0C8 \uC790\uB9AC\uB85C \uC6C0\uC9C1\uC774\uB294 \uC2DC\uAC04(ms). \uD0ED \uC904\uC744 \uC811\uACE0 \uD3BC \uB54C \uB760\uC640 \uAC19\uC774 \uC6C0\uC9C1\uC774\uAC8C \uD55C\uB2E4. \uC774\uBC88\uC5D0 \uB9DE\uCD9C \uB54C\uB9CC \uC4F4\uB2E4
  window.__lgAnim = __LG_ANIM__;
  // \uD50C\uB7EC\uADF8\uC778\uC774 \uBCF4\uB0B8 \uC2DC\uAC01. \uD398\uC774\uC9C0\uC5D0 \uB2FF\uAE30\uAE4C\uC9C0 \uAC78\uB9B0 \uC2DC\uAC04\uB9CC\uD07C \uC6C0\uC9C1\uC784\uC744 \uC55E\uB2F9\uACA8 \uB760\uC640 \uB9DE\uCD98\uB2E4: \uADF8\uB9CC\uD07C \uB9C9\uB300\uAC00 \uB760\uBCF4\uB2E4 \uB2A6\uAC8C \uCD9C\uBC1C\uD588\uB2E4 (\uC0AC\uC6A9\uC790 \uC9C0\uC801)
  window.__lgLate = Math.max(0, Date.now() - __LG_SENT__);
  // \uB2E4\uC2DC \uB123\uC744 \uB54C(\uD0ED \uC904 \uCD95\uC18C\uB85C \uB760 \uB192\uC774\uAC00 \uBC14\uB01C) \uC704 \uC5EC\uBC31\uC774 \uBC14\uB010 \uB9CC\uD07C \uC2A4\uD06C\uB864\uC744 \uC62E\uACA8, \uC77D\uB358 \uB0B4\uC6A9\uC774 \uC81C\uC790\uB9AC\uC5D0 \uC788\uAC8C \uD55C\uB2E4
  if (window.__lgGS) { window.__lgGS(); window.__lgAnim = 0; if (prevX != null && scrollY > 0) scrollBy(0, window.__lgInset - prevX); return; }
  const root = document.documentElement;
  // \uD654\uBA74 \uC704\uCABD\uC5D0 \uBD99\uB294 \uACE0\uC815\xB7\uC2A4\uD2F0\uD0A4 \uC694\uC18C\uB97C \uC5EC\uBC31\uB9CC\uD07C \uB0B4\uB9B0\uB2E4. \uACE0\uC815 \uC694\uC18C\uB294 \uD0ED \uC904 \uC544\uB798 FIX_BAND(px)\uAE4C\uC9C0 \uCC3E\uB294\uB2E4: \uB9E8 \uC704 \uB760\uB9CC \uBCF4\uBA74
  // \uC720\uD29C\uBE0C\uCC98\uB7FC \uC0C1\uB2E8 \uBC14 \uBC11\uC5D0 \uBD99\uB294 \uACE0\uC815 \uC694\uC18C(\uC67C\uCABD \uBA54\uB274\xB7\uCE69 \uC904)\uAC00 \uC81C\uC790\uB9AC\uC5D0 \uB0A8\uC544 \uB0B4\uB824\uC628 \uC0C1\uB2E8 \uBC14\uC640 \uACB9\uCCE4\uB2E4 (\uC0AC\uC6A9\uC790 \uC9C0\uC801).
  // \uD398\uC774\uC9C0 \uC2A4\uD06C\uB9BD\uD2B8\uAC00 \uC9C1\uC811 \uC790\uB9AC\uB97C \uC815\uD558\uB294 \uC694\uC18C(\uC778\uB77C\uC778 top, \uD234\uD301\xB7\uD31D\uC5C5)\uB294 \uAC74\uB4DC\uB9AC\uC9C0 \uC54A\uB294\uB2E4. \uC2A4\uD2F0\uD0A4\uB294 \uD654\uBA74 \uB9E8 \uC704\uC5D0 \uBD99\uC740 \uAC83\uB9CC
  const FIX_BAND = 300;
  // \uC694\uC18C e \uC758 top \uC744 v \uB85C \uC62E\uAE34\uB2E4. \uB760\uC640 \uAC19\uC774 \uC6C0\uC9C1\uC77C \uB54C(__lgAnim)\uB294 \uC7A0\uAE50 top \uC804\uD658\uC744 \uAC74\uB2E4(\uC6D0\uB798 \uC778\uB77C\uC778 \uC804\uD658\uC740 \uB05D\uB098\uBA74 \uB418\uB3CC\uB9B0\uB2E4).
  // \uD398\uC774\uC9C0 \uD2C0(lgPage)\uC740 \uC2A4\uD06C\uB864 \uBCF4\uC815\uACFC \uD568\uAED8 \uBC14\uB85C \uC62E\uAE34\uB2E4: \uCC9C\uCC9C\uD788 \uC62E\uAE30\uBA74 \uBCF4\uC815\uC73C\uB85C \uD55C \uBC88, \uD2C0\uC774 \uC6C0\uC9C1\uC5EC \uB610 \uD55C \uBC88 \uB0B4\uC6A9\uC774 \uB35C\uCEF9\uAC70\uB838\uB2E4 (\uC720\uD29C\uBE0C).
  // \uCC98\uC74C \uC62E\uAE38 \uB54C(fresh)\uB3C4 \uC0AC\uC774\uD2B8\uAC00 top \uC5D0 \uAC78\uC5B4 \uB454 \uC804\uD658\uC744 \uC7A0\uAE50 \uAEBC \uBC14\uB85C \uC62E\uAE34\uB2E4: \uC0C8 \uD398\uC774\uC9C0\uB9C8\uB2E4 \uB9C9\uB300\uAC00 \uB9E8 \uC704\uC5D0\uC11C \uBBF8\uB044\uB7EC\uC838 \uB0B4\uB824\uC654\uB2E4 (obsidian.md)
  const put = (e, v, fresh) => {
    const ms = window.__lgAnim || 0;
    const page = e.dataset.lgPage !== undefined;
    if (ms && !page) {
      if (e.dataset.lgTr === undefined) {
        e.dataset.lgTr = e.style.getPropertyValue("transition");
        e.style.setProperty("transition", "top " + ms + "ms cubic-bezier(0.2, 0.8, 0.2, 1) -" + (window.__lgLate || 0) + "ms", "important");
        setTimeout(() => {
          if (e.dataset.lgTr === undefined) return;
          if (e.dataset.lgTr) e.style.setProperty("transition", e.dataset.lgTr); else e.style.removeProperty("transition");
          delete e.dataset.lgTr;
        }, ms + 50);
      }
      e.style.setProperty("top", v, "important");
    } else if (fresh || page) {
      const tr = e.style.getPropertyValue("transition");
      const pr = e.style.getPropertyPriority("transition");
      e.style.setProperty("transition", "none", "important");
      e.style.setProperty("top", v, "important");
      void e.offsetTop;
      if (tr) e.style.setProperty("transition", tr, pr); else e.style.removeProperty("transition");
    } else e.style.setProperty("top", v, "important");
  };
  const pageCB = () => getComputedStyle(document.body).position === "static" && getComputedStyle(root).position === "static";
  // quick: \uC774\uBBF8 \uC62E\uAE34 \uC694\uC18C\uB9CC \uB9DE\uCD98\uB2E4 (\uBB38\uC11C\uAC00 \uBC14\uB010 \uADF8 \uC790\uB9AC\uC5D0\uC11C \uBD80\uB978\uB2E4)
  const fixTop = (reset, quick) => {
    const X = window.__lgInset || 0;
    if (reset) {
      document.querySelectorAll("[data-lg-top]").forEach((e) => { e.style.removeProperty("top"); delete e.dataset.lgTop; delete e.dataset.lgPage; });
      return;
    }
    if (!X) return;
    const seen = new Set();
    // \uC774\uBBF8 \uC62E\uAE34 \uC694\uC18C\uB294 \uC9C0\uAE08 \uC790\uB9AC\uC640 \uC0C1\uAD00\uC5C6\uC774 \uC0C8 \uC5EC\uBC31\uC73C\uB85C \uC62E\uAE34\uB2E4. \uCC0D\uC5B4 \uCC3E\uAE30\uB9CC \uD558\uBA74 \uC5EC\uBC31\uC774 \uCEE4\uC9C8 \uB54C(\uD0ED \uC904\uC744 \uD3BC \uB54C) \uB0AE\uC740 \uC0C1\uB2E8 \uBC14\uAC00
    // \uCC0D\uB294 \uC790\uB9AC \uC704\uC5D0 \uC788\uC5B4 \uAC78\uB9AC\uC9C0 \uC54A\uC558\uB2E4 (\uC720\uD29C\uBE0C, \uC0AC\uC6A9\uC790 \uC9C0\uC801)
    for (const e of document.querySelectorAll("[data-lg-top]")) {
      seen.add(e);
      // \uC2A4\uD06C\uB864\uC5D0 \uB530\uB77C \uACE0\uC815\uACFC \uC77C\uBC18 \uBC30\uCE58\uB97C \uC624\uAC00\uB294 \uC694\uC18C(\uC720\uD29C\uBE0C \uBD84\uB958 \uCE69 \uC904)\uB294 \uACE0\uC815\uC77C \uB54C\uB9CC \uB0B4\uB9B0\uB2E4. \uC77C\uBC18 \uBC30\uCE58\uB85C \uB3CC\uC544\uC654\uC744 \uB54C top \uC774 \uB0A8\uC544 \uC788\uC73C\uBA74
      // \uC774\uBBF8 \uB0B4\uB824\uAC04 \uD398\uC774\uC9C0 \uD2C0 \uC548\uC5D0\uC11C \uD55C \uBC88 \uB354 \uB0B4\uB824\uAC14\uB2E4 (\uC0AC\uC6A9\uC790 \uC9C0\uC801)
      const pos = getComputedStyle(e).position;
      if (e.dataset.lgPage !== undefined ? pos !== "absolute" : pos !== "fixed" && pos !== "sticky") {
        if (e.style.getPropertyValue("top")) e.style.removeProperty("top");
        continue;
      }
      const v = (parseFloat(e.dataset.lgTop) + X) + "px";
      if (e.style.getPropertyValue("top") === v && e.style.getPropertyPriority("top") === "important") continue;
      put(e, v, false);
    }
    if (quick) return;
    const w = window.innerWidth;
    const ys = [1, Math.max(1, X - 1)];
    for (let y = X + 4; y < X + FIX_BAND && y < window.innerHeight; y += 24) ys.push(y);
    for (const fx of [0.02, 0.15, 0.3, 0.5, 0.7, 0.85, 0.98]) {
      for (const y of ys) {
        for (const el of document.elementsFromPoint(w * fx, y)) {
          for (let e = el; e && e !== root && e !== document.body; e = e.parentElement) {
            if (seen.has(e)) break;
            seen.add(e);
            const cs = getComputedStyle(e);
            const fixed = cs.position === "fixed";
            // \uBB38\uC11C \uAE30\uC900 \uC808\uB300 \uC704\uCE58 \uD2C0(body \uBC14\uB85C \uC544\uB798, \uC704\uCE58 \uC7A1\uD78C \uC870\uC0C1 \uC5C6\uC74C)\uC740 html \uC704 \uC5EC\uBC31\uC744 \uB530\uB974\uC9C0 \uC54A\uC544 \uB0B4\uC6A9\uC774 \uD0ED \uC904 \uB4A4\uC5D0 \uB0A8\uC558\uB2E4
            // (\uC720\uD29C\uBE0C ytd-app, \uC0AC\uC6A9\uC790 \uC9C0\uC801). \uACE0\uC815 \uC694\uC18C\uCC98\uB7FC top \uC5D0 \uC5EC\uBC31\uC744 \uB354\uD55C\uB2E4
            const page = cs.position === "absolute" && e.parentElement === document.body && pageCB();
            if (!fixed && !page && cs.position !== "sticky") continue;
            let fresh = false;
            if (e.dataset.lgTop === undefined) {
              if (e.style.top) continue;
              if (!fixed && !page && y > X) continue;
              const t = parseFloat(cs.top);
              if (!isFinite(t)) continue;
              e.dataset.lgTop = String(t);
              if (page) e.dataset.lgPage = "";
              fresh = true;
            }
            const v = (parseFloat(e.dataset.lgTop) + X) + "px";
            // \uAC19\uC740 \uAC12\uC774\uBA74 \uB2E4\uC2DC \uC4F0\uC9C0 \uC54A\uB294\uB2E4 (\uC4F0\uBA74 \uBB38\uC11C \uBCC0\uD654 \uAC10\uC2DC\uAC00 \uB2E4\uC2DC \uBD88\uB824 \uB05D\uC5C6\uC774 \uB3C8\uB2E4)
            if (e.style.getPropertyValue("top") !== v || e.style.getPropertyPriority("top") !== "important") {
              put(e, v, fresh);
            }
          }
        }
      }
    }
  };
  let raf = 0;
  let timer = 0;
  const tick = () => { raf = 0; fixTop(false); };
  const soon = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const later = () => { clearTimeout(timer); timer = setTimeout(tick, 250); };
  addEventListener("scroll", soon, { passive: true, capture: true });
  addEventListener("resize", soon);
  // \uD398\uC774\uC9C0\uB97C \uADF8\uB9AC\uB294 \uC911(webEarly \uB85C \uC77C\uCC0D \uB123\uC5C8\uC744 \uB54C)\uC5D0\uB294 \uB2E4\uC74C \uD654\uBA74 \uC804\uC5D0 \uBC14\uB85C \uB9DE\uCD98\uB2E4: \uBBF8\uB8E8\uBA74 \uACE0\uC815 \uB9C9\uB300\uAC00 \uB9E8 \uC704\uC5D0 \uADF8\uB824\uC84C\uB2E4\uAC00 \uB0B4\uB824\uC654\uB2E4
  // \uC774\uBBF8 \uC62E\uAE34 \uC694\uC18C\uB294 \uBB38\uC11C\uAC00 \uBC14\uB010 \uADF8 \uC790\uB9AC(\uB2E4\uC74C \uD654\uBA74 \uC804)\uC5D0\uC11C \uBC14\uB85C \uB9DE\uCD98\uB2E4: \uC0AC\uC774\uD2B8\uAC00 \uACE0\uC815\uC744 \uD480\uAC70\uB098 \uB2E4\uC2DC \uAC78\uBA74 \uD55C \uD654\uBA74 \uB3D9\uC548 \uC5C9\uB6B1\uD55C \uC790\uB9AC\uC5D0 \uADF8\uB824\uC84C\uB2E4 (\uC720\uD29C\uBE0C \uBD84\uB958 \uCE69 \uC904).
  // \uACE0\uC815\uC744 \uBC14\uAFB8\uB294 \uC18D\uC131\uC740 \uC0AC\uC774\uD2B8\uB9C8\uB2E4 \uB2EC\uB77C(class, style \uC678 \uC0AC\uC6A9\uC790 \uC815\uC758 \uC18D\uC131) \uBAA8\uB4E0 \uC18D\uC131 \uBCC0\uD654\uB97C \uBCF8\uB2E4
  new MutationObserver(() => { if (window.__lgInset) fixTop(false, true); if (document.readyState === "loading") soon(); else later(); }).observe(root, { childList: true, subtree: true, attributes: true });
  // \uD398\uC774\uC9C0 \uC2A4\uD06C\uB864\uBC14\uAC00 \uD0ED \uC904 \uB4A4\uAE4C\uC9C0 \uC62C\uB77C\uAC00\uC9C0 \uC54A\uAC8C \uC704 \uB05D\uC744 \uC5EC\uBC31\uB9CC\uD07C \uB0B4\uB9B0\uB2E4 (\uC0AC\uC6A9\uC790 \uC9C0\uC801). \uC2A4\uD06C\uB864\uBC14 \uC704\uCE58\uB294 \uAE30\uBCF8 \uC2A4\uD06C\uB864\uBC14\uC5D0\uC120 \uBABB \uBC14\uAFD4,
  // \uC0AC\uC774\uD2B8\uAC00 \uB530\uB85C \uAFB8\uBBF8\uC9C0 \uC54A\uC558\uC73C\uBA74 \uC587\uC740 \uBC18\uD22C\uBA85 \uC2A4\uD06C\uB864\uBC14\uB85C \uBC14\uAFBC\uB2E4(:where \uB77C \uC0AC\uC774\uD2B8 \uAFB8\uBC08\uC774 \uC774\uAE34\uB2E4)
  const sheet = () => {
    let st = document.getElementById("lg-gs-style");
    if (!st) { st = document.createElement("style"); st.id = "lg-gs-style"; (document.head || root).appendChild(st); }
    const X = window.__lgInset || 0;
    st.textContent = X ? ":where(html)::-webkit-scrollbar{width:12px;height:12px;background:transparent}" +
      ":where(html)::-webkit-scrollbar-thumb{background-color:rgba(128,128,128,.45);border:3px solid transparent;background-clip:padding-box;border-radius:8px}" +
      ":where(html)::-webkit-scrollbar-thumb:hover{background-color:rgba(128,128,128,.7)}" +
      ":where(html)::-webkit-scrollbar-track,:where(html)::-webkit-scrollbar-corner{background:transparent}" +
      "html::-webkit-scrollbar-track{margin-top:" + X + "px !important}" : "";
  };
  window.__lgGS = (reset) => {
    const X = window.__lgInset || 0;
    if (X) {
      root.style.setProperty("padding-top", X + "px", "important");
      root.style.setProperty("scroll-padding-top", X + "px", "important");
    } else {
      root.style.removeProperty("padding-top");
      root.style.removeProperty("scroll-padding-top");
    }
    sheet();
    // \uC5EC\uBC31\uC774 \uB0A8\uC544 \uC788\uC73C\uBA74 \uCC98\uC74C \uAE30\uC5B5\uD55C \uC6D0\uB798 top \uC5D0 \uC0C8 \uC5EC\uBC31\uB9CC \uB354\uD55C\uB2E4. \uC9C0\uC6B0\uACE0 \uB2E4\uC2DC \uC77D\uC73C\uBA74 \uC0AC\uC774\uD2B8\uAC00 top \uC5D0 \uC804\uD658\uC744 \uAC78\uC5B4 \uB454 \uACBD\uC6B0
    // \uC544\uC9C1 \uB0B4\uB824\uAC00 \uC788\uB294 \uAC12\uC744 \uC6D0\uB798 \uAC12\uC73C\uB85C \uC77D\uC5B4, \uD0ED \uC904\uC744 \uC811\uACE0 \uD3BC \uB54C\uB9C8\uB2E4 \uACE0\uC815 \uB9C9\uB300\uAC00 \uC810\uC810 \uB0B4\uB824\uAC14\uB2E4 (\uC0AC\uC6A9\uC790 \uC9C0\uC801)
    if (!X || reset) fixTop(true);
    if (!reset) tick();
  };
  window.__lgGS();
  window.__lgAnim = 0;
})();`;
var WEB_MOUSE_SCRIPT = `(() => {
  if (window.__lgMouse) return;
  window.__lgMouse = true;
  addEventListener("mouseup", (e) => {
    if (e.button === 3) { e.preventDefault(); window.__lgNavReq = "back"; }
    else if (e.button === 4) { e.preventDefault(); window.__lgNavReq = "forward"; }
  }, true);
})();`;
var WEB_SCROLL_SCRIPT = "(() => { const n = window.__lgNavReq || ''; window.__lgNavReq = ''; return [(document.scrollingElement || document.documentElement).scrollTop, n]; })()";
var WEB_MINI_POLL_MS = 120;
var WEB_COLOR_SCRIPT = `(() => {
  const root = document.documentElement;
  // \uBC18\uD22C\uBA85 \uBC30\uACBD\uC740 \uAC74\uB108\uB6F4\uB2E4: \uADF8 \uC0C9\uC744 \uC4F0\uBA74 \uD0ED \uC904 \uBC84\uD2BC\xB7\uAE00\uC790 \uC0C9\uAE4C\uC9C0 \uBC18\uD22C\uBA85\uD574\uC838 \uB9E8 \uC704\uB85C \uC62C\uB838\uC744 \uB54C \uC0AC\uB77C\uC84C\uB2E4 (\uC0AC\uC6A9\uC790 \uC9C0\uC801)
  const alpha = (c) => {
    const m = /\\/\\s*([\\d.]+)(%?)\\s*\\)$/.exec(c) || /^rgba\\([^)]*,\\s*([\\d.]+)(%?)\\s*\\)$/.exec(c);
    return m ? parseFloat(m[1]) / (m[2] ? 100 : 1) : 1;
  };
  const clear = (bg) => !bg || bg === "transparent" || alpha(bg) < 0.95;
  // \uD398\uC774\uC9C0 \uBC30\uACBD\uC0C9: html, \uC5C6\uC73C\uBA74 body \uBC30\uACBD (\uC0AC\uC6A9\uC790 \uC694\uCCAD: \uB300\uD45C \uC0C9(theme-color)\uBCF4\uB2E4 \uC790\uC5F0\uC2A4\uB7FD\uB2E4).
  // \uB458 \uB2E4 \uD22C\uBA85\uC774\uBA74 \uBE0C\uB77C\uC6B0\uC800 \uAE30\uBCF8 \uBC14\uD0D5(\uB77C\uC774\uD2B8 \uD770\uC0C9, \uB2E4\uD06C \uC0C9 \uCCB4\uACC4\uBA74 Chromium \uAE30\uBCF8 #121212)
  for (const el of [root, document.body]) {
    const bg = el && getComputedStyle(el).backgroundColor;
    if (!clear(bg)) return bg;
  }
  const dark = /dark/.test(getComputedStyle(root).colorScheme) && matchMedia("(prefers-color-scheme: dark)").matches;
  return dark ? "#121212" : "#ffffff";
})()`;
var WEB_TINT_POLL_MS = 1e3;
var webHost = (view) => {
  const url = view && view.url;
  try {
    const u = new URL(url);
    if (/^https?:$/.test(u.protocol) && u.hostname) return u.hostname.replace(/^www\./, "");
  } catch {
  }
  return view && typeof view.getDisplayText === "function" && view.getDisplayText() || "";
};
var WEB_DARK_DIM = 0.5;
var WEB_DARK_DIM_FROM = 0.6;

// src/tabs.ts
var ACT_SRC = /* @__PURE__ */ new WeakMap();
var ACT_KEY = /* @__PURE__ */ new WeakMap();
var ACT_LIST = /* @__PURE__ */ new WeakMap();
var BM_SRC = /* @__PURE__ */ new WeakMap();
var tabsMethods = {
  // 탭 그룹 요소에서 지금 선택된 리프를 찾는다
  activeLeafOf(tabsEl) {
    let found = null;
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (found) return;
      if (leaf.parent && leaf.parent.containerEl === tabsEl && leaf.tabHeaderEl && leaf.tabHeaderEl.hasClass("is-active")) {
        found = leaf;
      }
    });
    return found;
  },
  makeButton(cls, icon, tooltip, onClick) {
    const el = createDiv({ cls: ["clickable-icon", INJECTED, cls] });
    (0, import_obsidian14.setIcon)(el, icon);
    if (tooltip) (0, import_obsidian14.setTooltip)(el, tooltip);
    el.addEventListener("mousedown", (e) => {
      e.stopPropagation();
      el.lgWasOpen = el.classList.contains("has-active-menu");
      this.tellMenus(el, "mousedown");
    });
    el.addEventListener("pointerdown", (e) => e.stopPropagation());
    el.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick(e, el);
    });
    return el;
  },
  setupRootTabs(tabsEl) {
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    if (!header) return;
    if (!header.querySelector(":scope > .lg-slab")) {
      header.prepend(createDiv({ cls: ["lg-slab", INJECTED] }));
    }
    let nav = header.querySelector(":scope > .lg-tab-nav");
    if (!nav) {
      nav = createDiv({ cls: ["lg-tab-nav", INJECTED] });
      nav.appendChild(
        this.makeButton("lg-tab-back", "arrow-left", tr("\uB4A4\uB85C", "Back"), () => this.goHistory(tabsEl, "back"))
      );
      nav.createSpan({ cls: ["lg-nav-sep", INJECTED] });
      nav.appendChild(
        this.makeButton("lg-tab-forward", "arrow-right", tr("\uC55E\uC73C\uB85C", "Forward"), () => this.goHistory(tabsEl, "forward"))
      );
      header.prepend(nav);
    }
    this.setupRibbonButtons(tabsEl, header, nav);
    let mode = header.querySelector(".lg-tab-mode");
    if (!mode) {
      mode = this.makeButton("lg-tab-mode", "book-open", tr("\uC77D\uAE30/\uD3B8\uC9D1 \uC804\uD658", "Toggle reading/editing"), (e) => {
        const leaf = this.activeLeafOf(tabsEl);
        const v = leaf && leaf.view;
        if (isWebView(v) && typeof v.toggleReaderMode === "function") v.toggleReaderMode();
        else if (v instanceof import_obsidian14.MarkdownView && typeof v.onSwitchView === "function") v.onSwitchView(e);
        window.setTimeout(() => this.requestRefresh(), 50);
      });
      const tabList = header.querySelector(":scope > .workspace-tab-header-tab-list");
      header.insertBefore(mode, tabList || null);
    }
    if (!import_obsidian14.Platform.isPhone) {
      const newTab = header.querySelector(".workspace-tab-header-new-tab");
      const list = header.querySelector(".workspace-tab-header-tab-list");
      let tools = header.querySelector(":scope > .lg-tab-tools");
      if (!tools) {
        tools = createDiv({ cls: ["lg-tab-tools", INJECTED] });
        if (header.lgBalanceObs) header.lgBalanceObs.observe(tools);
      }
      if (tools.parentElement !== header) header.insertBefore(tools, newTab && newTab.parentElement === header ? newTab : mode);
      const acts = this.actionProxies(tools, this.activeLeafOf(tabsEl));
      const want = [...acts, mode, newTab, list].filter(Boolean);
      const kids = els(tools.children);
      if (kids.length !== want.length || kids.some((c, i) => c !== want[i])) want.forEach((el) => tools.appendChild(el));
    }
    let path = header.querySelector(":scope > .lg-path");
    if (!path) {
      path = createDiv({ cls: ["lg-path", INJECTED] });
      const pill2 = path.createDiv("lg-path-pill");
      pill2.addEventListener(
        "click",
        (e) => {
          if (!tabsEl.classList.contains("lg-mini")) return;
          e.stopPropagation();
          e.preventDefault();
          this.setMini(tabsEl, false);
        },
        true
      );
      pill2.createDiv("lg-path-text");
      for (const type of ["keydown", "keyup", "keypress"]) {
        pill2.addEventListener(type, (e) => {
          if (isEl(e.target) && (e.target.isContentEditable || e.target.tagName === "INPUT") && !e.ctrlKey && !e.metaKey && !e.altKey && !WEB_KEYS_PASS.has(e.key)) e.stopPropagation();
        });
      }
      pill2.appendChild(
        this.makeButton(
          "lg-path-menu",
          "menu",
          tr("\uB354 \uBCF4\uAE30", "More options"),
          (e, el) => this.toggleMenu(el, () => {
            const leaf = this.activeLeafOf(tabsEl);
            if (leaf) this.openViewMenu(leaf, el);
          })
        )
      );
    }
    if (!this.miniWired) this.miniWired = /* @__PURE__ */ new WeakSet();
    if (!this.miniWired.has(header)) {
      this.miniWired.add(header);
      this.registerDomEvent(header, "pointerover", () => {
        if (!tabsEl.classList.contains("lg-mini")) return;
        tabsEl.lgMiniReset = true;
        this.setMini(tabsEl, false);
      });
    }
    const tabInner = header.querySelector(":scope > .workspace-tab-header-container-inner");
    if (tabInner && path.nextSibling !== tabInner) header.insertBefore(path, tabInner);
    else if (!path.parentElement) header.appendChild(path);
    this.watchTabWidths(header.querySelector(":scope > .workspace-tab-header-container-inner"));
    const leaves = [];
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (leaf.parent && leaf.parent.containerEl === tabsEl) leaves.push(leaf);
    });
    for (const leaf of leaves) {
      this.setupTabMenu(leaf);
      this.tabBookmark(leaf);
      this.tabFolderColor(leaf);
      const v = leaf.view;
      if (v && v.moreOptionsButtonEl) v.moreOptionsButtonEl.addClass(HIDDEN);
      if (v && v.modeButtonEl) v.modeButtonEl.addClass(HIDDEN);
    }
    this.keepDragBand(header);
    this.syncTabBar(tabsEl, nav, mode);
  },
  // 보기 헤더의 버튼 가운데 Obsidian 이 원래 두는 것(더 보기·읽기 모드·북마크, 탭 줄로 옮겨 쓴다)을 뺀 나머지마다 대리 버튼을 만든다.
  // 대리는 원래 버튼을 복제하고, 누르면 원래 버튼을 누른다. 이름·기호가 바뀌면(Excalidraw 미리보기 전환 등) 새로 복제한다.
  // 보기 헤더를 그대로 보이는 Kanban 과, 주소 줄을 따로 옮기는 웹 뷰어는 뺀다
  actionProxies(tools, leaf) {
    const v = leaf ? leaf.view : null;
    let src = [];
    const web = !!v && isWebView(v);
    if (v && !web && v.getViewType() !== "kanban") {
      const more2 = v.moreOptionsButtonEl;
      const modeBtn = v.modeButtonEl;
      src = els(v.containerEl.querySelectorAll(":scope > .view-header .view-actions > .view-action")).filter(
        (b) => b !== more2 && b !== modeBtn && !b.classList.contains("mod-bookmark") && !b.classList.contains(HIDDEN)
      );
    }
    const own = (b) => !strs(b.classList).some((c) => c !== "clickable-icon" && c !== "view-action" && !/^(mod|is|has)-/.test(c));
    const ordered = src.filter(own).concat(src.filter((b) => !own(b)));
    const room = this.actionRoom(tools);
    const fits = ordered.length <= room;
    const shown = fits ? ordered : ordered.slice(0, Math.max(0, room - 1));
    const rest = fits ? [] : ordered.slice(shown.length);
    let more = tools.querySelector(":scope > .lg-act-more");
    if (rest.length) {
      if (!more) {
        more = this.makeButton("lg-act-btn", "puzzle", tr("\uD50C\uB7EC\uADF8\uC778 \uBC84\uD2BC", "Plugin buttons"), (e, el) => this.toggleMenu(el, () => this.openActionMenu(el)));
        more.classList.add("lg-act-more", INJECTED);
      }
      ACT_LIST.set(more, rest);
    } else if (more) {
      more.remove();
      more = null;
    }
    const keyOf = (b) => `${b.getAttribute("aria-label") || ""}|${b.querySelector("svg")?.getAttribute("class") || ""}`;
    const old = els(tools.querySelectorAll(":scope > .lg-act-btn:not(.lg-act-more)"));
    const out = shown.map((b) => {
      const key = keyOf(b);
      const had = old.find((p2) => ACT_SRC.get(p2) === b && ACT_KEY.get(p2) === key);
      if (had) return had;
      const p = b.cloneNode(true);
      p.className = `clickable-icon lg-act-btn ${INJECTED}`;
      p.addEventListener("click", () => {
        b.click();
        window.setTimeout(() => this.requestRefresh(), 60);
      });
      ACT_SRC.set(p, b);
      ACT_KEY.set(p, key);
      return p;
    });
    old.forEach((p) => {
      if (!out.includes(p)) p.remove();
    });
    return more ? out.concat(more) : out;
  },
  // 탭 줄 오른쪽 묶음에 더 둘 수 있는 버튼 수 (0~ACT_MAX). 가운데 알약(경로 알약이나 탭 줄, 최소 --lg-tab-w)이 가운데에 남도록
  // 오른쪽 무리는 (탭 줄 폭 − 가운데 최소 폭) ÷ 2 까지 쓴다. 탭 줄 폭이 바뀌면 balanceTabs 가 다시 맞추게 한다
  actionRoom(tools) {
    const header = tools.parentElement;
    if (!header) return ACT_MAX;
    if (!laidOut(header)) return header.lgActRoom ?? ACT_MAX;
    const hs = getComputedStyle(header);
    const ts = getComputedStyle(tools);
    const w = header.clientWidth - parseFloat(hs.paddingLeft) - parseFloat(hs.paddingRight);
    const center = parseFloat(hs.getPropertyValue("--lg-tab-w")) || 320;
    const gap = parseFloat(hs.columnGap) || 0;
    const inGap = parseFloat(ts.columnGap) || 0;
    const btn = parseFloat(hs.getPropertyValue("--lg-inner")) || 28;
    const per = btn + inGap;
    const acts = tools.querySelectorAll(":scope > .lg-act-btn").length;
    const base = tools.offsetWidth - acts * per;
    const free = (w - center) / 2 - gap - base;
    return header.lgActRoom = Math.max(0, Math.min(ACT_MAX, Math.floor(free / per)));
  },
  // 퍼즐 버튼 메뉴: 묶인 버튼마다 항목 하나. 이름은 원래 버튼 이름의 첫 줄, 기호는 원래 버튼 기호. 누르면 원래 버튼을 누른다
  openActionMenu(anchor) {
    const doc = anchor.ownerDocument;
    const menu = new import_obsidian14.Menu();
    for (const b of ACT_LIST.get(anchor) || []) {
      const icon = strs(b.querySelector("svg")?.classList || []).find((c) => c !== "svg-icon") || null;
      menu.addItem(
        (item) => item.setTitle((b.getAttribute("aria-label") || "").split("\n")[0]).setIcon(icon).onClick(() => {
          b.click();
          window.setTimeout(() => this.requestRefresh(), 60);
        })
      );
    }
    const r = anchor.getBoundingClientRect();
    menu.setParentElement(anchor);
    menu.showAtPosition({ x: r.right, y: layoutBottom(anchor) + MENU_DROP, left: true }, doc);
  },
  // 북마크한 문서: Obsidian 은 보기 헤더에 색칠된 북마크 기호(.view-action.mod-bookmarked)를 띄우는데 테마가 보기 헤더를 숨긴다.
  // 경로 표시면 경로 알약 오른쪽 끝(웹 페이지는 새로고침 왼쪽)에 같은 기호를 두고(누르면 원래 기호를 누른다),
  // 한 줄 보기면 탭의 X 자리에 둔다(탭에 마우스를 올리면 X, 테마). 북마크가 바뀌면 원래 기호의 클래스가 바뀌므로 지켜본다 (사용자 요청)
  bookmarkOf(view) {
    const b = view ? view.containerEl.querySelector(":scope > .view-header .view-actions > .view-action.mod-bookmark") : null;
    if (b) {
      if (!this.bmWatched) this.bmWatched = /* @__PURE__ */ new WeakSet();
      if (!this.bmWatched.has(b)) {
        this.bmWatched.add(b);
        const win = b.ownerDocument.defaultView || window;
        const obs = new win.MutationObserver(() => this.requestRefresh());
        obs.observe(b, { attributes: true, attributeFilter: ["class"] });
        this.observers.push(obs);
      }
    }
    return b && b.classList.contains("mod-bookmarked") ? b : null;
  },
  tabBookmark(leaf) {
    const head = leaf.tabHeaderEl;
    const close = head && head.querySelector(".workspace-tab-header-inner-close-button");
    if (!close) return;
    const on = !!this.bookmarkOf(leaf.view);
    head.classList.toggle("lg-bm", on);
    let mark = close.querySelector(":scope > .lg-tab-bm");
    if (on && !mark) {
      mark = close.createSpan({ cls: ["lg-tab-bm", INJECTED] });
      (0, import_obsidian14.setIcon)(mark, "bookmark");
    } else if (!on && mark) mark.remove();
  },
  pathBookmark(tabsEl, view) {
    const pill2 = tabsEl.querySelector(":scope > .workspace-tab-header-container > .lg-path > .lg-path-pill");
    if (!pill2) return;
    const src = this.bookmarkOf(view);
    let btn = pill2.querySelector(":scope > .lg-path-bm");
    pill2.classList.toggle("lg-path-bm-on", !!src);
    if (!src) {
      if (btn) btn.remove();
      return;
    }
    if (!btn) btn = this.makeButton("lg-path-bm", "bookmark", "", () => BM_SRC.get(btn)?.click());
    BM_SRC.set(btn, src);
    (0, import_obsidian14.setTooltip)(btn, src.getAttribute("aria-label") || tr("\uBD81\uB9C8\uD06C", "Bookmark"));
    const reload = pill2.querySelector(":scope > .view-header-reload-button");
    if (reload) {
      if (btn.nextElementSibling !== reload) pill2.insertBefore(btn, reload);
    } else if (btn.parentElement !== pill2 || btn.nextElementSibling) pill2.appendChild(btn);
  },
  // 창 끌기 띠 (CSS: .lg-drag-band, 탭 줄 첫 줄만 창을 잡는다). 끌기 영역은 문서 순서대로 겹쳐 뒤에 오는 버튼의 끌기 제외가
  // 띠를 파내므로, 띠는 늘 탭 줄의 첫 자식이어야 한다. Obsidian 은 패널을 닫을 때 패널 열기 버튼을 탭 줄 맨 앞에 넣는데,
  // 그러면 버튼이 띠보다 앞이 되어 띠에 덮여 눌리지 않았다 (사용자 제보). 탭 줄의 자식이 바뀔 때마다 띠를 맨 앞으로 되돌린다
  keepDragBand(header) {
    let band = header.querySelector(":scope > .lg-drag-band");
    if (!band) band = createDiv({ cls: ["lg-drag-band", INJECTED] });
    if (header.firstElementChild !== band) header.prepend(band);
    if (header.lgBandObs) return;
    const win = header.ownerDocument.defaultView || window;
    const obs = new win.MutationObserver(() => {
      const b = header.querySelector(":scope > .lg-drag-band");
      if (b && header.firstElementChild !== b) header.prepend(b);
    });
    obs.observe(header, { childList: true });
    header.lgBandObs = obs;
    this.observers.push(obs);
  },
  // 왼쪽 리본을 숨기고(styles.css), 그 버튼들은 편집창 탭 줄 맨 왼쪽의 리본 메뉴 버튼 하나로 모은다 (사용자 요청).
  // 리본에 있던 왼쪽 패널 열기 토글은 리본이 숨으면 Obsidian 이 스스로 이 탭 줄 맨 왼쪽으로 옮긴다(패널이 닫혀 있을 때).
  // 데스크톱·태블릿(태블릿은 서랍 안 리본의 실행 버튼 묶음을 숨긴다, styles.css), 편집창의 맨 위 왼쪽 탭 묶음 하나에만 단다
  setupRibbonButtons(tabsEl, header, nav) {
    if (import_obsidian14.Platform.isPhone) return;
    const root = this.app.workspace.rootSplit;
    const first = !!root && root.containerEl.querySelector(".workspace-tabs") === tabsEl;
    let rib = header.querySelector(":scope > .lg-rib-menu:not(.lg-junk)");
    if (!first) {
      if (rib) rib.remove();
    } else if (!rib) {
      rib = this.makeButton("lg-rib-menu", "layout-grid", tr("\uB9AC\uBCF8 \uBA54\uB274", "Ribbon menu"), (e, el) => this.toggleMenu(el, () => this.openRibbonMenu(el)));
      header.insertBefore(rib, nav);
      if (header.lgBalanceObs) header.lgBalanceObs.observe(rib);
    }
    let junk = header.querySelector(":scope > .lg-junk");
    if (!first || this.ribbonButtons(header.ownerDocument, true).length === 0) {
      if (junk) junk.remove();
      return;
    }
    if (!junk) {
      junk = this.makeButton("lg-rib-menu", "ellipsis", tr("\uAE30\uD0C0 \uBC84\uD2BC", "Other buttons"), (e, el) => this.toggleMenu(el, () => this.openRibbonMenu(el, true)));
      junk.classList.add("lg-junk");
      if (header.lgBalanceObs) header.lgBalanceObs.observe(junk);
    }
    if (rib && rib.nextElementSibling !== junk) rib.after(junk);
  },
  // 리본의 보이는 버튼들 (설정 외관 > 리본 메뉴에서 숨긴 것은 뺀다). 순서는 리본에 놓인 순서
  ribbonButtons(doc, right) {
    const win = doc.defaultView || window;
    const rb = right ? null : this.app.workspace.leftRibbon;
    const hidden = new Set((rb && rb.items || []).filter((i) => i.hidden).map((i) => i.buttonEl));
    const sel = right ? ".workspace-ribbon:is(.mod-right, .mod-secondary) .side-dock-actions .side-dock-ribbon-action" : ":is(.workspace-ribbon:is(.mod-left, .mod-primary), .workspace-drawer-ribbon) .side-dock-actions .side-dock-ribbon-action";
    return els(doc.querySelectorAll(sel)).filter((b) => !hidden.has(b) && !b.hidden && win.getComputedStyle(b).display !== "none");
  },
  // 숨긴 왼쪽 리본의 버튼들을 메뉴로 보인다. 항목을 누르면 원래 리본 버튼을 대신 눌러 Obsidian·플러그인 동작을 그대로 쓴다
  // right: 오른쪽 리본 버튼(기타 버튼 메뉴)
  openRibbonMenu(anchor, right = false) {
    const doc = anchor.ownerDocument;
    const win = doc.defaultView || window;
    const buttons = this.ribbonButtons(doc, right);
    const extra = right ? [] : els(doc.querySelectorAll(".workspace-drawer-ribbon .side-dock-settings [aria-label]"));
    const menu = new import_obsidian14.Menu();
    if (buttons.length === 0 && extra.length === 0) menu.addItem((item) => item.setTitle(tr("\uB9AC\uBCF8\uC5D0 \uBC84\uD2BC\uC774 \uC5C6\uC2B5\uB2C8\uB2E4", "No ribbon buttons")).setDisabled(true));
    let sep = buttons.length > 0;
    for (const b of buttons.concat(extra)) {
      if (sep && b === extra[0]) menu.addSeparator();
      const svg = b.querySelector("svg");
      const icon = svg ? strs(svg.classList).find((c) => c.startsWith("lucide-")) : null;
      menu.addItem(
        (item) => item.setTitle(b.getAttribute("aria-label") || "").setIcon(icon || null).onClick(() => {
          const r2 = anchor.getBoundingClientRect();
          win.setTimeout(() => {
            b.dispatchEvent(new win.MouseEvent("click", { bubbles: true, cancelable: true, view: win, clientX: r2.left, clientY: r2.bottom }));
          }, 0);
        })
      );
    }
    const r = anchor.getBoundingClientRect();
    menu.setParentElement(anchor);
    menu.showAtPosition({ x: r.left, y: layoutBottom(anchor) + MENU_DROP }, doc);
  },
  // inner(탭 줄)를 가진 탭 묶음 객체
  tabsOf(inner) {
    let found = null;
    this.app.workspace.iterateAllLeaves((l) => {
      if (l.parent && l.parent.tabsInnerEl === inner) {
        found = l.parent;
        return true;
      }
    });
    return found;
  },
  // 탭 추가·닫기 폭 애니메이션은 Obsidian 자체 전환(새 탭은 0에서 커지고, 닫힌 탭은 복제본이 줄어든다)을 쓴다.
  // 여기서는 줄어드는 복제본에 표시만 달아, 테마가 그 구분선 등을 정리할 수 있게 한다
  watchTabWidths(inner) {
    if (!inner || this.tabsWatched.has(inner)) return;
    this.tabsWatched.add(inner);
    const obs = new MutationObserver(() => {
      const tabs = this.tabsOf(inner);
      if (!tabs) return;
      const live = new Set(tabs.tabHeaderEls || tabs.children.map((l) => l.tabHeaderEl));
      for (const el of inner.children) {
        if (el.classList.contains("workspace-tab-header")) el.classList.toggle("lg-tab-leaving", !live.has(el));
      }
    });
    obs.observe(inner, { childList: true });
    this.observers.push(obs);
  },
  setupTabMenu(leaf) {
    const inner = leaf.tabHeaderEl && leaf.tabHeaderEl.querySelector(".workspace-tab-header-inner");
    if (!inner || inner.querySelector(":scope > .lg-tab-menu")) return;
    const btn = this.makeButton("lg-tab-menu", "menu", tr("\uB354 \uBCF4\uAE30", "More options"), (e, el) => this.toggleMenu(el, () => this.openViewMenu(leaf, el)));
    inner.appendChild(btn);
  },
  // 뷰의 더 보기 메뉴를 연다 (탭 안의 ≡, 경로 알약의 ≡)
  openViewMenu(leaf, el) {
    const view = leaf.view;
    if (!view) return;
    if (typeof view.onMoreOptions === "function") {
      view.onMoreOptions({ preventDefault() {
      }, target: el });
    } else if (view.moreOptionsButtonEl) {
      view.moreOptionsButtonEl.click();
    }
  },
  goHistory(tabsEl, dir) {
    const leaf = this.activeLeafOf(tabsEl);
    if (!leaf) return;
    const view = leaf.view;
    const original = dir === "back" ? view.backButtonEl : view.forwardButtonEl;
    if (original) original.click();
    else if (leaf.history) dir === "back" ? leaf.history.back() : leaf.history.forward();
    window.setTimeout(() => this.requestRefresh(), 50);
  },
  // 탭 줄(트랙)이 편집창 가운데 오도록, 왼쪽(뒤로·앞으로)과 오른쪽(읽기·+·목록·창 제어 자리) 폭 차이만큼
  // 좁은 쪽에 빈칸을 둔다. 빈칸은 탭이 많아 자리가 모자라면 먼저 줄어든다 (CSS: .lg-tab-balance)
  // 편집창 탭이 많아 줄어들 때 선택 탭은 최소 폭(테마, 기본 탭 폭의 0.6배)을 갖고, 나머지 탭은 남은 자리를 똑같이 나눈 몫을
  // 최소 폭으로 갖는다 (사용자 요청). 선택이 바뀌면 전 탭은 선택 폭 → 몫, 새 탭은 몫 → 선택 폭으로 같은 구간을 같은 전환으로 오가
  // 나머지 탭이 넓어졌다 줄어들지 않는다. 몫 없이 최소 폭 0 에서 오가면 두 탭이 실제로 변하기 시작하는 시점이 달라 나머지가 출렁였다 (사용자 지적).
  // 몫은 테마가 탭 줄 폭의 백분율로 계산하고, 여기서는 탭 수(--lg-tab-n)와 탭 사이 간격 합(--lg-tab-gaps)만 넣는다(탭을 열고 닫을 때만 바뀐다).
  // 예전엔 몫을 픽셀로 재서 넣어, 좌우 패널을 여닫는 동안 편집창 폭이 바뀔 때마다 상속되는 변수가 매 프레임 바뀌고 탭 줄 전체 스타일을 다시 계산해
  // 프레임이 끊겼다 (사용자 지적, 측정: 이것만 끄면 여닫기 8번에 끊긴 프레임 10 → 0)
  tabShare(tabsEl, inner) {
    const n = tabsEl.classList.contains("mod-stacked") || !tabsEl.closest(".mod-root") ? 0 : inner.querySelectorAll(":scope > .workspace-tab-header:not(.lg-tab-leaving)").length;
    if (n < 2) {
      if (inner.style.getPropertyValue("--lg-tab-n")) {
        inner.style.removeProperty("--lg-tab-n");
        inner.style.removeProperty("--lg-tab-gaps");
      }
      return;
    }
    if (inner.style.getPropertyValue("--lg-tab-n") === String(n)) return;
    const gap = parseFloat(getComputedStyle(inner).columnGap) || 0;
    inner.setCssProps({ "--lg-tab-n": String(n), "--lg-tab-gaps": `${(gap * (n - 1)).toFixed(1)}px` });
  },
  balanceTabs(tabsEl) {
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    const inner = header && header.querySelector(":scope > .workspace-tab-header-container-inner");
    if (!inner) return;
    let sp = header.querySelector(":scope > .lg-tab-balance");
    if (!sp) {
      sp = createDiv({ cls: ["lg-tab-balance", INJECTED] });
      header.insertBefore(sp, inner);
    }
    if (!header.lgBalanceObs) {
      const win = header.ownerDocument.defaultView || window;
      header.lgBalanceObs = new win.ResizeObserver(() => this.balanceTabs(tabsEl));
      header.lgBalanceObs.observe(header);
      els(header.children).forEach((c) => c !== inner && c !== sp && header.lgBalanceObs.observe(c));
      this.register(() => {
        if (header.lgBalanceObs) header.lgBalanceObs.disconnect();
        delete header.lgBalanceObs;
      });
    }
    const now = (header.ownerDocument.defaultView || window).performance.now();
    if (header.lgBalanceAt != null && now - header.lgBalanceAt < 4) return;
    header.lgBalanceAt = now;
    this.tabShare(tabsEl, inner);
    if (Math.abs(header.clientWidth - (header.lgFitW || 0)) > 8) {
      const win = header.ownerDocument.defaultView || window;
      win.clearTimeout(header.lgFitTimer);
      header.lgFitTimer = win.setTimeout(() => {
        if (this.unloaded || !header.isConnected) return;
        header.lgFitW = header.clientWidth;
        this.requestRefresh();
      }, FIT_SETTLE_MS);
    }
    const hr = header.getBoundingClientRect();
    const cs = getComputedStyle(header);
    const path = header.querySelector(":scope > .lg-path");
    const stacked = tabsEl.classList.contains("mod-stacked");
    const anchor = !import_obsidian14.Platform.isPhone && path && (stacked || this.settings.showPath) ? path : inner;
    const styles = /* @__PURE__ */ new Map();
    const styleOf = (c) => {
      let v = styles.get(c);
      if (!v) styles.set(c, v = getComputedStyle(c));
      return v;
    };
    const kids = els(header.children).filter((c) => c !== sp && (anchor === inner || c !== inner) && !c.classList.contains("lg-slab") && !c.classList.contains("lg-seg-indicator") && c.getClientRects().length && styleOf(c).position !== "absolute").map((c, k) => ({ c, k, o: parseFloat(styleOf(c).order) || 0 })).sort((a, b) => a.o - b.o || a.k - b.k).map((x) => x.c);
    const i = kids.indexOf(anchor);
    const box = (c) => {
      if (c.offsetParent === header) return { left: c.offsetLeft, right: c.offsetLeft + c.offsetWidth, width: c.offsetWidth };
      const b = c.getBoundingClientRect();
      return { left: b.left - hr.left, right: b.right - hr.left, width: b.width };
    };
    const lefts = kids.slice(0, i).filter((c) => box(c).width > 0.5);
    const rights = kids.slice(i + 1).filter((c) => box(c).width > 0.5);
    const L = lefts.length ? Math.max(...lefts.map((c) => box(c).right + (parseFloat(styleOf(c).marginRight) || 0))) : parseFloat(cs.paddingLeft);
    const R = hr.width - (rights.length ? Math.min(...rights.map((c) => box(c).left)) : hr.width - parseFloat(cs.paddingRight));
    const diff = R - L;
    const w = Math.abs(diff);
    if (w < 1) {
      sp.hide();
      return;
    }
    const want = diff > 0 ? anchor : anchor.nextSibling;
    if (diff > 0 ? sp.nextSibling !== anchor : sp.previousSibling !== anchor) header.insertBefore(sp, want);
    sp.show();
    sp.style.flexBasis = `${w}px`;
  },
  // 탭 줄 축소: 편집창 본문(편집·읽기 보기의 스크롤 칸)의 스크롤 방향을 본다
  onMiniScroll(t) {
    if (!isEl(t) || !this.settings.miniBar) return;
    if (!t.matches(".cm-scroller, .markdown-preview-view")) return;
    const tabs = t.closest(".mod-root .workspace-tabs");
    if (!tabs || tabs.classList.contains("mod-stacked")) return;
    this.miniFeed(tabs, t, t.scrollTop);
  },
  // 스크롤 위치 y 를 받아 접거나 편다. h 는 스크롤 상태를 들고 있는 것(편집창 스크롤 칸, 웹 뷰어는 보기)
  miniFeed(tabs, h, y) {
    const prev = h.lgMiniY == null ? y : h.lgMiniY;
    h.lgMiniY = y;
    if (tabs.lgMiniHold && performance.now() < tabs.lgMiniHold) {
      h.lgMiniDir = 0;
      return;
    }
    if (y < MINI_TOP) return this.setMini(tabs, false);
    const dir = Math.sign(y - prev);
    if (!dir) return;
    if (tabs.lgMiniReset) {
      tabs.lgMiniReset = false;
      h.lgMiniDir = 0;
    }
    if (dir !== h.lgMiniDir) {
      h.lgMiniDir = dir;
      h.lgMiniFrom = prev;
    }
    if (Math.abs(y - h.lgMiniFrom) >= MINI_STEP) this.setMini(tabs, dir > 0);
  },
  // 탭 줄을 접거나 편다 (CSS: .workspace-tabs.lg-mini). 최종 모습은 CSS 가 정하고, 바뀌는 값(유리판 높이, 경로 알약 폭·위치·크기,
  // 나머지 버튼·탭의 투명도·크기)은 바꾸기 전후 계산값 사이를 애니메이션한다. 도중에 다시 바뀌면 그 자리에서 이어 간다
  setMini(tabs, on) {
    if (tabs.classList.contains("lg-mini") === on) return;
    const header = tabs.querySelector(":scope > .workspace-tab-header-container");
    const win = tabs.ownerDocument.defaultView || window;
    const items = [];
    if (header) {
      for (const c of els(header.children)) {
        if (c.classList.contains("lg-drag-band")) continue;
        if (c.classList.contains("lg-slab")) items.push([c, ["height"]]);
        else if (c.classList.contains("lg-path")) {
          const p = c.querySelector(".lg-path-pill");
          if (p) items.push([p, ["height", "translate", "scale", "opacity"]]);
        } else if (c.getClientRects().length) items.push([c, ["opacity", "scale", "translate", "visibility"]]);
      }
    }
    const read = () => items.map(([el, ps]) => {
      const cs = win.getComputedStyle(el);
      const o = {};
      for (const p of ps) o[p] = cs.getPropertyValue(p);
      return o;
    });
    const from = read();
    const shown = items.map(([el]) => el.getClientRects().length > 0);
    const path = header && header.querySelector(":scope > .lg-path");
    if (path && on) {
      const pathShown = path.getClientRects().length > 0;
      const cx = pathShown ? path.offsetLeft + path.offsetWidth / 2 : header.clientWidth / 2;
      const cy = parseFloat(win.getComputedStyle(tabs).getPropertyValue("--lg-mini-h")) / 2 || 19;
      for (const [el, ps] of items) {
        if (!ps.includes("visibility")) continue;
        el.style.setProperty("--lg-mini-tx", `${Math.round((cx - el.offsetLeft - el.offsetWidth / 2) * MINI_PULL)}px`);
        el.style.setProperty("--lg-mini-ty", `${Math.round((cy - el.offsetTop - el.offsetHeight / 2) * MINI_PULL)}px`);
      }
    }
    for (const [el] of items) for (const a of el.getAnimations()) if (a.lgMini) a.cancel();
    const noTr = items.map(([el]) => el);
    const pathText = header && header.querySelector(".lg-path-text");
    if (pathText) noTr.push(pathText);
    for (const el of noTr) el.classList.add("lg-no-tr");
    tabs.classList.toggle("lg-mini", on);
    const to = read();
    for (const el of noTr) el.classList.remove("lg-no-tr");
    const webLeaf = this.activeLeafOf(tabs);
    if (webLeaf && isWebView(webLeaf.view) && this.settings.webTint) this.webInject(webLeaf.view, false, MINI_MS);
    items.forEach(([el], i) => {
      if (!el.getClientRects().length) return;
      if (!shown[i]) from[i] = { ...to[i], opacity: "0", scale: "0.7" };
      if (JSON.stringify(from[i]) === JSON.stringify(to[i])) return;
      const a = el.animate([from[i], to[i]], { duration: MINI_MS, easing: MINI_EASE });
      a.lgMini = true;
    });
  },
  // 경로 줄: 지금 탭 문서의 상위 폴더들(누르면 파일 탐색기에서 보여 줌) / 파일 이름
  updatePath(tabsEl, view) {
    const el = tabsEl.querySelector(":scope > .workspace-tab-header-container > .lg-path .lg-path-text");
    if (!el) return;
    const file = view && view.file;
    const web = isWebView(view) && this.pathShown(tabsEl) ? this.webParts(view) : null;
    const key = web ? "web:" : file ? file.path : "";
    if (el.lgView === view && el.dataset.path === key) return;
    el.lgView = view;
    el.dataset.path = key;
    this.returnTitle(el);
    el.empty();
    const pill2 = el.parentElement;
    if (pill2) pill2.classList.toggle("lg-path-web", !!web);
    if (web) {
      el.lgMoved = [];
      const menu = pill2 && pill2.querySelector(":scope > .lg-path-menu");
      for (const [node, holder, before] of [
        [web.addr, el, null],
        [web.reload, pill2, menu]
      ]) {
        if (!node || !node.parentElement || !holder) continue;
        el.lgMoved.push({ node, parent: node.parentElement, next: node.nextSibling, holder });
        holder.insertBefore(node, before);
      }
      this.webUrlLabel(el, view, web.addr);
      return;
    }
    if (!file) return;
    el.lgMoved = [];
    for (const node of [view.titleParentEl, view.titleEl]) {
      if (!node || !node.parentElement) continue;
      el.lgMoved.push({ node, parent: node.parentElement, next: node.nextSibling, holder: el });
      el.appendChild(node);
    }
    if (view.titleEl && view.titleEl.parentElement === el) view.titleEl.classList.add("lg-path-file");
    const box = view.titleContainerEl;
    if (box && view.titleParentEl) {
      if (!this.titleWatched) this.titleWatched = /* @__PURE__ */ new WeakSet();
      if (!this.titleWatched.has(box)) {
        this.titleWatched.add(box);
        const win = box.ownerDocument.defaultView || window;
        const obs = new win.MutationObserver(() => {
          const holder = view.titleEl && view.titleEl.parentElement;
          const p = view.titleParentEl;
          if (!holder || !holder.classList.contains("lg-path-text") || holder.lgView !== view) return;
          if (p && p.parentElement === box) holder.insertBefore(p, view.titleEl);
        });
        obs.observe(box, { childList: true });
        this.observers.push(obs);
        view.register(() => {
          obs.disconnect();
          this.titleWatched.delete(box);
          this.observers = this.observers.filter((x) => x !== obs);
        });
      }
    }
  },
  // 옮겨 온 원래 요소를 제자리(문서 보기의 제목 줄)로 돌려보낸다. 넣을 때와 반대 순서로 돌려 순서가 그대로다
  returnTitle(el) {
    if (el.lgWebUrl) {
      el.lgWebUrl.off();
      el.lgWebUrl.label.remove();
      el.lgWebUrl = null;
    }
    const moved = el.lgMoved || [];
    el.lgMoved = null;
    for (const { node, parent, next, holder } of moved.reverse()) {
      node.classList.remove("lg-path-file");
      if (node.parentElement !== (holder || el)) continue;
      parent.insertBefore(node, next && next.parentElement === parent ? next : null);
    }
  },
  // 경로 알약이 첫 줄에 보이는지 (경로 표시를 켰거나 탭 쌓기 모드, 휴대폰 제외)
  pathShown(tabsEl) {
    return !import_obsidian14.Platform.isPhone && (tabsEl.classList.contains("mod-stacked") || !!this.settings.showPath);
  },
  // 원래 버튼의 상태를 새 버튼에 옮긴다
  syncTabBar(tabsEl, nav, mode) {
    const leaf = this.activeLeafOf(tabsEl);
    const view = leaf && leaf.view;
    const isWeb = isWebView(view) && !import_obsidian14.Platform.isPhone;
    if (isWeb && view.headerEl && view.headerEl.classList.contains("view-header-always-show")) {
      view.headerEl.classList.remove("view-header-always-show");
      view.headerEl.classList.add("lg-web-head");
    }
    if (isWeb) this.webNavWire(view);
    const hist = leaf && leaf.history;
    const back = nav.querySelector(".lg-tab-back");
    const fwd = nav.querySelector(".lg-tab-forward");
    const canBack = !!hist && hist.backHistory.length > 0;
    const canFwd = !!hist && hist.forwardHistory.length > 0;
    back.toggleClass("is-disabled", !canBack);
    fwd.toggleClass("is-disabled", !canFwd);
    const state = () => `${nav.hasClass("lg-nav-empty")}${fwd.hasClass("lg-nav-hide")}${mode.hasClass("lg-mode-off")}`;
    const was = state();
    back.toggleClass("lg-nav-hide", !canBack && !canFwd);
    fwd.toggleClass("lg-nav-hide", !canFwd);
    nav.toggleClass("lg-nav-empty", !canBack && !canFwd);
    this.webTab(tabsEl, leaf, false);
    this.updatePath(tabsEl, view);
    this.webTab(tabsEl, leaf, true);
    this.pathBookmark(tabsEl, view);
    if (isWeb && !import_obsidian14.Platform.isPhone) this.webMouseWire(view);
    const slab = tabsEl.querySelector(":scope > .workspace-tab-header-container > .lg-slab");
    const switched = !!slab && tabsEl.lgSlabView !== view;
    tabsEl.lgSlabView = view;
    if (switched) slab.classList.add("lg-no-tr");
    if (isWeb && this.settings.webTint) {
      this.webWire(view);
      this.webInject(view, false);
      this.webTint(view);
    } else {
      const fc = isWeb ? "" : this.folderTintOf(view);
      const pc = isWeb ? "" : this.folderPillOf(view);
      const doc = tabsEl.ownerDocument;
      if (fc || pc) this.paintTabTint(tabsEl, fc ? this.darkDim(fc, doc) : null, true, pc ? this.darkDim(pc, doc) : "");
      else if (tabsEl.classList.contains("lg-web-tinted") || tabsEl.classList.contains("lg-folder-tinted")) this.paintTabTint(tabsEl, null);
    }
    this.widgetWc();
    tabsEl.querySelectorAll(":scope > .workspace-tab-header-container .workspace-tab-header.lg-tab-fc").forEach((h) => this.tabIconFix(h));
    if (switched) {
      void slab.offsetWidth;
      slab.classList.remove("lg-no-tr");
    }
    const isMd = view instanceof import_obsidian14.MarkdownView;
    mode.classList.remove(HIDDEN);
    mode.classList.toggle("lg-mode-off", !isMd && !isWeb);
    this.balanceTabs(tabsEl);
    if (was !== state()) {
      const win = nav.ownerDocument.defaultView || window;
      const t0 = win.performance.now();
      const step = () => {
        this.balanceTabs(tabsEl);
        if (win.performance.now() - t0 < 280) win.requestAnimationFrame(step);
      };
      win.requestAnimationFrame(step);
    }
    mode.classList.toggle("is-active", isWeb && view.mode === "reader");
    if (isMd || isWeb) {
      const reading = isMd ? view.getMode() === "preview" : view.mode === "reader";
      const icon = isWeb ? "glasses" : reading ? "edit-3" : "book-open";
      const key = `${icon}:${reading}`;
      if (mode.dataset.icon !== key) {
        (0, import_obsidian14.setIcon)(mode, icon);
        mode.dataset.icon = key;
        if (isWeb) (0, import_obsidian14.setTooltip)(mode, reading ? tr("\uC6F9 \uD398\uC774\uC9C0\uB85C \uBCF4\uAE30", "Show web page") : tr("\uC77D\uAE30 \uBAA8\uB4DC", "Reader view"));
        else (0, import_obsidian14.setTooltip)(mode, reading ? tr("\uD3B8\uC9D1 \uBAA8\uB4DC\uB85C \uC804\uD658", "Switch to editing view") : tr("\uC77D\uAE30 \uBAA8\uB4DC\uB85C \uC804\uD658", "Switch to reading view"));
      }
    }
  }
};

// src/web.ts
var import_obsidian15 = require("obsidian");
var webMethods = {
  // 웹 뷰어 탭 줄 축소 (사용자 요청): 보이는 웹 탭의 페이지 스크롤 위치를 물어 편집창과 같은 판단(miniFeed)에 넣는다.
  // 같은 질문으로 마우스 옆 버튼 요청(WEB_MOUSE_SCRIPT)도 받는다.
  // 앞 질문이 끝나기 전엔 다시 묻지 않는다. 여백을 다시 맞춘 직후(lgMiniSkip)는 그 때문에 옮긴 스크롤을 기준으로만 삼는다
  // 페이지 스크롤 묻기(webMiniTick)는 웹 뷰어 탭이 하나라도 있을 때만 돌린다 (검토 지적: 웹 뷰어가 없어도 WEB_MINI_POLL_MS 마다 깨어났다).
  // 탭을 열고 닫으면 레이아웃이 바뀌어 다시 맞춘다
  webMiniSync() {
    const want = !this.unloaded && this.app.workspace.getLeavesOfType("webviewer").length > 0;
    if (want && !this.webMiniTimer) this.webMiniTimer = window.setInterval(() => this.webMiniTick(), WEB_MINI_POLL_MS);
    else if (!want && this.webMiniTimer) {
      window.clearInterval(this.webMiniTimer);
      this.webMiniTimer = 0;
    }
  },
  webMiniTick() {
    if (this.unloaded || document.hidden) return;
    this.app.workspace.getLeavesOfType("webviewer").forEach((leaf) => {
      const view = leaf.view;
      const wv = view && view.webview;
      const tabs = leaf.parent && leaf.parent.containerEl;
      if (!tabs || !tabs.closest(".mod-root") || tabs.classList.contains("mod-stacked") || this.activeLeafOf(tabs) !== leaf) return;
      const pathText = tabs.querySelector(":scope > .workspace-tab-header-container > .lg-path .lg-path-text");
      if (pathText && pathText.lgWebUrl) pathText.lgWebUrl.set();
      if (view.mode !== "webview" || !wv || !view.webviewMounted || !wv.isConnected || view.lgMiniBusy) return;
      view.lgMiniBusy = true;
      try {
        wv.executeJavaScript(WEB_SCROLL_SCRIPT).then(
          (res) => {
            view.lgMiniBusy = false;
            if (this.unloaded || !Array.isArray(res)) return;
            const [y, nav] = res;
            if (nav === "back" || nav === "forward") this.goHistory(tabs, nav);
            if (typeof y !== "number" || !this.settings.miniBar) return;
            if (view.lgMiniSkip) {
              view.lgMiniSkip = false;
              view.lgMiniY = y;
              return;
            }
            this.miniFeed(tabs, view, y);
          },
          () => {
            view.lgMiniBusy = false;
          }
        );
      } catch {
        view.lgMiniBusy = false;
      }
    });
  },
  // 경로 알약의 웹 주소 표시 (사용자 요청): 주소칸을 고치지 않을 때는 도메인만 보인다(전체 주소는 누를 때만).
  // 주소칸(Obsidian 원래 입력칸) 값은 건드리지 않고 그 위에 덮어 보인다(테마: 그동안 입력칸 글자는 투명). 페이지를 옮기면 다시 쓴다
  webUrlLabel(el, view, addr) {
    const label = addr.createSpan({ cls: ["lg-web-url", INJECTED] });
    const set = () => {
      const url = view && view.url || "";
      let h = "";
      try {
        const u = new URL(url);
        if (/^https?:$/.test(u.protocol)) h = u.hostname;
      } catch {
      }
      if (label.textContent !== (h || url)) label.setText(h || url);
    };
    set();
    const watch = this.watchWebview(view, ["did-navigate", "did-navigate-in-page"], () => window.setTimeout(set, 0));
    const input = addr.querySelector("input");
    const pill2 = el.parentElement;
    const typing = () => {
      const doc = input ? input.ownerDocument : null;
      const on = !!doc && doc.activeElement === input && doc.hasFocus();
      if (pill2) pill2.classList.toggle("lg-web-typing", on);
      if (doc) doc.body.classList.toggle("lg-addr-typing", on);
    };
    const win = input ? input.ownerDocument.defaultView : null;
    if (input) {
      input.addEventListener("focus", typing);
      input.addEventListener("blur", typing);
    }
    if (win) {
      win.addEventListener("blur", typing);
      win.addEventListener("focus", typing);
    }
    typing();
    el.lgWebUrl = {
      label,
      set,
      off: () => {
        watch();
        if (input) {
          input.removeEventListener("focus", typing);
          input.removeEventListener("blur", typing);
        }
        if (win) {
          win.removeEventListener("blur", typing);
          win.removeEventListener("focus", typing);
        }
        if (pill2) pill2.classList.remove("lg-web-typing");
        if (input) input.ownerDocument.body.classList.remove("lg-addr-typing");
      }
    };
  },
  // 웹 화면(<webview>)의 페이지 이동 알림을 단다. 새 탭(빈 화면)에서 처음 주소를 열면 Obsidian 이 웹 화면 요소(view.webview)를
  // 새로 만들어, 처음 단 알림이 끊겨 주소 표시가 about:blank 로 남았다 (사용자 지적, 맥 러너 확인). 보기 안에서 웹 화면이 바뀌면
  // 새 요소에 다시 달고 한 번 부른다. 반환값은 떼기
  watchWebview(view, evs, cb) {
    let wv = null;
    const bind = () => {
      const cur = view && view.webview || null;
      if (cur === wv) return;
      if (wv) for (const ev of evs) wv.removeEventListener(ev, cb);
      wv = cur;
      if (wv) for (const ev of evs) wv.addEventListener(ev, cb);
      cb();
    };
    bind();
    const host = view && view.containerEl;
    const mo = host ? new MutationObserver(bind) : null;
    if (mo && host) mo.observe(host, { childList: true, subtree: true });
    return () => {
      if (mo) mo.disconnect();
      if (wv) for (const ev of evs) wv.removeEventListener(ev, cb);
      wv = null;
    };
  },
  // 웹 뷰어의 주소칸과 새로고침 버튼 묶음 (Obsidian 원래 요소)
  webParts(view) {
    const input = view.addressBar && view.addressBar.addrInputEl;
    const addr = input && input.parentElement;
    const reload = view.reloadButtonEl && view.reloadButtonEl.parentElement;
    if (!addr) return null;
    if (!this.addrWired) this.addrWired = /* @__PURE__ */ new WeakSet();
    if (!this.addrWired.has(addr)) {
      this.addrWired.add(addr);
      for (const type of ["mousedown", "pointerdown"]) this.registerDomEvent(addr, type, (e) => e.stopPropagation());
    }
    return { addr, reload };
  },
  // 경로 표시를 껐을 때: 지금 탭 알약의 이름 자리에 웹 페이지 도메인을, ≡ 왼쪽에 새로고침을 둔다 (사용자 요청).
  // 도메인을 누르면 탭 알약이 커지며 탭 줄 가운데로 가 주소칸이 된다(openWebCard, 사파리처럼 다른 탭을 밀지 않는다).
  // place 가 false 면 옮겨 둔 것을 되돌리기만 한다
  webTab(tabsEl, leaf, place) {
    const view = leaf && leaf.view;
    const want = isWebView(view) && !this.pathShown(tabsEl) && leaf.tabHeaderEl ? leaf : null;
    const cur = tabsEl.lgWebTab;
    if (cur && cur.leaf === want && cur.view === view) {
      const host = webHost(view);
      if (cur.hostEl.textContent !== host) cur.hostEl.setText(host);
      if (cur.pathHostEl && cur.pathHostEl.textContent !== host) cur.pathHostEl.setText(host);
      return;
    }
    if (cur) {
      for (const { node, parent, next, holder } of cur.moved.reverse()) {
        if (node.parentElement !== holder) continue;
        parent.insertBefore(node, next && next.parentElement === parent ? next : null);
      }
      cur.hostEl.remove();
      if (cur.pathHostEl) cur.pathHostEl.remove();
      if (cur.off) cur.off();
      if (cur.leaf.tabHeaderEl) cur.leaf.tabHeaderEl.classList.remove("lg-web-tab");
      tabsEl.lgWebTab = null;
    }
    if (!want || !place) return;
    const parts = this.webParts(view);
    const inner = leaf.tabHeaderEl.querySelector(":scope > .workspace-tab-header-inner");
    if (!parts || !inner) return;
    this.setupTabMenu(leaf);
    const title = inner.querySelector(":scope > .workspace-tab-header-inner-title");
    const menu = inner.querySelector(":scope > .lg-tab-menu");
    const hostEl = createDiv({ cls: ["lg-web-host", INJECTED], text: webHost(view) });
    (0, import_obsidian15.setTooltip)(hostEl, tr("\uC8FC\uC18C \uACE0\uCE58\uAE30", "Edit address"));
    for (const type of ["mousedown", "pointerdown"]) hostEl.addEventListener(type, (e) => e.stopPropagation());
    hostEl.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.openWebCard(leaf);
    });
    inner.insertBefore(hostEl, title ? title.nextSibling : null);
    const moved = [];
    if (parts.reload && parts.reload.parentElement) {
      moved.push({ node: parts.reload, parent: parts.reload.parentElement, next: parts.reload.nextSibling, holder: inner });
      inner.insertBefore(parts.reload, menu);
    }
    leaf.tabHeaderEl.classList.add("lg-web-tab");
    const pathText = tabsEl.querySelector(":scope > .workspace-tab-header-container > .lg-path .lg-path-text");
    const pathHostEl = pathText ? pathText.createSpan({ cls: ["lg-path-host", INJECTED], text: webHost(view) }) : null;
    const off = this.watchWebview(view, ["did-navigate", "did-navigate-in-page", "did-stop-loading"], () => window.setTimeout(() => {
      if (hostEl.isConnected) hostEl.setText(webHost(view));
      if (pathHostEl && pathHostEl.isConnected) pathHostEl.setText(webHost(view));
    }, 60));
    tabsEl.lgWebTab = { leaf, view, moved, hostEl, pathHostEl, off };
  },
  // 주소 고치기 (사용자 요청, iPadOS 사파리 영상): 지금 탭 알약이 그대로 커지며 탭 줄 가운데로 옮겨 가 주소칸이 된다.
  // 다른 탭은 밀지 않는다. 진짜 탭을 배치에서 빼면 탭 줄이 흔들리므로, 고치는 동안 탭은 숨기고(자리는 그대로)
  // 탭과 같은 유리 알약(.lg-web-card)이 탭 자리에서 폭·위치를 바꿔 가운데로 간다 (늘이기 대신 실제 크기를 바꿔 찌그러지지 않는다).
  // 알약에는 Obsidian 원래 주소칸을 옮겨 와 전체 주소를 고른 채로 고치고, 제안 목록은 알약 유리가 아래로 늘어난 자리에 붙는다
  // (attachWebSuggest). 주소칸에서 포커스가 빠지면(Enter 로 이동, Esc, 바깥 누름) 탭 자리로 돌아가 다시 탭이 된다
  openWebCard(leaf) {
    const view = leaf && leaf.view;
    const tab = leaf && leaf.tabHeaderEl;
    const parts = isWebView(view) ? this.webParts(view) : null;
    const input = view && view.addressBar && view.addressBar.addrInputEl;
    if (!parts || !tab || !input) return;
    if (this.webCard) this.closeWebCard(true);
    const doc = tab.ownerDocument;
    const win = doc.defaultView || window;
    const header = tab.closest(".workspace-tab-header-container") || tab;
    const track = header.querySelector(":scope > .workspace-tab-header-container-inner") || header;
    const cs = win.getComputedStyle(header);
    const H = parseFloat(cs.getPropertyValue("--lg-pill-h")) || 34;
    const tabW = parseFloat(cs.getPropertyValue("--lg-tab-w")) || 320;
    const t = tab.getBoundingClientRect();
    const hr = header.getBoundingClientRect();
    const kr = track.getBoundingClientRect();
    const W = Math.max(t.width, Math.min(tabW * WEB_CARD_K, hr.width - 16));
    const left = Math.max(hr.left + 8, Math.min(kr.left + kr.width / 2 - W / 2, hr.right - 8 - W));
    const top = t.top + t.height / 2 - H / 2;
    const card = doc.body.createDiv({ cls: ["lg-web-card", INJECTED] });
    this.webPopTint(card, tab);
    card.setCssProps({ "--lg-cx": `${left}px`, "--lg-cy": `${top}px`, "--lg-cw": `${W}px`, "--lg-ch": `${H}px` });
    const rec = { card, leaf, view, tab, addr: parts.addr, parent: parts.addr.parentElement, next: parts.addr.nextSibling };
    card.appendChild(parts.addr);
    tab.classList.add("lg-web-editing");
    this.webCard = rec;
    const box = (r) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    card.animate([box(t), box({ left, top, width: W, height: H })], { duration: 300, easing: EASE.settle });
    parts.addr.animate([{ opacity: 0 }, { opacity: 0, offset: 0.25 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
    const onBlur = () => win.setTimeout(() => {
      if (this.webCard === rec && doc.activeElement !== input) this.closeWebCard(false);
    }, 0);
    input.addEventListener("blur", onBlur);
    rec.off = () => input.removeEventListener("blur", onBlur);
    input.focus();
  },
  closeWebCard(instant) {
    const rec = this.webCard;
    if (!rec) return;
    this.webCard = null;
    if (rec.off) rec.off();
    let ended = false;
    let fade = null;
    const finish = () => {
      if (ended) return;
      ended = true;
      if (fade) fade.cancel();
      if (rec.addr.parentElement === rec.card) rec.parent.insertBefore(rec.addr, rec.next && rec.next.parentElement === rec.parent ? rec.next : null);
      rec.card.remove();
      rec.tab.classList.remove("lg-web-editing");
    };
    const tab = rec.tab;
    if (instant || !tab.isConnected || !tab.getClientRects().length) return finish();
    const c = rec.card.getBoundingClientRect();
    const t = tab.getBoundingClientRect();
    const box = (r) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    const anim = rec.card.animate([box(c), box(t)], { duration: 260, easing: EASE.settle, fill: "forwards" });
    fade = rec.addr.animate([{ opacity: 1 }, { opacity: 0, offset: 0.4 }, { opacity: 0 }], { duration: 260, fill: "forwards" });
    anim.onfinish = anim.oncancel = finish;
    window.setTimeout(finish, 450);
  },
  // 커서가 빠진 웹 주소칸 아래에 뜬 제안 목록은 닫는다 (사용자 지적). 한글은 마지막 글자를 조합하는 중에 엔터로 이동하면
  // 주소칸에서 커서가 빠진 뒤 조합이 끝나며 입력이 한 번 더 와(추정) Obsidian 이 제안 목록을 다시 띄웠고, 커서가 없어 닫히지 않았다.
  // 그 주소칸에 커서가 빠졌다고(blur) 알려 Obsidian 이 스스로 닫게 한다
  dropStrayWebSuggest(pop, doc) {
    const win = doc.defaultView || window;
    win.requestAnimationFrame(() => {
      if (this.unloaded || !pop.isConnected) return;
      const pr = pop.getBoundingClientRect();
      for (const inp of doc.querySelectorAll(".webviewer-address > input")) {
        if (doc.activeElement === inp) continue;
        const ir = inp.getBoundingClientRect();
        if (ir.width && Math.abs(pr.top - ir.bottom) < 24 && pr.left < ir.right && pr.right > ir.left) inp.dispatchEvent(new win.FocusEvent("blur"));
      }
    });
  },
  // 웹 뷰어 주소 제안 목록: 주소 카드나 경로 알약의 유리가 제안 높이만큼 아래로 늘어나고, 목록은 배경 없이 그 자리에 놓인다
  // (검색 탭 제안과 같은 방식). 한 덩어리로 보이게 폭도 맞춘다
  attachWebSuggest(pop, doc) {
    const input = doc.activeElement;
    const host = input && input.closest && input.closest(".lg-web-card, .lg-path-pill.lg-path-web");
    if (!host) {
      this.dropStrayWebSuggest(pop, doc);
      return false;
    }
    const win = doc.defaultView || window;
    pop.classList.add("lg-sugg-in", "lg-web-sugg");
    this.webPopTint(pop, host);
    host.classList.add("lg-sugg-host");
    const card = host.classList.contains("lg-web-card");
    const place = () => {
      if (!pop.isConnected) return;
      let x, y, w, h;
      if (card) {
        const st = host.style;
        x = parseFloat(st.getPropertyValue("--lg-cx"));
        y = parseFloat(st.getPropertyValue("--lg-cy"));
        w = parseFloat(st.getPropertyValue("--lg-cw"));
        h = parseFloat(st.getPropertyValue("--lg-ch"));
      } else {
        const hr = host.getBoundingClientRect();
        w = host.offsetWidth;
        h = host.offsetHeight;
        x = hr.left + hr.width / 2 - w / 2;
        y = hr.top + hr.height / 2 - h / 2;
      }
      placeSugg(pop, x, y + h, w);
      host.setCssProps({ "--lg-sugg-h": `${pop.offsetHeight}px` });
    };
    const ro = new win.ResizeObserver(place);
    ro.observe(pop);
    ro.observe(host);
    const moved = new win.MutationObserver(place);
    moved.observe(pop, { attributes: true, attributeFilter: ["style"] });
    place();
    const done = new win.MutationObserver(() => {
      if (pop.isConnected) return;
      done.disconnect();
      ro.disconnect();
      moved.disconnect();
      host.style.removeProperty("--lg-sugg-h");
      host.classList.remove("lg-sugg-host");
      this.releasePop(pop);
    });
    done.observe(doc.body, { childList: true });
    return true;
  },
  // ---------- 웹 페이지가 탭 줄 뒤로 지나가게 + 대표 색 (사용자 요청, 사파리처럼) ----------
  // 웹 화면을 편집창 맨 위까지 늘리고(테마), 페이지 안에 탭 줄 높이만큼 위 여백을 넣어 맨 위에서는 내용이 탭 줄 아래에서 시작한다.
  // 화면 위에 붙는 고정·스티키 헤더는 그만큼 내린다 (Obsidian 웹 뷰어에는 사파리의 콘텐츠 여백 기능이 없어 페이지 안에서 한다).
  // 페이지 배경색(html, 없으면 body)을 읽어 탭 줄 유리판을 그 색으로 칠한다. 페이지 스크립트가 바뀔 때마다 알린다
  webWire(view) {
    const wv = view.webview;
    if (!this.wvWired) this.wvWired = /* @__PURE__ */ new WeakSet();
    if (wv) this.webTintSync();
    if (!wv || this.wvWired.has(wv)) return;
    this.wvWired.add(wv);
    this.registerDomEvent(wv, "dom-ready", () => {
      view.lgInjectTries = 0;
      this.webInject(view, true);
    });
    this.registerDomEvent(wv, "did-navigate", () => this.webEarly(view));
    this.registerDomEvent(wv, "did-stop-loading", () => this.webReadTint(view));
    this.registerDomEvent(wv, "did-navigate-in-page", () => this.webReadTint(view));
    if (view.webviewMounted) this.webInject(view, true);
  },
  // 보이는 웹 페이지 색을 주기적으로 다시 읽는다 (플러그인 전체에 하나). 웹 뷰어가 모두 닫히거나 설정을 끄면 스스로 멈추고,
  // 다시 웹 탭을 맞출 때(webWire) 켠다
  webTintSync() {
    if (this.webTintPoll || this.unloaded || !this.settings.webTint) return;
    this.webTintPoll = window.setInterval(() => {
      const leaves = this.app.workspace.getLeavesOfType("webviewer");
      if (this.unloaded || !this.settings.webTint || !leaves.length) {
        window.clearInterval(this.webTintPoll);
        this.webTintPoll = 0;
        return;
      }
      if (document.hidden) return;
      leaves.forEach((leaf) => {
        const tabs = leaf.parent && leaf.parent.containerEl;
        if (tabs && this.activeLeafOf(tabs) === leaf) this.webReadTint(leaf.view);
      });
    }, WEB_TINT_POLL_MS);
  },
  // 웹 뷰어 마우스 옆 버튼 (WEB_MOUSE_SCRIPT): 페이지가 준비될 때마다 넣는다. 몰입형 웹 보기와 상관없이
  webMouseWire(view) {
    const wv = view && view.webview;
    if (!this.wvMouse) this.wvMouse = /* @__PURE__ */ new WeakSet();
    if (!wv || this.wvMouse.has(wv)) return;
    this.wvMouse.add(wv);
    const put = () => {
      try {
        wv.executeJavaScript(WEB_MOUSE_SCRIPT).catch(() => {
        });
      } catch {
      }
    };
    this.registerDomEvent(wv, "dom-ready", put);
    if (view.webviewMounted) put();
  },
  // 페이지 배경색을 물어 받아 탭 줄을 칠한다. 앞 질문이 끝나기 전엔 다시 묻지 않는다
  webReadTint(view) {
    const wv = view && view.webview;
    if (!wv || !view.webviewMounted || !wv.isConnected || view.lgTintBusy) return;
    if (typeof wv.isLoading === "function" && wv.isLoading()) return;
    view.lgTintBusy = true;
    const done = (c) => {
      view.lgTintBusy = false;
      if (this.unloaded) return;
      const v = typeof c === "string" && CSS.supports("color", c) ? c : null;
      if (v === view.lgTint) return;
      view.lgTint = v;
      this.webTint(view);
    };
    try {
      wv.executeJavaScript(WEB_COLOR_SCRIPT).then(done, () => {
        view.lgTintBusy = false;
      });
    } catch {
      view.lgTintBusy = false;
    }
  },
  // 열린 웹 페이지를 모두 새로고침한다: 경로 표시를 켜고 끄면 탭 줄 높이가 바뀌어 페이지 안 위 여백·내린 헤더가 어긋나서
  // 새로 불러와 처음부터 다시 맞춘다 (사용자 요청). 탭 줄이 새 높이로 그려진 뒤에 한다
  reloadWebViews() {
    window.setTimeout(() => {
      this.app.workspace.getLeavesOfType("webviewer").forEach((leaf) => {
        const view = leaf.view;
        const wv = view && view.webview;
        if (!wv || !view.webviewMounted || !wv.isConnected) return;
        try {
          wv.reload();
        } catch {
        }
      });
    }, 300);
  },
  // 웹 페이지를 옮기면 탭 줄을 다시 맞춘다: 웹 뷰어는 페이지 이동을 탭 방문 기록에 넣지만 Obsidian 이 따로 알리지 않아,
  // 새 탭에서 페이지를 옮겨도 뒤로·앞으로 버튼이 다른 탭에 갔다 올 때까지 나오지 않았다 (사용자 지적)
  webNavWire(view) {
    const wv = view.webview;
    if (!this.wvNavWired) this.wvNavWired = /* @__PURE__ */ new WeakSet();
    if (!wv || this.wvNavWired.has(wv)) return;
    this.wvNavWired.add(wv);
    const upd = () => window.setTimeout(() => this.requestRefresh(), 60);
    this.registerDomEvent(wv, "did-navigate", upd);
    this.registerDomEvent(wv, "did-navigate-in-page", upd);
    this.registerDomEvent(wv, "did-stop-loading", upd);
  },
  // 페이지에 위 여백(탭 줄 아래 끝까지의 높이)을 알린다. 높이가 바뀌었을 때(경로 표시 켜고 끄기 등)만 다시 보낸다
  // anim: 페이지 고정 요소가 새 자리로 움직이는 시간(ms, 탭 줄 축소 때 띠와 같이)
  // 새 문서가 막 열렸을 때 페이지 스크립트를 넣는다. webview.executeJavaScript 는 페이지를 다 불러올 때까지 기다려 첫 화면보다 늦어,
  // 공개 API 인 웹 화면 주 프레임(webContents.mainFrame.executeJavaScript)으로 바로 넣는다. 못 쓰는 환경이면 dom-ready 때 넣는 것만 남는다
  webEarly(view) {
    const wv = view.webview;
    const tabs = view.leaf && view.leaf.parent && view.leaf.parent.containerEl;
    if (tabs && tabs.classList.contains("lg-mini") && this.activeLeafOf(tabs) === view.leaf) {
      view.lgMiniY = 0;
      this.setMini(tabs, false);
    }
    const inset = view.lgInset;
    if (!wv || !inset || !view.webviewMounted || !wv.isConnected) return;
    try {
      const remote = window.require ? window.require("electron").remote : void 0;
      const wc = remote && typeof wv.getWebContentsId === "function" && remote.webContents.fromId(wv.getWebContentsId());
      const frame = wc && wc.mainFrame;
      if (!frame) return;
      frame.executeJavaScript(WEB_PAGE_SCRIPT.replace("__LG_INSET__", String(inset)).replace("__LG_ANIM__", "0").replace("__LG_SENT__", String(Date.now()))).catch(() => {
      });
    } catch {
    }
  },
  webInject(view, force, anim = 0) {
    const wv = view.webview;
    const tabs = view.leaf && view.leaf.parent && view.leaf.parent.containerEl;
    const header = tabs && tabs.querySelector(":scope > .workspace-tab-header-container");
    if (!wv || !header || !view.webviewMounted || !wv.isConnected) return;
    const wr = wv.getBoundingClientRect();
    window.clearTimeout(view.lgInjectTimer);
    if (!wr.height) {
      const tries = (view.lgInjectTries || 0) + 1;
      view.lgInjectTries = tries;
      if (tries <= 40) view.lgInjectTimer = window.setTimeout(() => this.webInject(view, true), 150);
      return;
    }
    view.lgInjectTries = 0;
    const band = header.querySelector(".lg-slab") || header;
    const inset = Math.max(0, Math.round(band.getBoundingClientRect().bottom - wr.top));
    if (!force && view.lgInset === inset) return;
    if (view.lgInset != null && view.lgInset !== inset) view.lgMiniSkip = true;
    view.lgInset = inset;
    try {
      wv.executeJavaScript(WEB_PAGE_SCRIPT.replace("__LG_INSET__", String(inset)).replace("__LG_ANIM__", String(anim)).replace("__LG_SENT__", String(Date.now()))).then(() => this.webReadTint(view), () => {
      });
    } catch (err) {
      console.error("[glass-shelf] web inset", err);
    }
  },
  // 탭 줄 유리판 색: 이 탭 묶음에서 지금 보이는 탭이 이 웹 뷰어일 때만
  webTint(view) {
    const leaf = view.leaf;
    const tabs = leaf && leaf.parent && leaf.parent.containerEl;
    if (!tabs || this.activeLeafOf(tabs) !== leaf) return;
    const tint = view.mode === "webview" ? view.lgTint : null;
    this.paintTabTint(tabs, tint ? this.darkDim(tint, tabs.ownerDocument) : null);
  },
  // 다크 모드면 탭 줄 색에 검정을 조금 섞는다 (사용자 요청: 웹 페이지 색, 폴더 색 탭 줄도 웹 뷰어와 같게).
  // 밝은 색일수록 더: OKLab 명도 WEB_DARK_DIM_FROM 부터 섞기 시작해 흰색에서 WEB_DARK_DIM 까지
  darkDim(c, doc) {
    if (!doc.body.classList.contains("theme-dark")) return c;
    const L0 = colorLightness(c, doc);
    const k = L0 == null ? 0 : WEB_DARK_DIM * Math.min(1, Math.max(0, (L0 - WEB_DARK_DIM_FROM) / (1 - WEB_DARK_DIM_FROM)));
    return k > 0 ? colorDim(c, k, doc) : c;
  },
  // 태블릿 상태 표시줄 자리(시계·배터리 줄)도 맨 위 탭 줄 유리판 색으로 (사용자 요청). Obsidian 은 모바일에서 편집창 칸(.mod-root)에
  // 안전 영역만큼 위 여백을 두고 시스템 상태 표시줄 색으로 칠해, 탭 줄 색이 바뀌어도 그 줄은 그대로였다. 유리판은 탭 묶음이 넘침을 잘라
  // 위로 늘릴 수 없어, 맨 위 줄 탭 묶음(여럿이면 지금 묶음)의 색을 편집창 칸에 옮겨 단다(테마 .lg-status-tinted, --lg-status-tint)
  statusTint() {
    const root = this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl;
    if (!root) return;
    const tops = Array.from(root.querySelectorAll(".workspace-tabs.mod-top"));
    const top = tops.find((t) => t.classList.contains("mod-active")) || tops[0];
    const c = root.ownerDocument.body.classList.contains("is-tablet") && top && top.classList.contains("lg-web-tinted") ? top.style.getPropertyValue("--lg-web-tint") : "";
    const ws = this.app.workspace;
    const els2 = [root, ws.leftSplit && ws.leftSplit.containerEl, ws.rightSplit && ws.rightSplit.containerEl].filter((e) => !!e);
    for (const el of els2) {
      el.classList.toggle("lg-status-tinted", !!c);
      if (c) {
        if (el.style.getPropertyValue("--lg-status-tint") !== c) el.style.setProperty("--lg-status-tint", c);
      } else el.style.removeProperty("--lg-status-tint");
    }
  },
  // 탭 줄 유리판·버튼을 한 색으로 칠한다(웹 페이지 대표 색, 폴더 색 탭 줄). c 가 비면 되돌린다.
  // folder: 폴더 색이면 .lg-folder-tinted. 그 위 버튼은 기본 유리라 유리 세트를 섞지 않는다 (사용자 요청).
  // 버튼 유리 채움은 기본 유리 바탕(--lg-glass-bg)을 폴더 색에 소프트 라이트로 섞은 색(--lg-folder-fill, 테마가 채움에 쓴다):
  // 채움에만 섞기를 걸면 알약이 층을 따로 묶어 판까지 닿지 않아, 판 색에 섞은 결과를 미리 계산해 넣는다 (사용자 요청: 채움에만 소프트 라이트).
  // 외곽선·양옆 선도 원래 색(검정)을 폴더 색에 소프트 라이트로 섞은 색(--lg-folder-edge)으로 (사용자 요청). 폴더 기호 마스크(--lg-folder-line, body)와 이름을 나눈다
  // pill: 폴더 색 탭 줄에서 알약만 따로 따르는 색(Notebook Navigator 폴더 글자색). 없으면 c 를 따른다. c 없이 pill 만 있으면 유리판은 칠하지 않는다
  paintTabTint(tabs, c, folder = false, pill2 = "") {
    if (c) tabs.setCssProps({ "--lg-web-tint": c });
    else tabs.style.removeProperty("--lg-web-tint");
    tabs.classList.toggle("lg-web-tinted", !!c);
    const base = folder ? pill2 || c : null;
    tabs.classList.toggle("lg-folder-tinted", !!base);
    const doc = tabs.ownerDocument;
    const src = base ? resolveRgb(doc, "var(--lg-glass-bg)") : null;
    const dst = base && src ? resolveRgb(doc, base) : null;
    if (src && dst) tabs.setCssProps({ "--lg-folder-fill": softLight(src, dst), "--lg-folder-edge": softLight([0, 0, 0], dst) });
    else {
      tabs.style.removeProperty("--lg-folder-fill");
      tabs.style.removeProperty("--lg-folder-edge");
    }
    const header = tabs.querySelector(":scope > .workspace-tab-header-container");
    const L = c && !folder ? colorLightness(c, tabs.ownerDocument) : null;
    if (header) {
      header.classList.toggle("lg-glass-mix", L != null);
      const t = L != null ? Math.round(Math.min(1, Math.max(0, (GLASS_MIX_HI - L) / (GLASS_MIX_HI - GLASS_MIX_LO))) * 1e3) / 1e3 : 0;
      if (L != null) header.setCssProps({ "--lg-glass-t": String(t) });
      else header.style.removeProperty("--lg-glass-t");
      header.classList.toggle("lg-glass-dk", L != null && t >= 0.5);
      const fill = tabs.style.getPropertyValue("--lg-folder-fill");
      const rgb = fill ? resolveRgb(tabs.ownerDocument, fill) : null;
      const lum = fill ? colorLightness(fill, tabs.ownerDocument) : null;
      if (rgb && lum != null) {
        const mx = Math.max(...rgb) / 255;
        const mn = Math.min(...rgb) / 255;
        const sat = mx > 0 ? (mx - mn) / mx : 0;
        const k = Math.min(1, Math.max(0, lum - sat));
        header.setCssProps({ "--lg-folder-hi-a": (0.2 + 0.3 * k).toFixed(3) });
      } else header.style.removeProperty("--lg-folder-hi-a");
    }
    this.statusTint();
  },
  // 색을 칠한 웹 탭 줄에서 연 메뉴·주소 카드·주소 제안도 같은 색 유리로 (사용자 요청). from 이 그 탭 줄이나 이미 칠한 팝업 안에 있으면
  // 탭 줄의 색(--lg-web-tint)과 유리 섞기 비율(--lg-glass-t)을 el 에 옮긴다. 팝업은 body 에 붙어 탭 줄 변수를 물려받지 못한다
  webPopTint(el, from) {
    if (!isEl(from)) return;
    let tint = "", t = "";
    const pop = from.closest(".lg-web-pop");
    if (pop) {
      tint = pop.style.getPropertyValue("--lg-web-tint");
      t = pop.style.getPropertyValue("--lg-glass-t");
    } else {
      const tabs = from.closest(".mod-root .workspace-tabs.lg-web-tinted:not(.lg-folder-tinted)");
      if (!tabs) return;
      const header = tabs.querySelector(":scope > .workspace-tab-header-container");
      tint = tabs.style.getPropertyValue("--lg-web-tint");
      t = header ? header.style.getPropertyValue("--lg-glass-t") : "";
    }
    if (!tint) return;
    el.classList.add("lg-web-pop", "lg-glass-mix");
    el.classList.toggle("lg-glass-dk", parseFloat(t || "0") >= 0.5);
    el.setCssProps({ "--lg-web-tint": tint, "--lg-glass-t": t || "0" });
  },
  // 설정을 켜고 끌 때: 끄면 페이지 여백·탭 줄 색을 되돌리고, 켜면 다음 갱신 때 다시 넣는다
  webReset(on) {
    if (!on) this.webUninject();
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (isWebView(leaf.view)) leaf.view.lgInset = null;
    });
    for (const doc of this.docs) {
      if (!doc.body) continue;
      doc.querySelectorAll(".lg-web-tinted").forEach((el) => el.classList.remove("lg-web-tinted", "lg-folder-tinted"));
      doc.querySelectorAll(".mod-root .lg-glass-mix").forEach((el) => {
        el.classList.remove("lg-glass-mix", "lg-glass-dk");
        el.style.removeProperty("--lg-glass-t");
      });
    }
  },
  // 끌 때: 페이지에 넣은 여백과 내린 헤더를 되돌린다
  webUninject() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const wv = isWebView(leaf.view) && leaf.view.webview;
      if (!wv || !leaf.view.webviewMounted) return;
      try {
        wv.executeJavaScript("window.__lgInset = 0; window.__lgGS && window.__lgGS(true);").catch(() => {
        });
      } catch {
      }
    });
  }
};

// src/vault-clear.ts
var import_obsidian16 = require("obsidian");
var CORE_VIEWS = /* @__PURE__ */ new Set(["file-explorer", "search", "bookmarks", "tag", "outline", "backlink", "outgoing-link", "all-properties", "file-properties", "localgraph", "graph", "empty"]);
var SKIP_TAGS = /* @__PURE__ */ new Set(["CANVAS", "SVG", "IFRAME", "WEBVIEW", "VIDEO", "IMG"]);
var MARKS = ["lg-vault-pad", "lg-vault-lift"];
var vaultClearMethods = {
  vaultClearAll() {
    if (import_obsidian16.Platform.isMobile || this.unloaded) return;
    const ws = this.app.workspace;
    ws.iterateAllLeaves((leaf) => {
      if (leaf.getRoot() === ws.leftSplit) this.vaultClear(leaf);
    });
  },
  // 한 보기를 맞춘다. 보기 칸·크기·자식이 바뀌면 다시 맞추게 감시를 단다(보기 칸마다 한 번)
  vaultClear(leaf) {
    const root = leaf.view && leaf.view.containerEl;
    if (!root) return;
    const clear = () => root.querySelectorAll(".lg-vault-pad, .lg-vault-lift").forEach((e) => {
      e.classList.remove(...MARKS);
      e.style.removeProperty("--lg-vault-pb");
      e.style.removeProperty("--lg-vault-mb");
    });
    const type = leaf.view.getViewType();
    const doc = root.ownerDocument;
    const vault = doc.querySelector(".workspace-split.mod-left-split .workspace-sidedock-vault-profile");
    if (CORE_VIEWS.has(type) || !vault || !vault.getClientRects().length || !root.getClientRects().length) return clear();
    const lr = root.getBoundingClientRect();
    const vr = vault.getBoundingClientRect();
    const h = Math.round(lr.bottom - vr.top);
    if (h <= 0) return clear();
    if (!root.lgVaultObs) {
      const win = doc.defaultView || window;
      let timer = 0;
      const again = () => {
        if (timer) return;
        timer = win.setTimeout(() => {
          timer = 0;
          if (!this.unloaded && root.isConnected) this.vaultClear(leaf);
        }, 150);
      };
      const mo = new win.MutationObserver(again);
      mo.observe(root, { childList: true, subtree: true });
      const ro = new win.ResizeObserver(again);
      ro.observe(root);
      root.lgVaultObs = mo;
      this.observers.push(mo, ro);
      this.register(() => {
        clear();
        delete root.lgVaultObs;
      });
    }
    const content = root.querySelector(":scope > .view-content") || root;
    const pads = [];
    const lifts = [];
    const bottomOf = (e) => e.getBoundingClientRect().bottom;
    const atBottom = (e) => els(e.children).filter((k) => {
      if (SKIP_TAGS.has(k.tagName.toUpperCase())) return false;
      const r = k.getBoundingClientRect();
      return r.height > 0 && r.width > 0 && Math.abs(r.bottom - lr.bottom) <= 1.5;
    });
    const scrollable = (e) => {
      const oy = getComputedStyle(e).overflowY;
      return oy === "auto" || oy === "scroll";
    };
    const walk = (e, depth) => {
      if (depth > 12) return;
      const kids = atBottom(e);
      const wrapper = e.scrollHeight <= e.clientHeight + 1 && kids.some((k) => k.getBoundingClientRect().height >= e.clientHeight - 1);
      if (scrollable(e) && !wrapper) {
        pads.push(e);
        return;
      }
      if (!kids.length) {
        if (e !== content && e.getBoundingClientRect().height < lr.height * 0.5) lifts.push(e);
        return;
      }
      kids.forEach((k) => walk(k, depth + 1));
    };
    clear();
    if (Math.abs(bottomOf(content) - lr.bottom) <= 1.5) walk(content, 0);
    for (const e of pads) {
      e.style.setProperty("--lg-vault-pb", getComputedStyle(e).paddingBottom);
      e.classList.add("lg-vault-pad");
    }
    for (const e of lifts) {
      e.style.setProperty("--lg-vault-mb", getComputedStyle(e).marginBottom);
      e.classList.add("lg-vault-lift");
    }
    root.style.setProperty("--lg-vault-gap", `${h}px`);
  }
};

// src/widget.ts
var import_obsidian17 = require("obsidian");
var WG_MS = 600;
var WG_SHRINK = 0.3;
var WG_GROW = 0.4;
var WG_EASE = "cubic-bezier(0.3, 0, 0.1, 1)";
var WG_DELAY_MS = 60;
var WG_SCALE = 0.92;
var WG_GAP = 16;
var WG_BAR_CLOSE_MS = 250;
var WG_BAR_IDLE_MS = 2500;
var WG_DRAG_NEAR = 40;
var WG_SHOW_MS = 240;
var WG_HIDE_MS = 200;
var wgShow = (x) => {
  x.animate([{ scale: "0.4" }, { scale: "1" }], { duration: WG_SHOW_MS, easing: EASE.settle });
  x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: WG_SHOW_MS * 0.3 });
};
var wgHide = (x) => [
  x.animate([{ scale: "1" }, { scale: "0.6" }], { duration: WG_HIDE_MS, easing: EASE.exit, fill: "forwards" }),
  x.animate([{ opacity: 1 }, { opacity: 0 }], { duration: WG_HIDE_MS * 0.5, delay: WG_HIDE_MS * 0.5, fill: "forwards" })
];
var WG_ARROW_NEAR = 40;
var WG_SHORT_H = 240;
var WG_WHEEL_STEP = 100;
var WG_WHEEL_IDLE_MS = 180;
var widgetMethods = {
  // 위젯 방식 패널 (CSS: .workspace-split.lg-tab-widget). 데스크톱만. 패널마다 마우스 감시를 한 번 단다
  markTabWidget(split, side) {
    if (!split || !split.containerEl) return;
    const el = split.containerEl;
    const on = this.tabAnimOf(side) === "widget";
    el.classList.toggle("lg-tab-widget", on);
    if (!on) {
      el.querySelectorAll(".lg-wg-dots, .lg-wg-title").forEach((d) => d.remove());
      el.querySelectorAll(".lg-wg-open").forEach((t) => t.classList.remove("lg-wg-open"));
      el.querySelectorAll(".lg-wg-short").forEach((t) => t.classList.remove("lg-wg-short"));
      el.querySelectorAll(".lg-wg-leaf-up, .lg-wg-leaf-down").forEach((l) => l.classList.remove("lg-wg-leaf-up", "lg-wg-leaf-down"));
      return;
    }
    this.widgetDragWire();
    if (el.lgWgWired) return;
    el.lgWgWired = true;
    let frame = 0;
    let last = null;
    this.registerDomEvent(el, "pointermove", (e) => {
      last = e;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!this.unloaded) this.widgetHover(el, last);
      });
    });
    this.registerDomEvent(el, "pointerleave", () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      this.widgetHover(el, null);
    });
    this.register(() => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    });
  },
  // 위젯 방식 패널이 하나라도 있으면 편집창 툴바를 좌우 끝까지 쓴다 (사용자 요청, 테마 body.lg-wg-bar): 편집창 맨 위 줄의 탭 묶음 중 왼쪽 끝 묶음은 왼쪽 패널 폭만큼,
  // 오른쪽 끝 묶음은 오른쪽 패널 폭만큼 툴바를 늘리고(.lg-wg-xl/xr, --lg-wg-xl/xr), 패널은 툴바 아래에서 시작한다(--lg-wg-tbh, 툴바 높이).
  // 툴바가 접혀 있을 때(.lg-mini)는 높이를 새로 재지 않는다
  widgetToolbar() {
    const doc = document;
    const ws = this.app.workspace;
    const wl = this.tabAnimOf("left") === "widget";
    const wr = this.tabAnimOf("right") === "widget";
    const on = (wl || wr) && !this.unloaded;
    doc.body.classList.toggle("lg-wg-bar", on);
    doc.body.classList.toggle("lg-wg-r", on && wr);
    doc.body.classList.toggle("lg-wg-l", on && wl);
    const rootEl = ws.rootSplit && ws.rootSplit.containerEl;
    const groups = rootEl ? els(rootEl.querySelectorAll(".workspace-tabs")) : [];
    if (!on || !rootEl) {
      groups.forEach((t) => t.classList.remove("lg-wg-xl", "lg-wg-xr", "lg-wg-full", "lg-wg-fl", "lg-wg-fr"));
      if (rootEl) rootEl.querySelectorAll(".lg-wg-ptgl").forEach((b) => b.remove());
      doc.body.style.removeProperty("--lg-wg-tbh");
      this.wgAllFull = false;
      return;
    }
    const put = (el, name, v) => {
      if (el.style.getPropertyValue(name) !== v) el.style.setProperty(name, v);
    };
    const rr = rootEl.getBoundingClientRect();
    const side = (s) => s && s.containerEl ? s.containerEl.getBoundingClientRect().width : 0;
    let lw = -1;
    let rw = -1;
    const widths = () => {
      if (lw < 0) {
        lw = side(ws.leftSplit);
        rw = side(ws.rightSplit);
      }
    };
    let tbh = 0;
    let allFull = true;
    for (const t of groups) {
      const header = t.querySelector(":scope > .workspace-tab-header-container");
      if (!header) continue;
      const r = t.getBoundingClientRect();
      const top = Math.abs(r.top - rr.top) < 1;
      const atL = top && Math.abs(r.left - rr.left) < 1;
      const atR = top && Math.abs(r.right - rr.right) < 1;
      const one = atL && atR;
      const full = one && wl && wr;
      const fl = one && wl && !wr;
      const fr = one && wr && !wl;
      const fixed = full || fl || fr;
      const xl = atL && wl && !fixed ? (widths(), lw) : 0;
      const xr = atR && wr && !fixed ? (widths(), rw) : 0;
      if (top && !fixed) allFull = false;
      t.classList.toggle("lg-wg-full", full);
      t.classList.toggle("lg-wg-fl", fl);
      t.classList.toggle("lg-wg-fr", fr);
      t.classList.toggle("lg-wg-xl", xl > 0);
      t.classList.toggle("lg-wg-xr", xr > 0);
      put(header, "--lg-wg-xl", `${xl}px`);
      put(header, "--lg-wg-xr", `${xr}px`);
      put(header, "--lg-wg-y", `${rr.top}px`);
      this.widgetPanelBtn(header, "left", atL && wl);
      this.widgetPanelBtn(header, "right", atR && wr);
      if (top && !t.classList.contains("lg-mini")) tbh = Math.max(tbh, header.offsetHeight);
    }
    if (tbh) put(doc.body, "--lg-wg-tbh", `${tbh}px`);
    this.wgAllFull = allFull;
    if (!this.wgToolbarRo) {
      this.wgToolbarRo = new ResizeObserver(() => {
        if (!this.wgAllFull) this.widgetToolbar();
      });
      for (const s of [ws.leftSplit, ws.rightSplit, ws.rootSplit]) if (s && s.containerEl) this.wgToolbarRo.observe(s.containerEl);
      const ro = this.wgToolbarRo;
      this.register(() => ro.disconnect());
    }
  },
  // 위젯 패널의 열기·닫기 버튼 (사용자 요청): 위젯 안에 두지 않고 편집창 툴바 맨 왼쪽·오른쪽에 패널이 열려 있든 닫혀 있든 늘 둔다.
  // 패널을 닫으면 Obsidian 이 같은 자리에 제 토글을 띄우지만, 버튼이 바뀌며 깜빡이지 않게 그것은 숨기고(테마) 이 버튼 하나로 여닫는다.
  // 기호는 Obsidian 토글의 것을 그대로 옮겨 그린다
  widgetPanelBtn(header, side, want) {
    const cls = side === "left" ? "lg-wg-ptgl-l" : "lg-wg-ptgl-r";
    const had = header.querySelector(`:scope > .${cls}`);
    if (!want || had) {
      if (!want && had) had.remove();
      return;
    }
    const ws = this.app.workspace;
    const split = side === "left" ? ws.leftSplit : ws.rightSplit;
    const label = side === "left" ? tr("\uC67C\uCABD \uD328\uB110 \uC5F4\uAE30\xB7\uB2EB\uAE30", "Toggle left sidebar") : tr("\uC624\uB978\uCABD \uD328\uB110 \uC5F4\uAE30\xB7\uB2EB\uAE30", "Toggle right sidebar");
    const btn = this.makeButton("lg-panel-toggle", side === "left" ? "panel-left" : "panel-right", label, () => split.collapsed ? split.expand() : split.collapse());
    btn.classList.add("lg-wg-ptgl", cls);
    if (side === "left") btn.classList.add("lg-panel-toggle-left");
    const svg = header.ownerDocument.querySelector(`.sidebar-toggle-button.mod-${side} svg`);
    const own = btn.querySelector("svg");
    if (svg && own) own.replaceWith(svg.cloneNode(true));
    if (side === "left") {
      const band = header.querySelector(":scope > .lg-drag-band");
      if (band) band.after(btn);
      else header.prepend(btn);
    } else header.appendChild(btn);
  },
  // 위젯 방식에서 창 제어 알약(오른쪽 위)을 그 아래 툴바 알약과 같은 바탕으로 (사용자 요청): 오른쪽 끝 툴바가 폴더 색으로 칠해져 있으면
  // 그 알약 채움 바탕(--lg-folder-fill)을 옮겨 단다(테마 .lg-wg-wc, --lg-wc-bg). 창 제어 알약은 편집창 밖 요소라 변수를 물려받지 못한다
  widgetWc() {
    const wc = document.querySelector(".titlebar-button-container.mod-right");
    if (!wc) return;
    const rootEl = this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl;
    const tabs = rootEl ? rootEl.querySelector(".workspace-tabs.lg-wg-full, .workspace-tabs.lg-wg-fr, .workspace-tabs.lg-wg-xr") : null;
    const bg = document.body.classList.contains("lg-wg-bar") && tabs && tabs.classList.contains("lg-folder-tinted") ? tabs.style.getPropertyValue("--lg-folder-fill") : "";
    wc.classList.toggle("lg-wg-wc", !!bg);
    if (bg) {
      if (wc.style.getPropertyValue("--lg-wc-bg") !== bg) wc.style.setProperty("--lg-wc-bg", bg);
    } else wc.style.removeProperty("--lg-wc-bg");
  },
  // 탭 끌기(Obsidian 탭은 브라우저 끌어 놓기를 쓴다): 끄는 동안에는 마우스 이동이 오지 않아 탭 줄이 반응 없음으로 접혔다 (사용자 지적).
  // 끄는 동안은 접지 않고, 끈 채 조절 표시 근처(WG_DRAG_NEAR)에 오면 그 묶음의 탭 줄을 펼친다 (다른 패널의 탭을 옮겨 넣을 때). 끝나면 바로 접는다
  widgetDragWire() {
    if (this.wgDragWired) return;
    this.wgDragWired = true;
    let frame = 0;
    let at = null;
    const check = () => {
      frame = 0;
      if (!at || !this.wgDragging) return;
      for (const tabsEl of els(document.querySelectorAll(".lg-tab-widget .workspace-tabs"))) {
        const dots = tabsEl.querySelector(":scope > .lg-wg-dots");
        if (!dots) continue;
        const r = dots.getBoundingClientRect();
        const near = at.x >= r.left - WG_DRAG_NEAR && at.x <= r.right + WG_DRAG_NEAR && at.y >= r.top - WG_DRAG_NEAR && at.y <= r.bottom + WG_DRAG_NEAR;
        if (near && !tabsEl.classList.contains("lg-wg-open")) this.widgetBar(tabsEl, true);
      }
    };
    this.registerDomEvent(document, "dragstart", () => {
      this.wgDragging = true;
      window.setTimeout(() => {
        if (!this.wgDragging) return;
        document.querySelectorAll(".lg-tab-widget .workspace-tabs.lg-wg-open").forEach((t) => t.classList.add("lg-wg-drag"));
      }, 0);
    });
    this.registerDomEvent(
      document,
      "dragover",
      (e) => {
        if (!this.wgDragging) return;
        at = { x: e.clientX, y: e.clientY };
        if (!frame) frame = window.requestAnimationFrame(check);
      },
      { passive: true }
    );
    const end = () => {
      if (!this.wgDragging) return;
      this.wgDragging = false;
      at = null;
      document.querySelectorAll(".lg-tab-widget .workspace-tabs.lg-wg-drag").forEach((t) => t.classList.remove("lg-wg-drag"));
      document.querySelectorAll(".lg-tab-widget .workspace-tabs.lg-wg-open").forEach((t) => this.widgetBar(t, false));
    };
    this.registerDomEvent(document, "dragend", end);
    this.registerDomEvent(document, "drop", () => window.setTimeout(end, 0));
  },
  // 탭 묶음을 맞춘다 (renderNavRow 가 부른다): 탭 이름·조절 표시를 고치고, 고른 탭이 바뀌었으면 카드를 넘긴다
  widgetSync(tabsEl, leaf) {
    if (!tabsEl.closest(".lg-tab-widget")) {
      tabsEl.lgWgLeaf = null;
      return;
    }
    const group = leaf && leaf.parent && "children" in leaf.parent ? leaf.parent.children : null;
    this.widgetTitle(tabsEl, leaf);
    this.widgetDots(tabsEl, group, leaf);
    if (!tabsEl.lgWgRo) {
      let lastH = -1;
      const ro = new ResizeObserver(() => {
        const h = tabsEl.clientHeight;
        if (h === lastH) return;
        lastH = h;
        if (!this.unloaded && tabsEl.closest(".lg-tab-widget")) this.widgetTitle(tabsEl, this.activeLeafOf(tabsEl));
      });
      ro.observe(tabsEl);
      tabsEl.lgWgRo = ro;
      this.register(() => ro.disconnect());
    }
    const prev = tabsEl.lgWgLeaf;
    tabsEl.lgWgLeaf = leaf;
    const stepped = tabsEl.lgWgDir;
    tabsEl.lgWgDir = 0;
    if (prev && leaf && prev !== leaf && !stepped && tabsEl.classList.contains("lg-wg-open")) {
      window.clearTimeout(tabsEl.lgWgCloseTimer);
      tabsEl.lgWgCloseTimer = window.setTimeout(() => this.widgetBar(tabsEl, false), WG_BAR_CLOSE_MS);
    }
    if (!prev || !leaf || prev === leaf || !group) return;
    const from = group.indexOf(prev);
    const to = group.indexOf(leaf);
    if (from < 0 || to < 0 || !tabsEl.offsetParent) return;
    this.widgetFlip(tabsEl, prev, leaf, stepped || (to > from ? 1 : -1));
  },
  // 버튼 줄 밑 왼쪽에 지금 탭 이름 (강조색, 사용자 요청)
  widgetTitle(tabsEl, leaf) {
    const header = tabsEl.querySelector(":scope > .workspace-tab-header-container");
    if (!header) return;
    let t = header.querySelector(":scope > .lg-wg-title");
    if (!t) t = header.createDiv({ cls: ["lg-wg-title", INJECTED] });
    let text = t.querySelector(":scope > span");
    if (!text) {
      t.empty();
      text = t.createSpan();
    }
    const name = leaf ? leaf.getDisplayText() : "";
    if (text.textContent !== name) text.setText(name);
    if (!laidOut(header)) return;
    const frame = tabsEl.querySelector(":scope > .workspace-tab-container");
    const short = !!frame && frame.clientHeight < WG_SHORT_H;
    tabsEl.classList.toggle("lg-wg-short", short);
    if (short) {
      tabsEl.classList.toggle("lg-wg-title-up", !!name);
      this.widgetLeafUp(leaf, !!name);
      return;
    }
    const room = t.offsetLeft + text.offsetLeft + text.offsetWidth + 8;
    const leftOf = (el) => {
      let x = 0;
      let e = el;
      while (e && e !== header) {
        x += e.offsetLeft;
        e = e.offsetParent;
      }
      return e === header ? x : Infinity;
    };
    const busy = els(header.querySelectorAll(".lg-nav-btn:not(.lg-nav-leaving), .lg-panel-toggle, .lg-nav-more:not(.lg-nav-more-off), .sidebar-toggle-button")).some(
      (b) => b.offsetWidth > 0 && b.getClientRects().length > 0 && leftOf(b) < room
    );
    tabsEl.classList.toggle("lg-wg-title-up", !busy && !!name);
    this.widgetLeafUp(leaf, !busy && !!name);
  },
  // 내용 위 여백(--header-height)은 보기마다 제 이름 자리로 정한다 (테마 .lg-wg-leaf-up·.lg-wg-leaf-down). 묶음의 이름 자리(.lg-wg-title-up)는 지금 보기를 따라
  // 바뀌어, 숨은 보기의 위 여백도 같이 바뀌었다: 버튼 없는 보기로 갔다 오면 개요가 줄어든 여백으로 먼저 보여 스크롤이 당겨졌고, 버튼 뒤에 비치던 내용이 내려가 있었다
  // (사용자 지적, 측정: 개요 위 여백 80 → 47px, 스크롤 60 → 51). 숨은 보기는 마지막 값을 그대로 지닌다
  widgetLeafUp(leaf, up) {
    const el = leaf && leaf.containerEl;
    if (!el) return;
    if (el.classList.contains("lg-wg-leaf-up") !== up) el.classList.toggle("lg-wg-leaf-up", up);
    if (el.classList.contains("lg-wg-leaf-down") === up) el.classList.toggle("lg-wg-leaf-down", !up);
  },
  // 조절 표시: 세로로 [︿] 점들 [﹀]. 점은 탭마다 하나, 고른 탭은 흰 점. 화살표는 이전·다음 탭으로, 점을 누르면 탭 줄을 띄운다.
  // 탭 줄이 떠 있는 동안에는 점을 숨기고 표시가 우리 알약으로 탭 줄 길이만큼 커져 위아래에 화살표만 남는다
  widgetDots(tabsEl, group, leaf) {
    let dots = tabsEl.querySelector(":scope > .lg-wg-dots");
    if (!dots) {
      dots = tabsEl.createDiv({ cls: ["lg-wg-dots", INJECTED] });
      const prev = dots.createDiv({ cls: ["lg-wg-arrow", "lg-wg-prev"] });
      (0, import_obsidian17.setIcon)(prev, "chevron-up");
      dots.createDiv({ cls: "lg-wg-pips" });
      const next = dots.createDiv({ cls: ["lg-wg-arrow", "lg-wg-next"] });
      (0, import_obsidian17.setIcon)(next, "chevron-down");
      dots.addEventListener("pointerdown", (e) => e.stopPropagation());
      dots.addEventListener("wheel", (e) => this.widgetWheel(tabsEl, e), { passive: false });
      const inner = tabsEl.querySelector(":scope > .workspace-tab-header-container > .workspace-tab-header-container-inner");
      if (inner)
        this.registerDomEvent(inner, "wheel", (e) => {
          if (tabsEl.classList.contains("lg-wg-open") && tabsEl.closest(".lg-tab-widget")) this.widgetWheel(tabsEl, e);
        }, { passive: false });
      dots.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const arrow = isEl(e.target) ? e.target.closest(".lg-wg-arrow") : null;
        if (arrow) {
          this.widgetStep(tabsEl, arrow.classList.contains("lg-wg-next") ? 1 : -1);
          this.widgetIdle(tabsEl);
        } else if (!tabsEl.classList.contains("lg-wg-open")) this.widgetBar(tabsEl, true);
      });
    }
    const pips = dots.querySelector(":scope > .lg-wg-pips");
    if (!pips) return;
    const n = group ? group.length : 0;
    let at = group && leaf ? group.indexOf(leaf) : -1;
    const p = tabsEl.lgWgWheel ? tabsEl.lgWgWheel.pending : 0;
    if (p && n && at >= 0) at = ((at + p) % n + n) % n;
    while (pips.childElementCount < n) pips.createDiv({ cls: "lg-wg-pip" });
    while (pips.childElementCount > n && pips.lastElementChild) pips.lastElementChild.remove();
    els(pips.children).forEach((p2, i) => p2.classList.toggle("is-active", i === at));
    if (dots.style.getPropertyValue("--lg-wg-n") !== String(n)) dots.setCssProps({ "--lg-wg-n": String(n) });
  },
  // 조절 표시(접힌 점·펼친 알약·탭 줄)에서 휠을 돌리면 이전·다음 탭으로 넘긴다 (사용자 요청). 아래로 돌리면 다음 탭.
  // 돌리는 동안은 넘기지 않고 칸 수만 모아 조절 표시에 갈 곳을 바로 보여 주고(widgetPreview), 휠이 멈추면 그 탭으로 한 번에 넘긴다
  // (사용자 요청: 드르륵 돌려도 한 칸씩만 넘어가거나, 한 번 넘어갔다가 다시 넘어가지 않게)
  widgetWheel(tabsEl, e) {
    e.preventDefault();
    e.stopPropagation();
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    const w = tabsEl.lgWgWheel || (tabsEl.lgWgWheel = { acc: 0, pending: 0, timer: 0 });
    if (Math.sign(d) !== Math.sign(w.acc)) w.acc = 0;
    w.acc += e.deltaMode === 1 ? d * 16 : d;
    let n = 0;
    while (Math.abs(w.acc) >= WG_WHEEL_STEP) {
      const s = Math.sign(w.acc);
      n += s;
      w.acc -= s * WG_WHEEL_STEP;
    }
    if (n) {
      w.pending += n;
      this.widgetPreview(tabsEl, w.pending);
    }
    window.clearTimeout(w.timer);
    w.timer = window.setTimeout(() => {
      w.timer = 0;
      w.acc = 0;
      const p = w.pending;
      w.pending = 0;
      this.widgetPreview(tabsEl, 0);
      if (p) this.widgetStep(tabsEl, p);
    }, WG_WHEEL_IDLE_MS);
    this.widgetIdle(tabsEl);
  },
  // 휠로 갈 곳(지금 탭에서 p 칸, 끝에서 한 바퀴)을 조절 표시에 미리 보여 준다: 접힌 점은 그 점을 흰 점으로, 펼친 탭 줄은 그 탭을 고른 탭처럼
  // (.lg-wg-pick, 고른 탭 하이라이트는 그동안 끈다 .lg-wg-picking). p 가 0 이면 원래대로
  widgetPreview(tabsEl, p) {
    const leaf = this.activeLeafOf(tabsEl);
    const group = leaf && leaf.parent && "children" in leaf.parent ? leaf.parent.children : null;
    if (!leaf || !group) return;
    const n = group.length;
    const cur = group.indexOf(leaf);
    const to = p ? ((cur + p) % n + n) % n : cur;
    const pips = tabsEl.querySelector(":scope > .lg-wg-dots > .lg-wg-pips");
    if (pips) els(pips.children).forEach((el, i) => el.classList.toggle("is-active", i === to));
    const heads = els(tabsEl.querySelectorAll(":scope > .workspace-tab-header-container > .workspace-tab-header-container-inner > .workspace-tab-header"));
    heads.forEach((h, i) => h.classList.toggle("lg-wg-pick", !!p && i === to && to !== cur));
    tabsEl.classList.toggle("lg-wg-picking", !!p && to !== cur);
  },
  // 이전·다음 탭으로
  widgetStep(tabsEl, d) {
    const leaf = this.activeLeafOf(tabsEl);
    const group = leaf && leaf.parent && "children" in leaf.parent ? leaf.parent.children : null;
    if (!leaf || !group) return;
    const n = group.length;
    const next = group[((group.indexOf(leaf) + d) % n + n) % n];
    if (!next || next === leaf) return;
    tabsEl.lgWgDir = Math.sign(d);
    this.app.workspace.setActiveLeaf(next, { focus: true });
    window.setTimeout(() => tabsEl.lgWgDir = 0, 0);
  },
  // 탭 줄이 떠 있는 동안 마우스가 조절 표시·탭 줄 위에 있으면 두고, 벗어나면 조금 뒤 접는다
  widgetHover(split, e) {
    for (const dots of els(split.querySelectorAll(".workspace-tabs > .lg-wg-dots"))) {
      let near = false;
      if (e) {
        const r = dots.getBoundingClientRect();
        near = e.clientX >= r.left - WG_ARROW_NEAR && e.clientX <= r.right + WG_ARROW_NEAR && e.clientY >= r.top - WG_ARROW_NEAR && e.clientY <= r.bottom + WG_ARROW_NEAR;
      }
      if (dots.classList.contains("lg-wg-near") !== near) dots.classList.toggle("lg-wg-near", near);
    }
    for (const tabsEl of els(split.querySelectorAll(".workspace-tabs.lg-wg-open"))) {
      const dots = tabsEl.querySelector(":scope > .lg-wg-dots");
      const inner = tabsEl.querySelector(":scope > .workspace-tab-header-container > .workspace-tab-header-container-inner");
      const over = !!e && isEl(e.target) && [dots, inner].some((x) => !!x && x.contains(e.target));
      if (over) this.widgetIdle(tabsEl);
      else {
        window.clearTimeout(tabsEl.lgWgCloseTimer);
        tabsEl.lgWgCloseTimer = window.setTimeout(() => this.widgetBar(tabsEl, false), WG_BAR_CLOSE_MS);
      }
    }
  },
  // 탭 줄을 띄운 채 마우스가 그 둘레에 있으면 접기를 미룬다. 아무 반응이 없으면 WG_BAR_IDLE_MS 뒤 접는다
  widgetIdle(tabsEl) {
    if (!tabsEl.classList.contains("lg-wg-open")) return;
    window.clearTimeout(tabsEl.lgWgCloseTimer);
    tabsEl.lgWgCloseTimer = window.setTimeout(() => this.widgetBar(tabsEl, false), WG_BAR_IDLE_MS);
  },
  // 기호만 있는 세로 탭 줄을 조절 표시 자리에 띄운다(open). 표시는 우리 알약으로 탭 줄 길이만큼 커지고, 탭 줄은 커지며 나타나 작아지며 사라진다.
  // 탭 줄 자리는 틀 높이 가운데(테마 --lg-wg-h), 알약 길이는 탭 줄 길이(--lg-wg-bh)로 잡는다
  widgetBar(tabsEl, open) {
    window.clearTimeout(tabsEl.lgWgCloseTimer);
    const inner = tabsEl.querySelector(":scope > .workspace-tab-header-container > .workspace-tab-header-container-inner");
    const dots = tabsEl.querySelector(":scope > .lg-wg-dots");
    const was = tabsEl.classList.contains("lg-wg-open");
    const closing = tabsEl.lgWgCloseAnims;
    if (closing) {
      tabsEl.lgWgCloseAnims = null;
      closing.forEach((a) => a.cancel());
    }
    if (!open) {
      if (!was || this.wgDragging) return;
      if (document.querySelector(".menu:not(.lg-menu-ghost)")) {
        tabsEl.lgWgCloseTimer = window.setTimeout(() => this.widgetBar(tabsEl, false), WG_BAR_CLOSE_MS);
        return;
      }
      const close = () => {
        tabsEl.classList.remove("lg-wg-open", "lg-wg-drag");
        this.widgetBarMark(tabsEl);
        if (dots) {
          dots.style.removeProperty("--lg-wg-bh");
          wgShow(dots);
        }
      };
      const anims = [inner, dots].filter((x) => !!x).flatMap((x) => wgHide(x));
      if (!anims.length) return close();
      tabsEl.lgWgCloseAnims = anims;
      anims[0].onfinish = () => {
        if (tabsEl.lgWgCloseAnims !== anims) return;
        tabsEl.lgWgCloseAnims = null;
        close();
        anims.forEach((a) => a.cancel());
      };
      return;
    }
    tabsEl.setCssProps({ "--lg-wg-h": `${tabsEl.clientHeight}px` });
    tabsEl.classList.add("lg-wg-open");
    this.widgetBarMark(tabsEl);
    tabsEl.classList.toggle("lg-wg-drag", !!this.wgDragging);
    if (inner) {
      if (dots) dots.setCssProps({ "--lg-wg-bh": `${inner.offsetWidth}px` });
      for (const x of [inner, dots]) if (x) wgShow(x);
    }
    this.widgetIdle(tabsEl);
  },
  // 탭 줄을 띄운 동안 패널 폭 조절 손잡이를 끈다 (테마 .lg-wg-bar-open): 펼친 알약이 패널 끝 너머로 넘쳐, 알약 끝의 탭·화살표를 누르려다
  // 패널 폭 조절이 잡혔다 (사용자 지적). 패널 안 묶음 중 하나라도 펼쳐 있으면 켠다
  widgetBarMark(tabsEl) {
    const split = tabsEl.closest(".mod-left-split, .mod-right-split");
    if (!split) return;
    const on = !!split.querySelector(".workspace-tabs.lg-wg-open");
    if (split.classList.contains("lg-wg-bar-open") !== on) split.classList.toggle("lg-wg-bar-open", on);
  },
  // 카드 넘기기: 유리 틀(내용 칸)은 그대로 두고 그 안에서 옛 보기·새 보기를 각자 카드로 그려(.lg-wg-card) 틀에 가려진 채 옮긴다.
  // 이동은 처음부터 끝까지 이어지고, 옛 카드는 처음에 재빨리 작아져 밀려 나가고 새 카드는 그 바로 뒤를 작은 채 따라와 커지면서 틀을 채운다.
  // Obsidian 이 숨긴 옛 보기(display: none)를 움직이는 동안만 다시 보이게 하고, 끝나면 그때도 고른 탭이 아니면 다시 숨긴다
  widgetFlip(tabsEl, from, to, dir) {
    if (tabsEl.lgWgEnd) tabsEl.lgWgEnd();
    const cont = tabsEl.querySelector(":scope > .workspace-tab-container");
    const oldEl = from.containerEl;
    const newEl2 = to.containerEl;
    if (!cont || !oldEl || !newEl2 || oldEl.parentElement !== cont || newEl2.parentElement !== cont) return;
    const h = cont.clientHeight;
    const dyIn = h * WG_SCALE + WG_GAP;
    const dyOut = h * (1 + WG_SCALE) / 2 + WG_GAP;
    const hidden = oldEl.style.display === "none";
    oldEl.style.removeProperty("display");
    oldEl.classList.add("lg-wg-card", "lg-wg-old");
    newEl2.classList.add("lg-wg-card");
    const out = -dir * dyOut;
    const opt = { duration: WG_MS, delay: WG_DELAY_MS, fill: "both" };
    const s = String(WG_SCALE);
    const anims = [
      oldEl.animate([{ translate: "0 0" }, { translate: `0 ${out}px` }], { ...opt, easing: WG_EASE }),
      oldEl.animate([{ scale: "1", easing: EASE.settle }, { scale: s, offset: WG_SHRINK }, { scale: s }], opt),
      newEl2.animate([{ translate: `0 ${dir * dyIn}px` }, { translate: "0 0" }], { ...opt, easing: WG_EASE }),
      newEl2.animate([{ scale: s }, { scale: s, offset: WG_GROW, easing: EASE.settle }, { scale: "1" }], opt)
    ];
    let ended = false;
    this.panelBusyUntil = Math.max(this.panelBusyUntil || 0, window.performance.now() + WG_DELAY_MS + WG_MS + 50);
    let follow = 0;
    const sugg = () => {
      const host = newEl2.querySelector(".lg-sugg-host");
      if (host && host.lgSuggPlace) host.lgSuggPlace();
    };
    const suggOpen = () => !!document.querySelector(".suggestion-container.mod-search-suggestion");
    const tick = () => {
      if (suggOpen()) sugg();
      follow = window.requestAnimationFrame(tick);
    };
    follow = window.requestAnimationFrame(tick);
    if (suggOpen()) document.body.classList.add("lg-wg-flip");
    const end = () => {
      if (ended) return;
      ended = true;
      window.cancelAnimationFrame(follow);
      anims.forEach((a) => a.cancel());
      oldEl.classList.remove("lg-wg-card", "lg-wg-old");
      newEl2.classList.remove("lg-wg-card");
      if (hidden && !(from.tabHeaderEl && from.tabHeaderEl.classList.contains("is-active"))) oldEl.setCssProps({ display: "none" });
      newEl2.querySelectorAll(".nav-files-container").forEach((list) => this.applyStripes(list));
      sugg();
      if (!document.querySelector(".lg-wg-card") && document.body.classList.contains("lg-wg-flip")) document.body.classList.remove("lg-wg-flip");
      if (tabsEl.lgWgEnd === end) tabsEl.lgWgEnd = null;
    };
    tabsEl.lgWgEnd = end;
    anims[3].onfinish = end;
    window.setTimeout(end, WG_DELAY_MS + WG_MS + 200);
  }
};

// src/drawer-split.ts
var import_obsidian18 = require("obsidian");
var drawerSplitMethods = {
  drawerSplitOn() {
    return import_obsidian18.Platform.isTablet;
  },
  // 서랍 ··· 메뉴에 아래 칸 고르기를 단다 (sidebar setupDrawerMore 가 부른다)
  drawerSplitMenu(menu, drawer, side) {
    if (!this.drawerSplitOn()) return;
    const d = drawer;
    const cur = d.children[d.currentTab || 0];
    const pinned = this.settings.drawerBottom[side] || "";
    const others = d.children.filter((l) => l !== cur);
    if (!others.length) return;
    menu.addSeparator();
    menu.addItem((item) => {
      item.setTitle(tr("\uC544\uB798 \uCE78\uC5D0 \uD568\uAED8 \uBCF4\uAE30", "Show below")).setIcon("rows-2");
      const sub = item.setSubmenu();
      for (const l of others) {
        const type = l.view.getViewType();
        sub.addItem(
          (si) => si.setTitle(l.getDisplayText()).setIcon(l.view.getIcon()).setChecked(type === pinned).onClick(() => this.drawerSplitSet(drawer, side, type === pinned ? "" : type))
        );
      }
      if (pinned) sub.addItem((si) => si.setTitle(tr("\uB098\uB204\uC9C0 \uC54A\uAE30", "No split")).setIcon("square").onClick(() => this.drawerSplitSet(drawer, side, "")));
    });
  },
  drawerSplitSet(drawer, side, type) {
    this.settings.drawerBottom = { ...this.settings.drawerBottom, [side]: type };
    void this.saveSettings();
    this.drawerSplitSync(drawer, side);
  },
  // 서랍마다 한 번: 위 칸 보기가 바뀌면(고른 칸 교체) 아래 칸을 다시 맞춘다
  drawerSplitWire(drawer, side) {
    const c = drawer && drawer.containerEl;
    const content = c && c.querySelector(".workspace-drawer-active-tab-content");
    if (!drawer || !c || !content || c.lgDsplitWired) return;
    c.lgDsplitWired = true;
    const obs = new MutationObserver(() => !this.unloaded && this.drawerSplitSync(drawer, side));
    obs.observe(content, { childList: true });
    this.observers.push(obs);
    this.register(() => {
      c.lgDsplitWired = false;
      const slot = c.querySelector(".lg-dsplit");
      if (slot) {
        slot.querySelectorAll(":scope > .workspace-leaf").forEach((l) => l.remove());
        slot.remove();
      }
      c.classList.remove("lg-dsplit-on");
    });
    this.drawerSplitSync(drawer, side);
  },
  drawerSplitSync(drawer, side) {
    const d = drawer;
    const c = d.containerEl;
    const box = c.querySelector(".workspace-drawer-tab-container");
    if (!box) return;
    const type = this.drawerSplitOn() ? this.settings.drawerBottom[side] || "" : "";
    const cur = d.children[d.currentTab || 0];
    const leaf = type ? d.children.find((l) => l.view.getViewType() === type) || null : null;
    const show = !!leaf && leaf !== cur;
    let slot = box.querySelector(":scope > .lg-dsplit");
    if (!show) {
      if (slot) {
        slot.querySelectorAll(":scope > .workspace-leaf").forEach((l) => {
          if (!cur || l !== cur.containerEl) l.remove();
        });
      }
      c.classList.toggle("lg-dsplit-on", false);
      return;
    }
    if (!slot) {
      slot = box.createDiv({ cls: ["lg-dsplit", INJECTED] });
      slot.createDiv({ cls: "lg-dsplit-title" });
    }
    const title = slot.querySelector(":scope > .lg-dsplit-title");
    if (title && title.textContent !== leaf.getDisplayText()) title.setText(leaf.getDisplayText());
    slot.querySelectorAll(":scope > .workspace-leaf").forEach((l) => l !== leaf.containerEl && l.remove());
    if (leaf.containerEl.parentElement !== slot) slot.appendChild(leaf.containerEl);
    c.classList.toggle("lg-dsplit-on", true);
    void leaf.loadIfDeferred();
    window.requestAnimationFrame(() => {
      if (!this.unloaded && leaf.containerEl.parentElement === slot) leaf.onResize();
    });
  }
};

// src/phone-row-menu.ts
var import_obsidian19 = require("obsidian");
var EDGE = 8;
var PLATE_PAD = 4;
var SPARE = 40;
var RISE = 32;
var SUB_SCALE = 0.94;
var LIFT_SCALE = 1.02;
var PULL_SLOP = 6;
var PULL_MAX = 24;
var PULL_MOVE = 0.35;
var PULL_MOVE_WALL = 0.13;
var GLIDE = "cubic-bezier(0.22, 1, 0.36, 1)";
var CLOSE_MS = 300;
var glideMs = (dist) => 380 + Math.min(100, Math.abs(dist) * 0.25);
var unfold = (el, dy) => el.animate(
  [
    { opacity: 0, transform: `translateY(${dy.toFixed(1)}px) scale(0.3)` },
    { offset: 0.35, opacity: 1 },
    { opacity: 1, transform: "translateY(0) scale(1)" }
  ],
  { duration: glideMs(dy), easing: GLIDE, fill: "backwards" }
);
var rubber = (d) => Math.sign(d) * PULL_MAX * (1 - 1 / (1 + Math.abs(d) * 0.4 / PULL_MAX));
var popup = (menu, cls) => {
  if (typeof menu.setSheetOnPhone !== "function" || !menu.dom) return false;
  menu.setSheetOnPhone(false);
  menu.dom.setAttribute("role", "menu");
  menu.dom.classList.add(cls);
  return true;
};
var subMenus = (menu) => (menu.items || []).map((it) => it instanceof import_obsidian19.MenuItem ? it.submenu : null).filter((s) => !!s);
var phoneRowMenuMethods = {
  phoneRowMenus() {
    if (!import_obsidian19.Platform.isPhone) return;
    const mark = (menu, source) => {
      if (source !== "file-explorer-context-menu" || document.body.classList.contains("has-native-chrome")) return;
      if (popup(menu, "lg-row-menu")) this.rowMenu = menu;
    };
    this.registerEvent(this.app.workspace.on("file-menu", (menu, _file, source) => mark(menu, source)));
    this.registerEvent(this.app.workspace.on("files-menu", (menu, _files, source) => mark(menu, source)));
    this.registerEvent(this.app.workspace.on("leaf-menu", (menu, leaf) => {
      if (document.body.classList.contains("has-native-chrome") || !leaf.view.containerEl.closest(".workspace-drawer")) return;
      const section = (it) => it.section;
      if ((menu.items || []).some((it) => section(it) === "title")) return;
      if (!popup(menu, "lg-more-menu")) return;
      this.rowMenu = menu;
      menu.items = (menu.items || []).filter((it) => section(it) !== "close");
    }));
  },
  // 지금 보기의 추가 옵션이 비어 있으면(나가는 링크 등) 서랍 ··· 버튼을 숨긴다 (사용자 요청, 테마 .lg-no-more).
  // Obsidian 이 메뉴를 열 때와 같은 순서로 화면에 띄우지 않는 메뉴를 채워 세어 본다. 항목이 있던 보기는 다시 세지 않는다
  // (빈 보기는 늦게 채워질 수 있어 서랍 내용이 바뀔 때마다 다시 센다. 측정: 빈 보기 약 0.1ms)
  phoneMoreSync(drawer) {
    const d = drawer;
    if (!import_obsidian19.Platform.isPhone || !d.containerEl.querySelector(PHONE_MORE)) return;
    const leaf = d.children[d.currentTab || 0];
    if (!leaf || leaf.isDeferred || d.lgMoreView === leaf.view) return;
    const open = this.rowMenu;
    const probe = new import_obsidian19.Menu();
    try {
      leaf.view.onPaneMenu(probe, "more-options");
      this.app.workspace.trigger("leaf-menu", probe, leaf);
    } catch (err) {
      console.error("[glass-shelf] more", err);
      return;
    } finally {
      this.rowMenu = open;
    }
    const some = !probe.items || probe.items.length > 0;
    d.lgMoreView = some ? leaf.view : null;
    d.containerEl.classList.toggle("lg-no-more", !some);
  },
  // 하위 메뉴도 시트가 아니라 떠 있는 메뉴로
  phoneSubs(el) {
    const owner = this.rowMenu;
    if (owner && owner.dom === el) for (const sub of subMenus(owner)) popup(sub, "lg-row-submenu");
  },
  // 메뉴가 붙은 직후(그리기 전) 줄을 띄우고 메뉴를 그 밑에 편다
  phoneRowMenu(el, press) {
    const doc = el.ownerDocument;
    const win = doc.defaultView || window;
    this.phoneSubs(el);
    const row = doc.querySelector(".nav-files-container .tree-item-self.has-active-menu");
    if (!row) return;
    const grown = parseFloat(win.getComputedStyle(row).scale) || 1;
    const r = unscaled(row.getBoundingClientRect(), grown);
    const plateH = r.height + PLATE_PAD * 2;
    const bodyCs = win.getComputedStyle(doc.body);
    const inset = (side) => Math.max(EDGE, parseFloat(bodyCs.getPropertyValue(`--safe-area-inset-${side}`)) || 0);
    const floor = win.innerHeight - inset("bottom");
    const ceil = inset("top");
    el.style.removeProperty("max-height");
    const W = el.offsetWidth;
    const want = el.offsetHeight + 1;
    const left = (win.innerWidth - W) / 2;
    const from = r.top - PLATE_PAD;
    const down = floor - want - MENU_DROP - plateH - RISE;
    const up = from > down + RISE && from + plateH / 2 > win.innerHeight / 2;
    let to = from;
    if (up) {
      to = Math.max(from, Math.min(floor - plateH, win.innerHeight / 3 + want + MENU_DROP));
    } else if (from > down + RISE) {
      to = Math.min(from, Math.max(win.innerHeight / 3 - plateH / 2 - RISE, down));
      const over = to - down - RISE;
      if (over > 0 && over < SPARE) to = down + RISE;
    }
    const room = up ? to - MENU_DROP - ceil : floor - to - plateH - MENU_DROP;
    const top = up ? to - MENU_DROP - Math.min(want, room) : to + plateH + MENU_DROP;
    el.setCssStyles({ left: `${left}px`, top: `${top}px`, maxHeight: `${room}px`, width: `${W}px` });
    el.classList.add("lg-morph-w", "lg-bottom-auto");
    this.liftRow(el, row, r, from, to, plateH, grown);
    this.softMenu(el, up);
    const ox = Math.max(0, Math.min(W, (press ? press.x : r.left + r.width / 2) - left));
    const oy = to + plateH / 2 - top;
    el.setCssStyles({ transformOrigin: `${ox.toFixed(1)}px ${oy.toFixed(1)}px` });
    el.lgOrigin = { x: left + ox, y: top + oy };
    unfold(el, from - to);
    el.classList.add("lg-menu-ready");
    this.menuHi(el);
    this.layerStill(el);
    el.lgReady = true;
  },
  // 누른 줄의 사본과 그 바탕을 띄워 from 에서 to 로 올린다. 메뉴가 닫히면(closeMenu) 원래 크기로 작아지며 제자리로 내려놓는다. grown: 누르는 동안 커진 배율
  liftRow(menu, row, r, from, to, plateH, grown) {
    const body = row.ownerDocument.body;
    const lift = body.createDiv({ cls: [INJECTED, "lg-lift"], attr: { "aria-hidden": "true" } });
    const dim = lift.createDiv("lg-lift-dim");
    const plate = lift.createDiv("lg-lift-plate");
    plate.setCssStyles({ left: `${EDGE}px`, right: `${EDGE}px`, top: `${from}px`, height: `${plateH}px` });
    const copy = row.cloneNode(true);
    copy.classList.remove("has-active-menu", "has-focus", "is-active", "is-selected", "mobile-tap");
    copy.classList.add("lg-lift-row");
    copy.style.removeProperty("margin-inline-start");
    copy.setCssStyles({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    let shell = copy;
    for (let up = row.parentElement; up && up !== body; up = up.parentElement) {
      const s = up.cloneNode(false);
      s.classList.add("lg-lift-shell");
      s.setCssStyles({ display: "contents" });
      s.append(shell);
      shell = s;
    }
    lift.append(shell);
    row.classList.add("lg-lifted");
    const move = [copy, plate];
    const y = to - from;
    const rise = { duration: glideMs(y), easing: GLIDE, fill: "both" };
    for (const m of move) m.animate([{ translate: "0 0", scale: grown }, { translate: `0 ${y}px`, scale: LIFT_SCALE }], rise);
    plate.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, fill: "both" });
    dim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: glideMs(y), easing: "ease-out", fill: "both" });
    menu.lgLift = (ghost) => {
      menu.lgLift = null;
      const back = { duration: CLOSE_MS, easing: GLIDE, fill: "forwards" };
      if (ghost) {
        ghost.animate([{ opacity: 1, transform: "none" }, { offset: 0.75, opacity: 0 }, { opacity: 0, transform: `translateY(${(-y).toFixed(1)}px) scale(0.3)` }], back).onfinish = () => ghost.remove();
      }
      for (const m of move) m.animate([{ translate: `0 ${y}px`, scale: LIFT_SCALE }, { translate: "0 0", scale: 1 }], back);
      plate.animate([{ opacity: 1 }, { offset: 0.6, opacity: 1 }, { opacity: 0 }], back);
      dim.classList.add("lg-lift-off");
      const end = dim.animate([{ opacity: 1 }, { opacity: 0 }], back);
      end.onfinish = end.oncancel = () => {
        row.classList.remove("lg-lifted");
        lift.remove();
      };
    };
  },
  // 말랑한 몸: 벽(up: 메뉴가 위로 열려 벽이 아래인지)을 두고 끈 만큼 눌리고 늘어나며 조금 따라온다. 휴대폰 터치(softMenu)와 PC 마우스(softMouse)가 같이 쓴다
  softBody(el, up) {
    let now = { sx: 1, sy: 1, x: 0, y: 0 };
    let spring = null;
    const pull = (dx, dy) => {
      const W = el.offsetWidth;
      const H = Math.max(el.offsetHeight, 160);
      const rx = rubber(dx);
      const ry = rubber(dy);
      const away = up() ? -ry : ry;
      const wide = Math.abs(rx) * 0.6;
      now = {
        sx: 1 - away * 0.4 / W + wide / W,
        sy: 1 + away / H - Math.abs(rx) * 0.5 / H,
        x: Math.sign(rx) * wide / 2 + rx * PULL_MOVE,
        y: ry * (away < 0 ? PULL_MOVE_WALL : PULL_MOVE)
      };
      el.setCssStyles({ transition: "none", transformOrigin: up() ? "50% 100%" : "50% 0", scale: `${now.sx.toFixed(4)} ${now.sy.toFixed(4)}`, translate: `${now.x.toFixed(2)}px ${now.y.toFixed(2)}px` });
    };
    const release = () => {
      const f = now;
      now = { sx: 1, sy: 1, x: 0, y: 0 };
      el.style.removeProperty("scale");
      el.style.removeProperty("translate");
      el.style.removeProperty("transition");
      if (f.sx === 1 && f.sy === 1 && !f.x && !f.y) return null;
      const N = 24;
      const frames = Array.from({ length: N + 1 }, (_, i) => {
        const t = i / N;
        const k = i === N ? 0 : Math.exp(-5.5 * t) * Math.cos(13 * t);
        return { scale: `${(1 + (f.sx - 1) * k).toFixed(4)} ${(1 + (f.sy - 1) * k).toFixed(4)}`, translate: `${(f.x * k).toFixed(2)}px ${(f.y * k).toFixed(2)}px` };
      });
      spring = el.animate(frames, { duration: 650, easing: "linear" });
      return spring;
    };
    const stop = () => {
      if (spring) spring.cancel();
      spring = null;
    };
    return { pull, release, stop };
  },
  // PC: 컴팩트 모드를 끈 메뉴를 마우스로 누른 채 끌면 휴대폰처럼 말랑하게 (사용자 요청). 벽은 메뉴가 열린 쪽(누른 자리·버튼).
  // 끌고 놓은 것은 항목 누름이 아니다. 입력 칸·끌어 옮기는 손잡이와 스크롤바에서는 하지 않는다
  softMouse(el) {
    if (el.lgSoft) return;
    el.lgSoft = true;
    let up = false;
    const { pull, release, stop } = this.softBody(el, () => up);
    el.addEventListener("mousedown", (e) => {
      const t = e.target;
      if (e.button !== 0 || !isEl(t) || this.reduceMotion() || t.closest("input, textarea, select, button, [contenteditable='true'], [draggable='true'], .slider, .checkbox-container, .bases-toolbar-menu")) return;
      const list = el.querySelector(".menu-scroll");
      if (list && t === list && e.offsetX >= list.clientWidth) return;
      stop();
      const win = el.ownerDocument.defaultView || window;
      const r = el.getBoundingClientRect();
      up = !!el.lgOrigin && el.lgOrigin.y > r.top + r.height / 2;
      const origin = el.style.transformOrigin;
      let on = false;
      const move = (m) => {
        const dx = m.clientX - e.clientX;
        const dy = m.clientY - e.clientY;
        if (!(m.buttons & 1) || !el.isConnected) return end();
        if (!on && Math.hypot(dx, dy) < PULL_SLOP) return;
        on = true;
        pull(dx, dy);
      };
      const hush = (m) => {
        if (on) m.stopPropagation();
      };
      const end = () => {
        win.removeEventListener("mousemove", move, true);
        win.removeEventListener("mouseup", end, true);
        win.removeEventListener("pointerover", hush, true);
        if (!on) return;
        const spring = release();
        if (spring) spring.onfinish = () => el.setCssStyles({ transformOrigin: origin });
        const eat = (c) => {
          c.preventDefault();
          c.stopImmediatePropagation();
        };
        win.addEventListener("click", eat, { capture: true });
        win.setTimeout(() => win.removeEventListener("click", eat, { capture: true }), 0);
      };
      win.addEventListener("mousemove", move, true);
      win.addEventListener("mouseup", end, true);
      win.addEventListener("pointerover", hush, true);
    });
  },
  // 말랑한 메뉴: 떠오른 줄을 벽이라 치고, 줄 쪽으로 밀면 위아래로 눌리며 옆으로 퍼지고, 반대로 당기면 길어지며 좁아진다.
  // 옆으로 끌면 그쪽으로 넓어지며 위아래가 줄어든다. 놓으면 출렁이며 돌아온다. 스크롤할 게 남은 방향이면 스크롤이 먼저고, 끝에 닿은 뒤부터 늘어난다.
  // 여는 애니메이션이 transform 을 쥐고 있어 scale·translate 속성으로 따로 건다
  // up: 메뉴가 줄 위로 열렸는지 (벽이 아래)
  softMenu(el, up) {
    const list = el.querySelector(".menu-scroll");
    if (!list) return;
    let start = null;
    let edge = null;
    const { pull, release: letGo, stop } = this.softBody(el, () => up);
    const more = (dy) => dy < 0 ? list.scrollTop + list.clientHeight < list.scrollHeight - 1 : list.scrollTop > 1;
    const release = () => {
      start = null;
      edge = null;
      letGo();
    };
    el.addEventListener("touchstart", (e) => {
      stop();
      const t = e.touches[0];
      start = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, mode: "" } : null;
      edge = null;
    }, { passive: true });
    el.addEventListener("touchmove", (e) => {
      if (!start) return;
      const t = e.touches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (!start.mode) {
        if (Math.hypot(dx, dy) < PULL_SLOP) return;
        start.mode = Math.abs(dy) > Math.abs(dx) && more(dy) ? "scroll" : "pull";
      }
      if (start.mode === "pull") {
        if (e.cancelable) e.preventDefault();
        pull(dx, dy);
        return;
      }
      if (edge === null) {
        if (more(dy)) return;
        edge = t.clientY;
      }
      const past = t.clientY - edge;
      if (Math.sign(past) === -Math.sign(dy)) edge = t.clientY;
      pull(0, Math.sign(past) === -Math.sign(dy) ? 0 : past);
    }, { passive: false });
    el.addEventListener("touchend", release, { passive: true });
    el.addEventListener("touchcancel", release, { passive: true });
  },
  // 하위 메뉴: 좁은 화면이라 옆에 둘 자리가 없어, 부모 메뉴 위에 좌우 가운데로 겹쳐 연다. 그동안 부모는 살짝 작아지고 어두워지며,
  // 하위 메뉴 바깥을 누르면 하위 메뉴만 닫히고 부모로 돌아온다 (사용자 요청)
  phoneRowSubmenu(el) {
    const doc = el.ownerDocument;
    const win = doc.defaultView || window;
    const parent = doc.querySelector("body > :is(.lg-row-menu, .lg-more-menu):not(.lg-menu-ghost)");
    const owner = this.rowMenu;
    if (!parent || !owner) return;
    const p = parent.getBoundingClientRect();
    const it = parent.querySelector(".menu-item.selected");
    const ir = (it || parent).getBoundingClientRect();
    const mid = it ? ir.top + ir.height / 2 : p.top + p.height / 2;
    el.style.removeProperty("max-height");
    const W = el.offsetWidth;
    const H = el.offsetHeight;
    const corner = parent.matches(".lg-more-menu");
    const mx = corner ? p.right - p.width * SUB_SCALE / 2 : p.left + p.width / 2;
    const left = Math.max(EDGE, Math.min(mx - W / 2, win.innerWidth - W - EDGE));
    const top = Math.max(EDGE, Math.min(mid - H / 2, p.bottom - H));
    el.setCssStyles({ left: `${left}px`, top: `${top}px`, transformOrigin: `50% ${(mid - top).toFixed(1)}px` });
    el.lgOrigin = { x: left + W / 2, y: mid };
    el.classList.add("lg-bottom-auto", "lg-menu-ready");
    unfold(el, 0);
    this.menuHi(el);
    this.layerStill(el);
    el.lgReady = true;
    const sub = subMenus(owner).find((s) => s.dom === el);
    const shield = createDiv({ cls: [INJECTED, "lg-sub-shield"] });
    shield.addEventListener("mousedown", (e) => e.stopPropagation());
    shield.addEventListener("click", (e) => {
      e.stopPropagation();
      if (sub) sub.hide();
    });
    doc.body.insertBefore(shield, el);
    const shade = parent.createDiv({ cls: [INJECTED, "lg-sub-shade"] });
    parent.setCssStyles({ transformOrigin: corner ? "100% 100%" : "50% 50%" });
    parent.classList.add("lg-sub-open");
    shade.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out", fill: "both" });
    el.lgLift = () => {
      el.lgLift = null;
      shield.remove();
      parent.classList.remove("lg-sub-open");
      const off = shade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" });
      off.onfinish = off.oncancel = () => shade.remove();
    };
  }
};

// src/widget-tablet.ts
var import_obsidian20 = require("obsidian");
var DWG_MS = 520;
var DWG_SCALE = 0.92;
var DWG_SWIPE = 48;
var DWG_WHEEL_STEP = 100;
var DWG_WHEEL_IDLE_MS = 180;
var widgetTabletMethods = {
  // 태블릿 서랍을 위젯으로 (core refresh 의 모바일 쪽에서 부른다)
  drawerWidget(drawer, side) {
    const c = drawer && drawer.containerEl;
    if (!drawer || !c) return;
    const on = import_obsidian20.Platform.isTablet && this.tabAnimOf(side) === "widget";
    if (c.classList.contains("lg-dwg") !== on) c.classList.toggle("lg-dwg", on);
    const box = c.querySelector(".workspace-drawer-tab-container");
    const content = c.querySelector(".workspace-drawer-active-tab-content");
    if (!box || !content) return;
    if (on) content.dataset.ignoreSwipe = "true";
    else if (content.dataset.ignoreSwipe) delete content.dataset.ignoreSwipe;
    if (!on) {
      box.querySelectorAll(".lg-dwg-dots, .lg-dwg-title").forEach((e) => e.remove());
      return;
    }
    const bar = c.ownerDocument.querySelector(".mod-root .workspace-tabs.mod-top > .workspace-tab-header-container");
    const top = bar && bar.getClientRects().length ? `${Math.round(bar.getBoundingClientRect().bottom)}px` : "";
    if (top && c.style.getPropertyValue("--lg-dwg-top") !== top) c.style.setProperty("--lg-dwg-top", top);
    if (!c.lgDwgWired) {
      c.lgDwgWired = true;
      const obs = new MutationObserver((recs) => {
        if (this.unloaded || !c.classList.contains("lg-dwg")) return;
        let gone = null;
        let came = null;
        for (const r of recs) {
          r.removedNodes.forEach((n) => {
            if (isEl(n) && n.classList.contains("workspace-leaf")) gone = n;
          });
          r.addedNodes.forEach((n) => {
            if (isEl(n) && n.classList.contains("workspace-leaf")) came = n;
          });
        }
        this.drawerWidgetSync(drawer);
        if (gone && came && gone !== came) this.drawerWidgetFlip(drawer, gone, came);
      });
      obs.observe(content, { childList: true });
      this.observers.push(obs);
      this.drawerWidgetSwipe(drawer, content);
      this.registerDomEvent(content, "wheel", (e) => {
        if (c.classList.contains("lg-dwg") && Math.abs(e.deltaX) > Math.abs(e.deltaY)) this.drawerWidgetWheel(drawer, e, e.deltaX);
      }, { passive: false });
      this.registerDomEvent(box, "wheel", (e) => {
        if (!c.classList.contains("lg-dwg") || !isEl(e.target) || !e.target.closest(".lg-dwg-dots")) return;
        this.drawerWidgetWheel(drawer, e, Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX);
      }, { passive: false });
    }
    this.drawerWidgetSync(drawer);
  },
  // 고정한 서랍(태블릿에서 서랍을 고정하면 편집창 옆에 붙는다)이 위젯이면 편집창 툴바를 그쪽 화면 끝까지 늘린다 (사용자 요청: 위젯의 핵심.
  // 데스크톱 위젯 툴바 .lg-wg-fl·.lg-wg-fr 과 같은 방식): 맨 위 줄 왼쪽·오른쪽 끝 탭 묶음에 .lg-dwg-fl·.lg-dwg-fr 을 붙이고 테마가 툴바를 화면 기준으로 고정한다.
  // 고정 여부(isPinned)·접힘(collapsed)은 Obsidian 서랍 값을 읽기만 한다
  drawerWidgetBar() {
    const ws = this.app.workspace;
    const pinned = (s) => {
      const d = s;
      return !!d && import_obsidian20.Platform.isTablet && !!d.isPinned && !d.collapsed && d.containerEl.classList.contains("lg-dwg");
    };
    const l = pinned(ws.leftSplit);
    const r = pinned(ws.rightSplit);
    const root = ws.rootSplit && ws.rootSplit.containerEl;
    if (!root) return;
    const rr = root.getBoundingClientRect();
    for (const t of els(root.querySelectorAll(".workspace-tabs.mod-top"))) {
      const b = t.getBoundingClientRect();
      const fl = l && Math.abs(b.left - rr.left) < 1;
      const fr = r && Math.abs(b.right - rr.right) < 1;
      if (t.classList.contains("lg-dwg-fl") !== fl) t.classList.toggle("lg-dwg-fl", fl);
      if (t.classList.contains("lg-dwg-fr") !== fr) t.classList.toggle("lg-dwg-fr", fr);
      const y = `${Math.round(b.top)}px`;
      if ((fl || fr) && t.style.getPropertyValue("--lg-dwg-y") !== y) t.style.setProperty("--lg-dwg-y", y);
    }
  },
  // 점(탭마다 하나, 고른 탭은 진한 점)과 틀 안 왼쪽 위 탭 이름
  drawerWidgetSync(drawer) {
    const d = drawer;
    const box = d.containerEl.querySelector(".workspace-drawer-tab-container");
    if (!box) return;
    const cur = d.currentTab || 0;
    let title = box.querySelector(":scope > .lg-dwg-title");
    if (!title) {
      title = box.createDiv({ cls: ["lg-wg-title", "lg-dwg-title", INJECTED] });
      title.createSpan();
    }
    const span = title.querySelector(":scope > span");
    const name = d.children[cur] ? d.children[cur].getDisplayText() : "";
    if (span && span.textContent !== name) span.setText(name);
    let dots = box.querySelector(":scope > .lg-dwg-dots");
    if (!dots) {
      dots = box.createDiv({ cls: ["lg-dwg-dots", INJECTED] });
      dots.addEventListener("click", (e) => {
        const pip = isEl(e.target) ? e.target.closest(".lg-wg-pip") : null;
        if (!pip || !dots) return;
        const i = els(dots.children).indexOf(pip);
        const leaf = d.children[i];
        if (leaf) void this.app.workspace.revealLeaf(leaf);
      });
    }
    const n = d.children.length;
    while (dots.childElementCount < n) dots.createDiv({ cls: "lg-wg-pip" });
    while (dots.childElementCount > n && dots.lastElementChild) dots.lastElementChild.remove();
    els(dots.children).forEach((p, i) => {
      if (p.classList.contains("is-active") !== (i === cur)) p.classList.toggle("is-active", i === cur);
    });
    dots.classList.toggle("lg-dwg-one", n < 2);
  },
  // 틀 위에서 좌우로 밀면 탭을 넘긴다. 위아래 스크롤은 브라우저에 맡긴다(테마 touch-action: pan-y).
  // 서랍을 닫는 Obsidian 의 밀기는 data-ignore-swipe 가 달린 요소 안에서 시작한 터치를 건너뛴다(Obsidian 이 마련한 표시, drawerWidget 이 단다).
  // 그대로 두면 왼쪽으로 밀 때 서랍이 따라 밀려 닫혔다(측정). 틀 밖(서랍 아래 줄·바탕)에서 밀면 원래대로 닫힌다
  drawerWidgetSwipe(drawer, content) {
    const d = drawer;
    let x0 = 0;
    let y0 = 0;
    let mode = "";
    this.registerDomEvent(content, "touchstart", (e) => {
      if (!d.containerEl.classList.contains("lg-dwg") || e.touches.length !== 1) return;
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
      mode = "";
    }, { passive: true });
    this.registerDomEvent(content, "touchmove", (e) => {
      if (!d.containerEl.classList.contains("lg-dwg") || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - x0;
      const dy = e.touches[0].clientY - y0;
      if (!mode && Math.hypot(dx, dy) > 10) mode = Math.abs(dx) > Math.abs(dy) * 1.2 ? "x" : "y";
    }, { passive: true });
    this.registerDomEvent(content, "touchend", (e) => {
      if (mode !== "x") return;
      const t = e.changedTouches[0];
      const dx = t ? t.clientX - x0 : 0;
      mode = "";
      if (Math.abs(dx) < DWG_SWIPE) return;
      const n = d.children.length;
      if (n < 2) return;
      const step = dx < 0 ? 1 : -1;
      const next = d.children[((d.currentTab || 0) + step + n) % n];
      d.containerEl.lgDwgDir = step;
      void this.app.workspace.revealLeaf(next);
    });
  },
  // 휠 양을 모아 한 칸(DWG_WHEEL_STEP)마다 넘길 칸을 세고, 멈추면(DWG_WHEEL_IDLE_MS) 그만큼 넘긴다. 아래·오른쪽으로 돌리면 다음 탭
  drawerWidgetWheel(drawer, e, delta) {
    const d = drawer;
    const c = d.containerEl;
    e.preventDefault();
    e.stopPropagation();
    const w = c.lgDwgWheel || (c.lgDwgWheel = { acc: 0, pending: 0, timer: 0 });
    if (Math.sign(delta) !== Math.sign(w.acc)) w.acc = 0;
    w.acc += e.deltaMode === 1 ? delta * 16 : delta;
    while (Math.abs(w.acc) >= DWG_WHEEL_STEP) {
      const s = Math.sign(w.acc);
      w.pending += s;
      w.acc -= s * DWG_WHEEL_STEP;
    }
    window.clearTimeout(w.timer);
    w.timer = window.setTimeout(() => {
      w.timer = 0;
      w.acc = 0;
      const p = w.pending;
      w.pending = 0;
      const n = d.children.length;
      if (!p || n < 2) return;
      const next = d.children[(((d.currentTab || 0) + p) % n + n) % n];
      c.lgDwgDir = Math.sign(p);
      void this.app.workspace.revealLeaf(next);
    }, DWG_WHEEL_IDLE_MS);
  },
  // 카드를 좌우로 넘긴다: 옛 카드는 재빨리 작아져 밀려 나가고, 새 카드는 작은 채 바로 뒤를 따라와 커지며 틀을 채운다 (데스크톱 위젯 넘기기를 가로로)
  drawerWidgetFlip(drawer, oldEl, newEl2) {
    const d = drawer;
    const content = d.containerEl.querySelector(".workspace-drawer-active-tab-content");
    if (!content || !content.offsetParent) return;
    const dir = d.containerEl.lgDwgDir || 1;
    d.containerEl.lgDwgDir = 0;
    const w = content.clientWidth;
    const dxIn = w * DWG_SCALE + 16;
    const dxOut = w * (1 + DWG_SCALE) / 2 + 16;
    oldEl.classList.add("lg-dwg-old", "lg-dwg-card");
    newEl2.classList.add("lg-dwg-card");
    content.appendChild(oldEl);
    const opt = { duration: DWG_MS, fill: "both" };
    const s = String(DWG_SCALE);
    const ease = "cubic-bezier(0.3, 0, 0.1, 1)";
    const anims = [
      oldEl.animate([{ translate: "0 0" }, { translate: `${-dir * dxOut}px 0` }], { ...opt, easing: ease }),
      oldEl.animate([{ scale: "1", easing: EASE.settle }, { scale: s, offset: 0.3 }, { scale: s }], opt),
      newEl2.animate([{ translate: `${dir * dxIn}px 0` }, { translate: "0 0" }], { ...opt, easing: ease }),
      newEl2.animate([{ scale: s }, { scale: s, offset: 0.4, easing: EASE.settle }, { scale: "1" }], opt)
    ];
    let done = false;
    const end = () => {
      if (done) return;
      done = true;
      anims.forEach((a) => a.cancel());
      oldEl.classList.remove("lg-dwg-old", "lg-dwg-card");
      newEl2.classList.remove("lg-dwg-card");
      const cur = d.children[d.currentTab || 0];
      if (!cur || cur.containerEl !== oldEl) oldEl.remove();
    };
    anims[3].onfinish = end;
    window.setTimeout(end, DWG_MS + 200);
  }
};

// src/main.ts
var Base = import_obsidian21.Plugin;
var GlassShelfCompanion = class extends Base {
  // 테마가 켜져 있는 동안의 모든 동작은 자식 Component(this.core) 하나에 묶는다. 테마가 바뀌면(켜짐·꺼짐) 그 자식만 떼고 붙인다.
  // 예전엔 플러그인이 스스로 껐다 켰는데(app.plugins 비공개 API), 그 방식은 심사 지적 대상이고 끌 때마다 옛 인스턴스가 남기는 것이 생겼다 (검토 지적).
  // 동작 코드는 모두 this.register…(registerEvent·registerDomEvent·registerInterval·addSettingTab 도 안에서 register 를 부른다)로 정리를 맡기므로,
  // 자식이 붙어 있는 동안 register 를 자식에게 넘기면 기존 코드를 그대로 두고 자식을 뗄 때 함께 정리된다
  register(cb) {
    if (this.core) this.core.register(cb);
    else super.register(cb);
  }
  async onload() {
    this.unloaded = true;
    this.registerEvent(this.app.workspace.on("css-change", () => this.syncCore()));
    await this.syncCore();
  }
};
Object.assign(GlassShelfCompanion.prototype, coreMethods, eventsMethods, eventsPressMethods, eventsMenusMethods, pressMethods, kanbanMethods, menusMethods, morphMethods, foldersMethods, sidebarMethods, tabsMethods, webMethods, vaultClearMethods, widgetMethods, drawerSplitMethods, phoneRowMenuMethods, widgetTabletMethods);
