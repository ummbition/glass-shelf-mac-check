// 맥 Obsidian 에서 모바일 흉내(390x844, 3배)를 켜고 휴대폰 화면을 찍는다
import { writeFileSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";
const OUT = process.env.OUT || "shots";
setTimeout(() => process.exit(2), 240000);
mkdirSync(OUT, { recursive: true });
const log = []; const note = (k, v) => { log.push({ k, v }); console.log(k, JSON.stringify(v)); writeFileSync(`${OUT}/log.json`, JSON.stringify(log, null, 1)); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 90 && !target; i++) { try { const l = await (await fetch("http://127.0.0.1:9222/json")).json(); target = l.find((t) => t.type === "page" && /index\.html/.test(t.url)); } catch {} if (!target) await sleep(1000); }
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener("open", r));
let id = 0; const pending = new Map();
ws.addEventListener("message", (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async (expr) => { const m = await Promise.race([send("Runtime.evaluate", { expression: `(async () => { ${expr} })()`, awaitPromise: true, returnByValue: true }), sleep(20000).then(() => ({ timeout: 1 }))]); return m.result && m.result.result ? m.result.result.value : m; };
const ready = async () => { for (let i = 0; i < 60; i++) { if (await ev(`return !!(window.app && app.workspace && app.workspace.layoutReady)`) === true) break; await sleep(1000); } await sleep(2000); };
const metrics = () => send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 3, mobile: true });
const shot = async (n) => { const m = await send("Page.captureScreenshot", { format: "png" }); if (m.result) writeFileSync(`${OUT}/${n}.png`, Buffer.from(m.result.data, "base64")); note("shot", n); };
await ready();
await ev(`for (const b of document.querySelectorAll(".modal-container button")) if (/Trust author/i.test(b.textContent)) b.click();`);
await sleep(1500);
note("on", await ev(`try { if (app.plugins.setEnable) await app.plugins.setEnable(true); await app.plugins.enablePluginAndSave("glass-shelf"); app.customCss.setTheme("Glass Shelf"); } catch (e) { return String(e); } app.setting.close(); return Object.keys(app.plugins.plugins);`));
await sleep(1500);
await metrics();
await ev(`setTimeout(() => app.emulateMobile(true), 50);`);
await sleep(4000); await ready(); await metrics(); await sleep(1500);
note("env", await ev(`return { cls: document.body.className, ua: navigator.userAgent, w: innerWidth, native: !!app.nativeChrome, offered: app.vault.getConfig("mobileNativeInterface"), plugins: Object.keys(app.plugins.plugins) };`));
await shot("1-editor");
await ev(`app.workspace.leftSplit.expand();`); await sleep(1500); await shot("2-left");
const box = (sel) => ev(`const e = [...document.querySelectorAll(${JSON.stringify(sel)})].find((x) => x.getBoundingClientRect().width); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2];`);
const touch = (type, p) => send("Input.dispatchTouchEvent", { type, touchPoints: p ? [{ x: p[0], y: p[1] }] : [] });
const more = await box(".workspace-drawer-tab-menu"); note("more", more);
if (more) { await touch("touchStart", more); await sleep(60); await touch("touchEnd"); await sleep(1200); await shot("3-more-menu"); await touch("touchStart", [60, 200]); await sleep(60); await touch("touchEnd"); await sleep(800); }
const tab = await box(".workspace-drawer-tab-options-list > .workspace-tab-header"); note("tab", tab);
if (tab) { await touch("touchStart", tab); await sleep(350); for (let i = 1; i <= 10; i++) { await touch("touchMove", [tab[0] + i * 9, tab[1]]); await sleep(30); } await sleep(300); await shot("4-lens"); await touch("touchEnd"); await sleep(800); }
await ev(`app.workspace.leftSplit.collapse();`); await sleep(900);
await ev(`app.setting.open(); app.setting.openTabById("appearance");`); await sleep(1500); await shot("5-settings");
try { execSync(`screencapture -x "${OUT}/6-mac-screen.png"`); } catch {}
await ev(`setTimeout(() => app.emulateMobile(false), 50);`); await sleep(500);
process.exit(0);
