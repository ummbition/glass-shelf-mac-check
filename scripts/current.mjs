// 지금 판 맥 확인: 창 버튼(신호등) 자리, 메뉴·베이스 뷰 설정 외곽선, 토글, 패널 비침, 밝게·어둡게, 콘솔 오류
import { writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
const OUT = process.env.OUT || "shots";
mkdirSync(OUT, { recursive: true });
const log = [];
const note = (k, v) => { log.push({ k, v }); console.log(k, JSON.stringify(v)); };
const save = () => writeFileSync(`${OUT}/log.json`, JSON.stringify(log, null, 1));
setTimeout(() => { save(); process.exit(2); }, 300000);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 90 && !target; i++) { try { const l = await (await fetch("http://127.0.0.1:9222/json")).json(); target = l.find((t) => t.type === "page" && /index\.html/.test(t.url)); } catch {} if (!target) await sleep(1000); }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const errs = [];
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.method === "Runtime.exceptionThrown") { const d = m.params.exceptionDetails; errs.push("EXC " + ((d.exception && d.exception.description) || d.text).slice(0, 500)); } if (m.method === "Runtime.consoleAPICalled" && /error|warning/.test(m.params.type)) errs.push(m.params.type + " " + m.params.args.map((a) => a.value || a.description || "").join(" ").slice(0, 400)); });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const m = await send("Runtime.evaluate", { expression: `(async () => { ${expr} })()`, awaitPromise: true, returnByValue: true }); if (m.result && m.result.exceptionDetails) return { err: m.result.exceptionDetails.exception && m.result.exceptionDetails.exception.description }; return m.result && m.result.result ? m.result.result.value : m; };
const shot = (n) => { try { execSync(`screencapture -x "${OUT}/${n}.png"`); } catch {} };
const click = async (x, y) => {
  for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) { await send("Input.dispatchMouseEvent", { type, x, y, button: type === "mouseMoved" ? "none" : "left", clickCount: 1 }); await sleep(type === "mousePressed" ? 120 : 40); }
};
const clickSel = async (sel) => { const r = await ev(`const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return null; const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2];`); if (r && !r.err) await click(r[0], r[1]); return r; };
const key = async (k, code, vk) => { await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk }); await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk }); };
const esc = () => key("Escape", "Escape", 27);
const step = async (name, fn) => { try { await fn(); } catch (e) { note(name + "-error", String(e)); } save(); };
const menuInfo = `const m = [...document.querySelectorAll(".menu:not(.lg-menu-ghost)")].pop(); if (!m) return null; const cs = getComputedStyle(m); const it = m.querySelector(".menu-item"); const r = m.getBoundingClientRect();
  return { rect: [r.left, r.top, r.width, r.height].map(Math.round), r: cs.borderTopLeftRadius, shape: cs.cornerShape, minW: cs.minWidth, itemH: it && it.offsetHeight, itemR: it && getComputedStyle(it).borderTopLeftRadius, itemShape: it && getComputedStyle(it).cornerShape, bTop: cs.borderTopColor, bLeft: cs.borderLeftColor, bg: cs.backgroundImage.slice(0, 90), cls: m.className, items: [...m.querySelectorAll(".menu-item-title")].map((e) => e.textContent) };`;

await send("Runtime.enable");
for (let i = 0; i < 60; i++) { if (await ev(`return !!(window.app && app.workspace && app.workspace.layoutReady)`) === true) break; await sleep(1000); }
await sleep(1500);
await ev(`for (const b of document.querySelectorAll(".modal-container button")) if (/Trust author/i.test(b.textContent)) b.click();`);
await sleep(1500);
await step("setup", async () => {
  note("setup", await ev(`if (app.plugins.setEnable) await app.plugins.setEnable(true); if (!app.plugins.plugins["glass-shelf"]) await app.plugins.enablePluginAndSave("glass-shelf"); app.customCss.setTheme("Glass Shelf"); app.setting.close(); const nat0 = app.vault.getConfig("nativeMenus"); app.vault.setConfig("nativeMenus", false); const wv = app.internalPlugins.getPluginById("webviewer"); if (wv && !wv.enabled) await wv.enable();
    await app.workspace.openLinkText("시험", "", false); await new Promise((r) => setTimeout(r, 1500));
    const pl = app.plugins.plugins["glass-shelf"];
    return { cls: document.body.className, ver: pl && pl.manifest.version, rm: pl && pl.settings.reduceMotion, native0: nat0, native: app.vault.getConfig("nativeMenus"), wv: !!(wv && wv.enabled) };`));
  await sleep(1500); shot("00-start");
});

await step("window", async () => {
  await ev(`const w = require("electron").remote.getCurrentWindow(); if (w.isFullScreen()) w.setFullScreen(false); const d = require("electron").remote.screen.getPrimaryDisplay().workArea; w.setBounds({ x: d.x + 120, y: d.y + 40, width: d.width - 160, height: d.height - 80 }); w.show(); w.focus(); require("electron").remote.app.focus({ steal: true }); app.workspace.leftSplit.expand(); app.workspace.rightSplit.expand();`);
  await sleep(2000);
  note("window", await ev(`const R = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round); }; const w = require("electron").remote.getCurrentWindow();
    return { app: navigator.userAgent.match(/obsidian[/][0-9.]+/), traffic: w.getWindowButtonPosition && w.getWindowButtonPosition(), wcBtns: document.querySelectorAll(".titlebar-button-container.mod-right .titlebar-button").length, wcVar: getComputedStyle(document.body).getPropertyValue("--lg-wc-d"), translucent: document.body.classList.contains("is-translucent"), leftToggle: R(document.querySelector(".sidebar-toggle-button.mod-left")), left: R(document.querySelector(".mod-left-split")), corner: getComputedStyle(document.querySelector(".clickable-icon")).cornerShape, xscroll: document.documentElement.scrollWidth - innerWidth };`));
});
for (const th of ["moonstone", "obsidian"]) {
  const t = th === "obsidian" ? "dark" : "light";
  await step("theme-" + t, async () => {
    await ev(`app.changeTheme("${th}"); await app.workspace.openLinkText("시험", "", false);`); await sleep(2000);
    shot(t + "-1-main");
    note(t + "-rib", await clickSel(".lg-rib-menu")); await sleep(1000);
    note(t + "-rib-menu", await ev(menuInfo)); shot(t + "-2-menu"); await esc(); await sleep(600);
  });
  await step("bases-" + t, async () => {
    await ev(`const f = app.vault.getAbstractFileByPath("basecheck.base"); await app.workspace.getLeaf(false).openFile(f);`); await sleep(2000);
    note(t + "-bases-btn", await clickSel(".bases-toolbar-views-menu .text-icon-button, .bases-toolbar-views-menu")); await sleep(1000);
    const c = await ev(`const m = document.querySelector(".bases-toolbar-menu"); if (!m) return null; const cand = [...m.querySelectorAll(".clickable-icon, .bases-toolbar-menu-item-icon, .suggestion-item .mod-aux, svg")].filter((e) => e.getBoundingClientRect().width); const e = cand.filter((x) => x.closest(".suggestion-item, .bases-toolbar-menu-item")).pop(); const b = e && e.getBoundingClientRect(); return { html: m.outerHTML.replace(/<svg.*?<[/]svg>/g, "<svg/>").slice(0, 1500), p: b && [b.left + b.width / 2, b.top + b.height / 2] };`);
    note(t + "-bases-menu", c);
    if (c && c.p) { await click(c.p[0], c.p[1]); await sleep(1000); }
    const p = await ev(`const i = document.querySelector(".bases-toolbar-menu-form input[type=text]"); if (!i) return null; const b = i.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2];`);
    if (p) { await click(p[0], p[1]); await sleep(700); }
    note(t + "-bases-form", await ev(`const f = document.querySelector(".bases-toolbar-menu-form"); const i = f && f.querySelector("input[type=text]"); if (!i) return null; const a = f.getBoundingClientRect(), b = i.getBoundingClientRect(); return { roomL: b.left - a.left, roomR: a.right - b.right, ring: getComputedStyle(i).boxShadow, focus: document.activeElement === i };`));
    shot(t + "-3-bases"); await esc(); await sleep(400); await esc(); await sleep(400);
  });
}
await step("toggle", async () => {
  await ev(`app.setting.open(); app.setting.openTabById("editor");`); await sleep(1800);
  note("toggle", await ev(`const d = (app.setting.popout && app.setting.popout.win && app.setting.popout.win.document) || document; return [true, false].map((on) => { const c = [...d.querySelectorAll(".checkbox-container")].find((x) => x.classList.contains("is-enabled") === on && x.getBoundingClientRect().width); if (!c) return null; const s = d.defaultView.getComputedStyle(c, "::after"), b = c.getBoundingClientRect(); return { on, box: [b.width, b.height], thumb: [s.width, s.height], translate: s.translate, transform: s.transform, left: s.left, top: s.top, margin: s.margin }; });`));
  shot("toggle"); await ev(`app.setting.openTabById("glass-shelf");`); await sleep(1800); shot("settings"); await ev(`app.setting.close();`);
});
await step("diag", async () => {
  await ev(`app.changeTheme("moonstone"); app.workspace.rightSplit.collapse();`); await sleep(1200);
  await ev(`await app.workspace.openLinkText("B1", "", false);`); await sleep(600);
  const nav = `return [...document.querySelectorAll(".mod-root .workspace-tab-header-container .clickable-icon, .mod-root .view-header .clickable-icon")].filter((e) => e.getBoundingClientRect().width).map((e) => { const s = e.querySelector("svg"), b = e.getBoundingClientRect(); return [e.className.replace("clickable-icon", "").trim().slice(0, 50), e.getAttribute("aria-label"), Math.round(b.left), !!s, s && getComputedStyle(s).opacity, getComputedStyle(e).opacity, s && Math.round(s.getBoundingClientRect().width)]; });`;
  note("nav-0", await ev(nav)); shot("d1-nav"); await sleep(3000); note("nav-3s", await ev(nav)); shot("d2-nav-3s");
  await ev(`window.__w = []; const t0 = performance.now(); const f = () => { const r = document.querySelector(".mod-right-split"); window.__w.push([Math.round(performance.now() - t0), Math.round(r.getBoundingClientRect().width)]); if (performance.now() - t0 < 3000) requestAnimationFrame(f); }; app.workspace.rightSplit.expand(); requestAnimationFrame(f);`); await sleep(3300);
  note("right", await ev(`const w = window.__w; return { frames: w.length, last: w[w.length - 1], keep: w.filter((_, i) => i % Math.ceil(w.length / 20) === 0) };`));
  for (const rm of ["off", "pc"]) {
    await ev(`const pl = app.plugins.plugins["glass-shelf"]; pl.settings.reduceMotion = "${rm}"; await pl.saveSettings(); pl.applyBodyState(document); const v = app.workspace.getMostRecentLeaf().view; if (!v.__t) { v.__t = 1; for (let i = 0; i < 7; i++) v.addAction("star", "시험 " + i, () => {}); } pl.requestRefresh();`); await sleep(1500);
    for (let n = 1; n <= 3; n++) {
      await ev(`window.__m = []; const t0 = performance.now(); const f = () => { const m = [...document.querySelectorAll(".menu:not(.lg-menu-ghost)")].pop(); const b = m && m.getBoundingClientRect(); window.__m.push([Math.round(performance.now() - t0), b ? Math.round(b.width) + "x" + Math.round(b.height) : 0, m ? getComputedStyle(m).opacity : 0]); if (performance.now() - t0 < 2500) requestAnimationFrame(f); }; requestAnimationFrame(f);`);
      note(rm + n + "-more-at", await clickSel(".mod-root .lg-act-more")); await sleep(800); if (n === 1) shot("d3-more-" + rm + "-800"); await sleep(1900); if (n === 1) shot("d4-more-" + rm + "-2700");
      note(rm + n + "-more", await ev(`const w = window.__m; return { frames: w.length, last: w[w.length - 1], keep: w.filter((x, i) => !i || x[1] !== w[i - 1][1]).filter((_, i, a) => i % Math.ceil(a.length / 16) === 0 || i === a.length - 1) };`));
      await esc(); await sleep(700);
    }
  }
  await ev(`for (const p of ["B2", "B3", "시험"]) { await app.workspace.openLinkText(p, "", false); await new Promise((r) => setTimeout(r, 500)); }`); await sleep(2500); shot("d5-list");
  const cs = await send("Page.captureScreenshot", { format: "png" }); if (cs.result) writeFileSync(OUT + "/d5-list-cdp.png", Buffer.from(cs.result.data, "base64"));
});
note("errors", errs);
save();
process.exit(0);
