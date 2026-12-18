"use strict";
/* WATCHR – abonnementsoversikt (PWA). Alt lagres lokalt på enheten.
   Krever i18n.js (tekster), currency.js (valutaer og kurser) og catalog.js (tjenester). */
const THEMES = ["dark","light","auto"];
const THEME_BG = {dark:"#000000", light:"#F2F2F2"};
/* Farger brukes bare for kategoriene i ringen. */
const PALETTE = {dark:["#0A84FF","#30D158","#FF9F0A","#FF375F","#BF5AF2","#64D2FF","#FFD60A","#AC8E68"],
  light:["#007AFF","#34C759","#FF9500","#FF2D55","#AF52DE","#32ADE6","#E6B800","#A2845E"]};
const MARK = '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#mark"/></svg>';
const CYCLES = [1,3,12];

const $ = id => document.getElementById(id);
const store = {
  get(k, d){ try { const v = localStorage.getItem("watchr."+k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem("watchr."+k, JSON.stringify(v)); } catch {} },
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ---------- telefonens språk og land ---------- */
function phoneLocale(){ const l = (navigator.languages && navigator.languages[0]) || navigator.language || "nb-NO"; return l.replace("_", "-"); }
function phoneRegion(){
  const parts = phoneLocale().split("-");
  const r = parts.find((p, i) => i > 0 && /^[A-Za-z]{2}$/.test(p));
  if (r) return r.toUpperCase();
  let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
  if (TZ_REGION[tz]) return TZ_REGION[tz];
  if (tz.startsWith("America/")) return "US";
  return null;
}
const LANG_CODES = {no:["nb","nn","no"],sv:["sv"],da:["da"],fi:["fi"],en:["en"],de:["de"],nl:["nl"],fr:["fr"],es:["es"],it:["it"],pt:["pt"],pl:["pl"]};
function detectLang(){ const l = phoneLocale().slice(0, 2).toLowerCase(); return LANGS.find(k => LANG_CODES[k].includes(l)) || "en"; }
function detectCur(){
  const c = regionCurrency(phoneRegion());
  if (c && CURRENCIES.includes(c)) return c;
  return {no:"NOK",sv:"SEK",da:"DKK",pl:"PLN",en:"USD"}[detectLang()] || "EUR";
}
const OLD_SYM = {"kr":"NOK","€":"EUR","$":"USD"};
const normCur = c => OLD_SYM[c] || (CURRENCIES.includes(c) ? c : null);

/* ---------- tilstand ---------- */
let prefs = Object.assign({lang:"no", cur:"NOK", theme:null, name:"", asked:false, langMode:"auto", curMode:"auto"}, store.get("prefs", {}));
prefs.cur = normCur(prefs.cur) || "NOK";
function applyAuto(){
  let changed = false;
  if (prefs.langMode !== "manual") { const v = detectLang(); if (v !== prefs.lang) { prefs.lang = v; changed = true; } }
  if (prefs.curMode !== "manual") { const v = detectCur(); if (v !== prefs.cur) { prefs.cur = v; changed = true; } }
  if (!LANGS.includes(prefs.lang)) { prefs.lang = detectLang(); changed = true; }
  if (!CURRENCIES.includes(prefs.cur)) { prefs.cur = detectCur(); changed = true; }
  return changed;
}
applyAuto();
if (!THEMES.includes(prefs.theme)) prefs.theme = "dark";
const lightMQ = matchMedia("(prefers-color-scheme: light)");
const themeNow = () => prefs.theme === "auto" ? (lightMQ.matches ? "light" : "dark") : prefs.theme;
const userRegion = () => { const r = phoneRegion(); return r && CATALOG_REGIONS.includes(r) ? r : null; };
if (!prefs.catRegion) prefs.catRegion = userRegion() || "ALL";
let items = store.get("items", []).map(i => ({...i, cur:normCur(i.cur) || "NOK"}));
let rates = (() => { const s = store.get("rates2", null); return s && s.r && s.t >= RATE_SNAPSHOT.t ? s : {t:RATE_SNAPSHOT.t, r:{...RATE_SNAPSHOT.r}, snap:true}; })();
let state = {cycle:1, editId:null, sort:"price", armed:null, confirmReset:false, formCur:prefs.cur};
const tr = k => (T[prefs.lang] && T[prefs.lang][k] !== undefined ? T[prefs.lang][k] : T.en[k]);
const savePrefs = () => store.set("prefs", prefs);
const saveItems = () => store.set("items", items);
const loc = () => { const p = phoneLocale(), l = p.slice(0, 2).toLowerCase(); return LANG_CODES[prefs.lang].includes(l) && p.length > 2 ? p : tr("loc"); };

/* ---------- valuta og tall ---------- */
const rateOf = c => rates.r[c] || RATE_SNAPSHOT.r[c];
const conv = (amt, from, to) => { const a = rateOf(from), b = rateOf(to); return a && b ? amt / a * b : NaN; };
const val = it => conv(it.price, it.cur, prefs.cur);
const mon = it => { const v = val(it) / it.cycle; return isFinite(v) ? v : 0; };
const digitsCache = {};
function curDigits(c){ if (!(c in digitsCache)) { try { digitsCache[c] = new Intl.NumberFormat("en", {style:"currency", currency:c}).resolvedOptions().maximumFractionDigits; } catch { digitsCache[c] = 2; } } return digitsCache[c]; }
function decFor(n, c){ if (curDigits(c) === 0 || Math.abs(n) >= 100) return 0; return Math.abs(n - Math.round(n)) < 0.005 ? 0 : 2; }
function money(n, c = prefs.cur, dec){
  if (!isFinite(n)) return "–";
  if (dec === undefined) dec = decFor(n, c);
  try { return new Intl.NumberFormat(loc(), {style:"currency", currency:c, currencyDisplay:"narrowSymbol", minimumFractionDigits:dec, maximumFractionDigits:dec}).format(n); }
  catch { return n.toFixed(dec) + " " + c; }
}
const fmt = n => new Intl.NumberFormat(loc(), {maximumFractionDigits:0}).format(Math.round(n));
function curSymbol(c){ try { return new Intl.NumberFormat(loc(), {style:"currency", currency:c, currencyDisplay:"narrowSymbol"}).formatToParts(1).find(p => p.type === "currency").value; } catch { return c; } }
function curName(c){ try { const n = new Intl.DisplayNames([loc()], {type:"currency"}).of(c); return n ? n.charAt(0).toUpperCase() + n.slice(1) : c; } catch { return c; } }
function regionName(cc){ try { return new Intl.DisplayNames([loc()], {type:"region"}).of(cc) || cc; } catch { return cc; } }
const fmtRate = n => n.toLocaleString(loc(), {minimumFractionDigits:2, maximumFractionDigits:n < 1 ? 4 : 2});

async function fetchRates(force){
  if (!force && !rates.snap && Date.now() - rates.t < 6 * 3600 * 1000) return;
  const getJson = async u => { const c = new AbortController(); const id = setTimeout(() => c.abort(), 8000);
    try { const r = await fetch(u, {signal:c.signal, cache:"no-store"}); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(id); } };
  const sources = [
    ["https://open.er-api.com/v6/latest/EUR", j => j.rates],
    ["https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.min.json", j => Object.fromEntries(Object.entries(j.eur || {}).map(([k, v]) => [k.toUpperCase(), v]))],
    ["https://latest.currency-api.pages.dev/v1/currencies/eur.min.json", j => Object.fromEntries(Object.entries(j.eur || {}).map(([k, v]) => [k.toUpperCase(), v]))],
    ["https://api.frankfurter.dev/v1/latest?base=EUR", j => j.rates],
  ];
  for (const [url, pick] of sources) {
    try {
      const got = pick(await getJson(url)) || {}, r = {...rates.r};
      let n = 0; for (const c of CURRENCIES) if (got[c] > 0) { r[c] = +got[c]; n++; }
      if (n < 10) continue;
      r.EUR = 1; rates = {t:Date.now(), r}; store.set("rates2", rates); renderAll(); return;
    } catch {}
  }
}

/* ---------- tekster ---------- */
function applyLang(){
  const t = k => tr(k);
  document.documentElement.lang = prefs.lang === "no" ? "nb" : prefs.lang;
  $("heroLabel").textContent = t("hero"); $("yearCap").textContent = t("per_year");
  $("lblName").textContent = t("name"); $("lblCat").textContent = t("cat"); $("lblPays").textContent = t("pays");
  $("btnCancel").textContent = t("cancel"); $("listTitle").textContent = t("list");
  $("composerTxt").textContent = t("cat_search"); $("composerAdd").setAttribute("aria-label", t("add_title")); $("burger").setAttribute("aria-label", t("settings"));
  $("setTitle").textContent = t("settings"); $("hLang").textContent = t("s_lang"); $("hCur").textContent = t("s_cur"); $("hTheme").textContent = t("s_theme"); $("hPin").textContent = t("s_pin");
  $("btnName").textContent = t("s_name"); $("hData").textContent = t("s_data"); $("btnExport").textContent = t("exp"); $("btnImport").textContent = t("imp"); $("btnCsv").textContent = t("csv_row");
  $("wTitle").textContent = t("w_title"); $("wSub").textContent = t("w_sub"); $("wPh").textContent = t("w_ph"); $("wOk").textContent = t("w_btn"); $("wSkip").textContent = t("w_skip");
  renderForm(); renderSegs();
}
function applyTheme(){
  const t = themeNow();
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]').setAttribute("content", THEME_BG[t]);
  document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]').setAttribute("content", t === "light" ? "default" : "black-translucent");
}
lightMQ.addEventListener && lightMQ.addEventListener("change", () => { if (prefs.theme === "auto") { applyTheme(); renderChart(); } });

/* ---------- visning ---------- */
function seg(el, labels, sel, cb){
  el.innerHTML = "";
  labels.forEach((l, i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = l; if (i === sel) b.className = "on"; b.onclick = () => cb(i); el.appendChild(b); });
}
function renderSegs(){
  seg($("segCycle"), tr("cyc"), CYCLES.indexOf(state.cycle), i => { state.cycle = CYCLES[i]; renderSegs(); });
  seg($("segSort"), tr("sorts"), ["price","name","cat"].indexOf(state.sort), i => { state.sort = ["price","name","cat"][i]; renderSegs(); renderList(); });
}
function renderForm(){
  $("formTitle").textContent = state.editId ? tr("edit_title") : tr("add_title");
  $("btnSave").textContent = state.editId ? tr("save_btn") : tr("add_btn");
  $("btnCancel").hidden = true; $("btnCatalog").textContent = tr("cat_btn"); $("btnCatalog").hidden = !!state.editId;
  const armed = state.editId && state.armed === state.editId;
  $("btnDelete").hidden = !state.editId; $("btnDelete").textContent = armed ? tr("confirm") : tr("del");
  $("lblPrice").textContent = tr("price");
  $("fCurBtn").innerHTML = `<span>${curFlag(state.formCur)}</span>${esc(state.formCur)}<i>▾</i>`;
  $("fCurBtn").setAttribute("aria-label", `${tr("s_cur")}: ${curName(state.formCur)}`);
  const cats = [...new Set(items.map(i => i.cat).filter(Boolean))].sort();
  $("catList").innerHTML = cats.map(c => `<option value="${esc(c)}">`).join("");
}
function renderHero(){
  const total = items.reduce((a, i) => a + mon(i), 0);
  $("hello").textContent = prefs.name ? tr("hello").replace("{n}", prefs.name) : "WATCHR";
  $("burger").innerHTML = prefs.name ? esc(prefs.name.trim().charAt(0).toUpperCase()) : MARK;
  $("totalNum").textContent = fmt(total); $("totalCur").textContent = curSymbol(prefs.cur);
  $("yearVal").textContent = money(total * 12, prefs.cur, 0);
  $("countVal").textContent = items.length; $("countCap").textContent = items.length === 1 ? tr("sub_one") : tr("sub_many");
}
function sorted(){
  const a = [...items], L = loc();
  if (state.sort === "name") a.sort((x, y) => x.name.localeCompare(y.name, L));
  else if (state.sort === "cat") a.sort((x, y) => (x.cat || "~").localeCompare(y.cat || "~", L) || x.name.localeCompare(y.name, L));
  else a.sort((x, y) => mon(y) - mon(x));
  return a;
}
function renderList(){
  const el = $("list");
  if (!items.length) { el.innerHTML = `<div class="empty"><b>${esc(tr("empty_t"))}</b>${esc(tr("empty_s"))}</div>`; return; }
  el.innerHTML = "";
  sorted().forEach(it => {
    const d = document.createElement("button"); d.type = "button"; d.className = "item";
    const v = val(it), own = it.cur !== prefs.cur;
    let meta = it.cat || tr("no_cat"); if (it.cycle !== 1) meta += ` · ${money(mon(it))} ${tr("in_month")}`;
    if (own) meta += ` · ${money(it.price, it.cur)}`;
    const ic = itemIcon(it);
    d.innerHTML = `<span class="av" style="${ic.bg}">${ic.html}</span><span class="item-main"><div class="item-name">${esc(it.name)}</div><div class="item-sub">${esc(meta)}</div></span>
      <span class="item-right"><div class="item-price">${isFinite(v) ? (own ? "≈ " : "") + money(v) : money(it.price, it.cur)}</div><div class="item-cyc">${esc(tr("cyc_name")[it.cycle])}</div></span>`;
    d.setAttribute("aria-label", `${tr("edit")}: ${it.name}`);
    d.onclick = () => startEdit(it);
    el.appendChild(d);
  });
}
/* Finner kategori-ikon for et abonnement: fra kategorinavnet (alle språk) eller fra katalogen. */
let catByName = null;
function itemCatKey(it){
  if (!catByName) { catByName = {}; for (const l of LANGS) for (const [k, v] of Object.entries(T[l].cats || {})) catByName[norm(v)] = k; }
  const k = catByName[norm(it.cat || "")]; if (k) return k;
  const n = norm(it.name), e = CAT.find(e => n === e.nn || n.startsWith(e.nn + " "));
  return e ? e.cat : null;
}
function itemIcon(it){
  const k = itemCatKey(it);
  if (k && CATICON[k]) return {html:CATICON[k][0], bg:`background:hsl(${CATICON[k][1]} 60% 50% / .16)`};
  return {html:esc((it.name.trim().charAt(0) || "?").toUpperCase()), bg:""};
}
function renderChart(){
  const by = {};
  items.forEach(i => { const k = i.cat || tr("no_cat"); by[k] = (by[k] || 0) + mon(i); });
  let order = Object.keys(by).sort((a, b) => by[b] - by[a]);
  let other = null;
  if (order.length > 7) { other = tr("other"); const rest = order.slice(6).reduce((a, k) => a + by[k], 0); const keep = order.slice(0, 6); by[other] = rest; order = [...keep, other]; }
  const total = order.reduce((a, k) => a + by[k], 0);
  const pal = PALETTE[themeNow()], grey = themeNow() === "light" ? "#C7C7CC" : "#48484A";
  const cols = order.map((k, i) => k === other ? grey : pal[i % pal.length]);
  drawRing(order.map(k => by[k]), cols);
  const lg = $("legend"); lg.innerHTML = "";
  if (!order.length) { lg.innerHTML = `<li class="none">${esc(tr("no_data"))}</li>`; return; }
  order.forEach((k, i) => { const li = document.createElement("li");
    li.innerHTML = `<i style="background:${cols[i]}"></i><b>${esc(k)}</b><span>${total ? Math.round(by[k] / total * 100) : 0} %</span>`;
    li.title = money(by[k]); lg.appendChild(li); });
}
let ringDrawn = false;
function drawRing(vals, cols){
  const svg = $("ring"), R = 106, W = 12, C = 2 * Math.PI * R, total = vals.reduce((a, b) => a + Math.max(b, 0), 0);
  let h = `<circle cx="120" cy="120" r="${R}" fill="none" style="stroke:var(--track)" stroke-width="${W}"/>`;
  const n = vals.filter(v => v > 0).length;
  if (total > 0) {
    const gap = n > 1 ? W + 6 : 0; let off = 0;
    vals.forEach((v, i) => { if (v <= 0) return;
      const len = C * v / total, dash = n > 1 ? Math.max(len - gap, .01) : C;
      h += `<circle class="seg-arc" cx="120" cy="120" r="${R}" stroke="${cols[i]}" stroke-width="${W}" stroke-dasharray="${dash.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off - gap / 2).toFixed(2)}" transform="rotate(-90 120 120)" style="animation-delay:${i * 60}ms"/>`;
      off += len; });
  }
  svg.innerHTML = h;
  svg.classList.toggle("draw", !ringDrawn && total > 0); if (total > 0) ringDrawn = true;
}
function renderAll(){ renderHero(); renderList(); renderChart(); renderDrawer(); renderForm(); }

/* ---------- handlinger ---------- */
function parsePrice(s){
  s = String(s).trim().replace(/\s/g, "");
  if (/^\d{1,3}([.,]\d{3})+([.,]\d{1,2})?$/.test(s) && s.replace(/\d/g, "").length > 1) s = s.replace(/[.,](?=\d{3}(\D|$))/g, "");
  s = s.replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(s)) throw new Error("price");
  return parseFloat(s);
}
const priceStr = p => { p = Math.round(p * 100) / 100; return Number.isInteger(p) ? String(p) : p.toFixed(2).replace(".", prefs.lang === "en" ? "." : ","); };
function toast(m, acts, ms){
  const t = $("toast"); t.textContent = ""; const sp = document.createElement("span"); sp.className = "t-msg"; sp.textContent = m; t.appendChild(sp);
  (acts || []).forEach(a => { const b = document.createElement("button"); b.type = "button"; b.className = "t-act"; b.textContent = a.label;
    b.onclick = () => { clearTimeout(toast.id); t.hidden = true; a.fn(); }; t.appendChild(b); });
  t.hidden = false; clearTimeout(toast.id); toast.id = setTimeout(() => t.hidden = true, ms || (acts && acts.length ? 6000 : 1600));
}
const newId = () => crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
/* Ett trykk: legg til direkte, med Angre og Rediger i stedet for et skjema. */
function quickAdd(rec){
  const it = {id:newId(), ...rec}; items.push(it); saveItems(); closeSheet(); renderAll();
  toast(tr("added_n").replace("{n}", rec.name), [
    {label:tr("undo"), fn:() => { items = items.filter(i => i.id !== it.id); saveItems(); renderAll(); }},
    {label:tr("edit_short"), fn:() => startEdit(it)}]);
}
function resetForm(){ state.editId = null; state.cycle = 1; state.formCur = prefs.cur; $("fName").value = ""; $("fPrice").value = ""; $("fCat").value = ""; $("formErr").textContent = ""; renderForm(); renderSegs(); }
function save(){
  const name = $("fName").value.trim(); let price;
  if (!name) { $("formErr").textContent = tr("err_name"); $("fName").focus(); return; }
  try { price = parsePrice($("fPrice").value); } catch { $("formErr").textContent = tr("err_price"); $("fPrice").focus(); return; }
  const rec = {name, price, cur:state.formCur, cycle:state.cycle, cat:$("fCat").value.trim()};
  if (state.editId) items = items.map(i => i.id === state.editId ? {id:i.id, ...rec} : i);
  else items.push({id:newId(), ...rec});
  document.activeElement && document.activeElement.blur(); closeForm(); saveItems(); resetForm(); renderAll(); toast(tr("saved"));
}
function startEdit(it){
  state.editId = it.id; state.cycle = it.cycle; state.formCur = it.cur; state.armed = null; $("formErr").textContent = "";
  $("fName").value = it.name; $("fPrice").value = priceStr(it.price); $("fCat").value = it.cat || "";
  renderForm(); renderSegs(); openForm();
}
function del(){
  const id = state.editId; if (!id) return;
  if (state.armed === id) { items = items.filter(i => i.id !== id); state.armed = null; saveItems(); closeForm(); resetForm(); renderAll(); toast(tr("deleted")); return; }
  state.armed = id; renderForm(); clearTimeout(del.t); del.t = setTimeout(() => { state.armed = null; renderForm(); }, 3000);
}
/* Ark: skjema, katalog, valgliste og innstillinger låser siden under. */
function syncScroll(){ document.body.classList.toggle("noscroll", !$("formSheet").hidden || !$("sheet").hidden || !$("csvSheet").hidden || !$("picker").hidden || $("drawer").classList.contains("open")); }
function openForm(focus){
  $("formSheet").hidden = false; syncScroll(); $("formCard").scrollTop = 0;
  if (focus) setTimeout(() => { const f = $(focus); f.focus(); f.select && f.select(); }, 320);
}
function closeForm(){ $("formSheet").hidden = true; state.armed = null; syncScroll(); }
function newItem(){ resetForm(); openForm(matchMedia("(pointer:coarse)").matches ? null : "fName"); }

/* ---------- søk: felles hjelpere ---------- */
function norm(s){
  return String(s).toLowerCase().replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ß/g, "ss").replace(/œ/g, "oe").replace(/ł/g, "l")
    .normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\+/g, " plus ").replace(/&/g, " ").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
}
function editDist(a, b){
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let prev2 = null, prev = Array.from({length:n + 1}, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
    }
    prev2 = prev; prev = cur;
  }
  return prev[n];
}
const isSubseq = (q, s) => { let i = 0; for (const ch of s) if (ch === q[i]) i++; return i === q.length; };
/* Gir en poengsum 0–100 for hvor godt søket q passer teksten s (begge normalisert). */
function matchScore(q, s){
  if (!q || !s) return 0;
  const qc = q.replace(/ /g, ""), sc = s.replace(/ /g, "");
  if (s === q || sc === qc) return 100;
  if (s.startsWith(q) || sc.startsWith(qc)) return 92;
  if ((" " + s).includes(" " + q)) return 82;
  if (qc.length >= 2 && sc.includes(qc)) return 66;
  if (qc.length >= 3) {
    const words = s.split(" ").concat(s.includes(" ") ? [sc] : []);
    let best = 9;
    for (const w of words) for (const L of [qc.length - 1, qc.length, qc.length + 1]) if (L > 0) best = Math.min(best, editDist(qc, w.slice(0, L)));
    if (qc.length >= 4 && best <= 1) return 56;
    if (qc.length >= 7 && best <= 2) return 46;
    if (qc.length >= 3 && qc[0] === sc[0] && isSubseq(qc, sc)) return 34;
  }
  return 0;
}

/* ---------- valgliste (språk / valuta) ---------- */
let pk = null;
function openPicker(opts){
  pk = opts; $("pkTitle").textContent = opts.title; $("pkSearch").placeholder = opts.placeholder; $("pkSearch").value = ""; $("pkClear").hidden = true;
  renderPicker(); $("picker").hidden = false; document.body.classList.add("noscroll"); $("pkList").scrollTop = 0;
  if (!matchMedia("(pointer:coarse)").matches) setTimeout(() => $("pkSearch").focus(), 50);
}
function closePicker(){ $("picker").hidden = true; pk = null; syncScroll(); }
function renderPicker(){
  if (!pk) return;
  const q = norm($("pkSearch").value), list = $("pkList"); list.innerHTML = "";
  let shown = 0; const seen = new Set();
  pk.groups.forEach(g => {
    let rows = g.rows;
    if (q) rows = rows.map(r => [r, Math.max(...[r.title, r.sub, ...(r.keys || [])].map(s => matchScore(q, norm(s || ""))))]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).map(x => x[0]);
    if (!rows.length) return;
    if (g.label && !q) { const h = document.createElement("div"); h.className = "sh-group"; h.textContent = g.label; list.appendChild(h); }
    rows.forEach(r => {
      if (q && (seen.has(r.id) || (shown && r.id === "auto"))) return; seen.add(r.id);
      const b = document.createElement("button"); b.type = "button"; b.className = "pk-row" + (r.id === pk.selected ? " on" : "");
      b.innerHTML = `<span class="fl">${r.flag}</span><span class="pk-main"><b>${esc(r.title)}</b>${r.sub ? `<small>${esc(r.sub)}</small>` : ""}</span>${r.id === pk.selected ? '<span class="pk-check">✓</span>' : ""}`;
      b.onclick = () => { const cb = pk.onPick; closePicker(); cb(r.id); };
      list.appendChild(b); shown++;
    });
  });
  if (!shown) list.innerHTML = `<div class="empty">${esc(tr("no_hits").replace("{q}", $("pkSearch").value.trim()))}</div>`;
}
$("pkClose").onclick = closePicker;
$("picker").addEventListener("click", e => { if (e.target === $("picker")) closePicker(); });
$("pkSearch").addEventListener("input", () => { $("pkClear").hidden = !$("pkSearch").value; renderPicker(); });
$("pkClear").onclick = () => { $("pkSearch").value = ""; $("pkClear").hidden = true; renderPicker(); $("pkSearch").focus(); };
$("pkSearch").addEventListener("keydown", e => { if (e.key === "Enter") { const f = $("pkList").querySelector(".pk-row"); if (f) f.click(); } });

function langRows(){
  let names = null; try { names = new Intl.DisplayNames([loc()], {type:"language"}); } catch {}
  return LANGS.map(l => { const local = names ? names.of(LANG_CODES[l][0]) : ""; const [endo, flag] = LANG_INFO[l];
    return {id:l, flag, title:endo, sub:local && norm(local) !== norm(endo) ? local.charAt(0).toUpperCase() + local.slice(1) : "", keys:[l, LANG_CODES[l][0]]}; });
}
function curRow(c){
  const region = c.slice(0, 2), sym = curSymbol(c);
  const keys = [c, sym, curName(c)]; if (!/^X/.test(c) && c !== "EUR") keys.push(regionName(region));
  if (c === "EUR") keys.push("euro", "europa", "europe", ...["DE","FR","ES","IT","NL","FI","PT","AT","BE","IE"].map(regionName));
  return {id:c, flag:curFlag(c), title:curName(c), sub:sym !== c ? `${c} · ${sym}` : c, keys};
}
function openLangPicker(){
  openPicker({title:tr("pick_lang"), placeholder:tr("search_lang"), selected:prefs.langMode === "manual" ? prefs.lang : "auto",
    groups:[{rows:[{id:"auto", flag:"📱", title:tr("auto"), sub:LANG_INFO[detectLang()][0]}]}, {rows:langRows()}],
    onPick:id => { if (id === "auto") prefs.langMode = "auto"; else { prefs.langMode = "manual"; prefs.lang = id; } applyAuto(); savePrefs(); applyLang(); renderAll(); }});
}
function openCurPicker(forForm){
  const popular = POPULAR_CUR.filter(c => CURRENCIES.includes(c)).map(curRow);
  const all = CURRENCIES.map(curRow).sort((a, b) => a.title.localeCompare(b.title, loc()));
  const groups = [{label:tr("popular"), rows:popular}, {label:tr("all_cur"), rows:all}];
  if (!forForm) groups.unshift({rows:[{id:"auto", flag:"📱", title:tr("auto"), sub:detectCur()}]});
  openPicker({title:tr("pick_cur"), placeholder:tr("search_cur"), selected:forForm ? state.formCur : (prefs.curMode === "manual" ? prefs.cur : "auto"), groups,
    onPick:id => {
      if (forForm) { state.formCur = id; renderForm(); return; }
      if (id === "auto") prefs.curMode = "auto"; else { prefs.curMode = "manual"; prefs.cur = id; }
      applyAuto(); savePrefs(); if (!state.editId && !$("fPrice").value) state.formCur = prefs.cur; applyLang(); renderAll(); }});
}

/* ---------- meny ---------- */
function openDrawer(){ state.confirmReset = false; renderDrawer(); $("scrim").hidden = false; $("drawer").querySelector(".drawer-body").scrollTop = 0; requestAnimationFrame(() => { $("scrim").classList.add("show"); $("drawer").classList.add("open"); syncScroll(); }); $("drawer").setAttribute("aria-hidden", "false"); }
function closeDrawer(){ $("scrim").classList.remove("show"); $("drawer").classList.remove("open"); $("drawer").setAttribute("aria-hidden", "true"); state.confirmReset = false; syncScroll(); setTimeout(() => { if (!$("drawer").classList.contains("open")) $("scrim").hidden = true; }, 300); }
function selRow(el, flag, title, sub, fn){
  el.innerHTML = ""; const b = document.createElement("button"); b.type = "button"; b.className = "opt on sel";
  b.innerHTML = `<span class="fl">${flag}</span><span class="sel-main"><b>${esc(title)}</b><small>${esc(sub)}</small></span><span class="chev">›</span>`;
  b.onclick = fn; el.appendChild(b);
}
function renderDrawer(){
  const la = prefs.langMode !== "manual", ca = prefs.curMode !== "manual";
  selRow($("optLang"), la ? "📱" : LANG_INFO[prefs.lang][1], LANG_INFO[prefs.lang][0], la ? tr("auto") : prefs.lang.toUpperCase(), openLangPicker);
  selRow($("optCur"), ca ? "📱" : curFlag(prefs.cur), curName(prefs.cur), (ca ? tr("auto") + " · " : "") + prefs.cur, () => openCurPicker(false));
  const ref = prefs.cur === "EUR" ? "USD" : prefs.cur;
  const when = new Date(rates.t), today = new Date().toDateString() === when.toDateString();
  const ts = today ? when.toLocaleTimeString(loc(), {hour:"2-digit", minute:"2-digit"}) : when.toLocaleDateString(loc(), {day:"numeric", month:"short"});
  $("rateInfo").textContent = `${tr("rate")}: 1 EUR = ${fmtRate(rateOf(ref))} ${ref} · ${tr("updated")} ${ts}`;
  seg($("optTheme"), tr("themes"), THEMES.indexOf(prefs.theme), i => { prefs.theme = THEMES[i]; savePrefs(); applyTheme(); renderChart(); renderDrawer(); });
  renderPinBox();
  const rb = $("resetBox");
  if (!state.confirmReset) { rb.innerHTML = `<button class="btn wide danger" type="button">${esc(tr("reset"))}</button>`; rb.firstChild.onclick = () => { state.confirmReset = true; renderDrawer(); }; }
  else { rb.innerHTML = `<div class="confirm"><div class="confirm-title">${esc(tr("reset_q"))}</div><p>${esc(tr("reset_txt"))}</p><div class="btn-row"><button class="btn" id="rNo" type="button">${esc(tr("reset_no"))}</button><button class="btn danger-solid" id="rYes" type="button">${esc(tr("reset_yes"))}</button></div></div>`;
    $("rNo").onclick = () => { state.confirmReset = false; renderDrawer(); };
    $("rYes").onclick = () => { items = []; saveItems(); state.armed = null; resetForm(); renderAll(); closeDrawer(); }; }
}
function openWelcome(){ $("wName").value = prefs.name; $("welcome").hidden = false; setTimeout(() => $("wName").focus(), 60); }
function closeWelcome(name){ if (name !== undefined) prefs.name = name.trim().slice(0, 24); prefs.asked = true; savePrefs(); $("welcome").hidden = true; renderHero(); if (!prefs.pin && !prefs.secAsked) openSec(); }
function exportData(){
  const blob = new Blob([JSON.stringify({app:"WATCHR", version:2, items, prefs:{...prefs, pin:undefined, bio:undefined}}, null, 2)], {type:"application/json"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "watchr-data.json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function importData(file){
  const r = new FileReader();
  r.onload = () => { try { const j = JSON.parse(r.result); if (!Array.isArray(j.items)) throw 0;
      items = j.items.filter(i => i && typeof i.name === "string" && isFinite(i.price)).map(i => ({id:String(i.id || Math.random()), name:i.name.slice(0, 60), price:+i.price, cur:normCur(i.cur) || "NOK", cycle:CYCLES.includes(i.cycle) ? i.cycle : 1, cat:String(i.cat || "").slice(0, 30)}));
      saveItems(); renderAll(); toast(tr("imp_ok")); } catch { toast(tr("imp_err")); } };
  r.readAsText(file);
}

/* ---------- PIN-lås ---------- */
const enc = new TextEncoder();
const toB64 = b => btoa(String.fromCharCode(...new Uint8Array(b)));
const fromB64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function hashPin(pin, salt){
  const key = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
  return toB64(await crypto.subtle.deriveBits({name:"PBKDF2", salt, iterations:150000, hash:"SHA-256"}, key, 256));
}
const isLocked = () => !$("lock").hidden;
let bioOK = false;
const bioAvailable = async () => { try { if (/Electron\//.test(navigator.userAgent)) return false; return !!(window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); } catch { return false; } };
async function bioRegister(){
  const cred = await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)), rp:{name:"WATCHR"},
    user:{id:crypto.getRandomValues(new Uint8Array(16)), name:"watchr", displayName:"WATCHR"}, pubKeyCredParams:[{type:"public-key", alg:-7}, {type:"public-key", alg:-257}],
    authenticatorSelection:{authenticatorAttachment:"platform", userVerification:"required", residentKey:"preferred"}, timeout:60000}});
  prefs.bio = toB64(cred.rawId); savePrefs();
}
async function bioCheck(){
  await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)), userVerification:"required", timeout:60000,
    allowCredentials:[{type:"public-key", id:fromB64(prefs.bio), transports:["internal"]}]}});
}
async function tryBio(manual){
  if (!pc || pc.mode !== "unlock" || !prefs.bio || pc.bioBusy) return;
  pc.bioBusy = true;
  try { await bioCheck(); if (!pc) return; store.set("pinfail", {n:0, until:0}); const cb = pc.onOk; hideLock(); if (cb) cb(); }
  catch { if (pc) { pc.bioBusy = false; if (manual) $("lockMsg").textContent = tr("bio_fail"); } }
}
let pc = null;
function failState(){ return store.get("pinfail", {n:0, until:0}); }
function showLock(mode, onOk){
  pc = {mode, buf:"", first:"", onOk, busy:false, timer:null};
  document.body.classList.add("hide"); $("lock").hidden = false; $("lockForgotBox").innerHTML = ""; drawLock();
  if (mode === "unlock" && prefs.bio) setTimeout(() => tryBio(false), 350);
  if (mode === "unlock") { const w = Math.ceil((failState().until - Date.now()) / 1000); if (w > 0) startWait(); }
}
function hideLock(){ clearInterval(pc && pc.timer); $("lock").hidden = true; document.body.classList.remove("hide"); pc = null; }
function drawLock(){
  const step2 = pc.mode === "new" && pc.first;
  $("lockTitle").textContent = pc.mode === "new" ? (step2 ? tr("pin_repeat") : (pc.backup ? tr("bio_backup") : tr("pin_new"))) : tr("pin_enter");
  [...$("lockDots").children].forEach((d, i) => d.classList.toggle("on", i < pc.buf.length));
  const pad = $("lockPad"); pad.innerHTML = "";
  const mk = (txt, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; if (cls) b.className = cls; b.onclick = fn; pad.appendChild(b); return b; };
  for (let i = 1; i <= 9; i++) mk(String(i), "", () => digit(String(i)));
  if (pc.mode === "unlock" || pc.backup) mk("", "ghost", () => {}).disabled = true; else mk(tr("pin_cancel"), "ghost", () => hideLock());
  mk("0", "", () => digit("0")); mk("⌫", "ghost", () => { if (pc && !pc.busy) { pc.buf = pc.buf.slice(0, -1); drawLock(); } });
  const bb = $("lockBioBox"); bb.innerHTML = "";
  if (pc.mode === "unlock" && prefs.bio) { bb.innerHTML = `<button class="btn" type="button">${esc(tr("bio_unlock"))}</button>`; bb.firstChild.onclick = () => tryBio(true); }
  const fb = $("lockForgotBox");
  if (pc.mode === "unlock" && !fb.firstChild) { fb.innerHTML = `<button class="link" type="button">${esc(tr("pin_forgot"))}</button>`; fb.firstChild.onclick = forgot; }
}
function startWait(){
  clearInterval(pc.timer);
  const tick = () => { const s = Math.ceil((failState().until - Date.now()) / 1000);
    if (s <= 0) { clearInterval(pc.timer); pc.busy = false; $("lockMsg").textContent = ""; document.querySelectorAll("#lockPad button:not(.ghost)").forEach(b => b.disabled = false); return; }
    pc.busy = true; $("lockMsg").textContent = tr("pin_wait").replace("{s}", s); document.querySelectorAll("#lockPad button:not(.ghost)").forEach(b => b.disabled = true); };
  tick(); pc.timer = setInterval(tick, 500);
}
function digit(d){
  if (!pc || pc.busy || pc.buf.length >= 4) return;
  pc.buf += d; $("lockMsg").textContent = ""; drawLock();
  if (pc.buf.length === 4) { pc.busy = true; setTimeout(submit, 120); }
}
function bad(msg){ const dots = $("lockDots"); dots.classList.remove("shake"); void dots.offsetWidth; dots.classList.add("shake"); $("lockMsg").textContent = msg; if (navigator.vibrate) navigator.vibrate(60); }
async function submit(){
  const code = pc.buf;
  try {
    if (pc.mode === "new") {
      if (!pc.first) { pc.first = code; pc.buf = ""; pc.busy = false; drawLock(); return; }
      if (code !== pc.first) { pc.first = ""; pc.buf = ""; pc.busy = false; drawLock(); bad(tr("pin_mismatch")); return; }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      prefs.pin = {salt:toB64(salt), hash:await hashPin(code, salt)}; prefs.secAsked = true; savePrefs(); store.set("pinfail", {n:0, until:0});
      hideLock(); renderDrawer(); toast(tr("pin_done")); return;
    }
    const ok = (await hashPin(code, fromB64(prefs.pin.salt))) === prefs.pin.hash;
    if (ok) { store.set("pinfail", {n:0, until:0}); const cb = pc.onOk; hideLock(); if (cb) cb(); return; }
    const f = failState(); f.n++;
    if (f.n % 5 === 0) f.until = Date.now() + Math.min(30 * 2 ** (f.n / 5 - 1), 900) * 1000;
    store.set("pinfail", f); pc.buf = ""; pc.busy = false; drawLock(); bad(tr("pin_wrong"));
    if (f.until > Date.now()) startWait();
  } catch { pc.buf = ""; pc.busy = false; drawLock(); bad(tr("pin_nocrypto")); }
}
function forgot(){
  const fb = $("lockForgotBox");
  fb.innerHTML = `<div class="confirm"><div class="confirm-title">${esc(tr("reset_q"))}</div><p>${esc(tr("pin_forgot_txt"))}</p><div class="btn-row"><button class="btn" id="fNo" type="button">${esc(tr("pin_cancel"))}</button><button class="btn danger-solid" id="fYes" type="button">${esc(tr("pin_forgot_yes"))}</button></div></div>`;
  $("fNo").onclick = () => { fb.innerHTML = ""; drawLock(); };
  $("fYes").onclick = () => { items = []; saveItems(); delete prefs.pin; delete prefs.bio; savePrefs(); store.set("pinfail", {n:0, until:0}); state.armed = null; hideLock(); resetForm(); renderAll(); if (!prefs.asked) openWelcome(); };
}
function renderPinBox(){
  const box = $("pinBox");
  if (!prefs.pin) { box.innerHTML = `<div class="muted tiny" style="margin-bottom:8px">${esc(tr("pin_off"))}</div><button class="btn wide" type="button">${esc(tr("pin_set"))}</button>`;
    box.querySelector("button").onclick = () => { closeDrawer(); setTimeout(() => showLock("new"), 260); }; return; }
  box.innerHTML = `<div class="muted tiny" style="margin-bottom:8px">${esc(tr("pin_on"))}</div><div class="btn-row"><button class="btn" id="pChg" type="button">${esc(tr("pin_change"))}</button><button class="btn danger" id="pRm" type="button">${esc(tr("pin_remove"))}</button></div>`;
  if (bioOK) { const r = document.createElement("div"); r.style.marginTop = "10px";
    r.innerHTML = `<div class="muted tiny" style="margin-bottom:8px">${esc(prefs.bio ? tr("bio_on") : "")}</div><button class="btn wide" type="button">${esc(prefs.bio ? tr("bio_disable") : tr("bio_enable"))}</button>`;
    r.querySelector("button").onclick = async () => { if (prefs.bio) { delete prefs.bio; savePrefs(); renderDrawer(); return; }
      try { await bioRegister(); toast(tr("bio_done")); } catch { toast(tr("bio_err")); } renderDrawer(); };
    box.appendChild(r); }
  $("pChg").onclick = () => { closeDrawer(); setTimeout(() => showLock("check", () => showLock("new")), 260); };
  $("pRm").onclick = () => { closeDrawer(); setTimeout(() => showLock("check", () => { delete prefs.pin; delete prefs.bio; savePrefs(); renderDrawer(); toast(tr("pin_gone")); }), 260); };
}
document.addEventListener("keydown", e => { if (pc && !$("lock").hidden) { if (/^\d$/.test(e.key)) digit(e.key); else if (e.key === "Backspace" && !pc.busy) { pc.buf = pc.buf.slice(0, -1); drawLock(); } } });

/* ---------- finn abonnement (katalog) ---------- */
const CAT = CATALOG.map(([name, cat, reg, aliases, prices], idx) => ({
  name, cat, idx, prices, global:reg === "*", regions:reg === "*" ? [] : reg.split(" "),
  nn:norm(name), al:aliases.split("|").map(norm).filter(Boolean),
  pl:[...new Set(Object.values(prices).flatMap(p => p[2].map(x => x[0])))],
}));
const planLabel = p => p.replace(/%ads/g, tr("p_ads")).replace(/%fam/g, tr("p_fam")).replace(/%stud/g, tr("p_stud")).replace(/%ind/g, tr("p_ind")).replace(/%yr/g, tr("p_yr")).replace(/%mo/g, tr("p_mo")).trim();
const availIn = (e, r) => e.global || e.regions.includes(r);
let sh = {cat:"all", open:"", active:-1, q:""};
/* Nettoppslag: appen spør nettsøket (Worker) om nivåer og priser for det du har skrevet. */
const web = {q:"", state:"idle", res:null, err:"", cache:{}};
const webQuery = () => $("shSearch").value.trim();
async function webLookup(){
  const q = webQuery(); if (q.length < 2) return;
  const key = norm(q) + "|" + prefs.lang + "|" + prefs.cur;
  if (web.cache[key]) { Object.assign(web, {q, state:"done", res:web.cache[key]}); return renderSheet(); }
  Object.assign(web, {q, state:"loading", res:null, err:""}); renderSheet();
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 55000);
  try {
    const r = await fetch(LOOKUP_URL, {method:"POST", headers:{"content-type":"application/json"}, signal:ctl.signal,
      body:JSON.stringify({q, lang:prefs.lang, country:userRegion() || "", cur:prefs.cur})});
    const j = await r.json().catch(() => ({}));
    if (webQuery() !== q) return;                                   // brukeren har endret søket underveis
    if (r.status === 429) { Object.assign(web, {state:"error", err:"web_limit"}); }
    else if (!r.ok) { Object.assign(web, {state:"error", err:"web_err"}); }
    else { const plans = (j.plans || []).map(p => ({...p, cur:normCur(p.cur)})).filter(p => p.cur && isFinite(p.price) && CYCLES.includes(p.cyc));
      const res = j.found && plans.length ? {...j, plans} : {found:false, plans:[]}; web.cache[key] = res; Object.assign(web, {state:"done", res}); }
  } catch { if (webQuery() !== q) return; Object.assign(web, {state:"error", err:"web_err"}); }
  finally { clearTimeout(timer); }
  renderSheet();
}
function webPick(res, p){
  const nm = res.name || web.q, pl = p.plan || "";
  const name = !pl || norm(pl).includes(norm(nm)) ? (pl || nm) : `${nm} ${pl}`;
  pickCatalog({name, cat:CAT_ORDER.includes(res.cat) ? res.cat : null}, {plan:"", price:p.price, cyc:p.cyc, cur:p.cur}, null);
}
const googleUrl = q => "https://www.google.com/search?q=" + encodeURIComponent(q + " " + tr("web_q")) + "&hl=" + prefs.lang;
function webBlock(list, q){
  const g = document.createElement("div"); g.className = "sh-group"; g.textContent = "🌐  " + tr("web_found"); list.appendChild(g);
  if (web.state === "loading") { const d = document.createElement("div"); d.className = "sh-web-loading"; d.setAttribute("role", "status");
    d.innerHTML = `<i class="spin" aria-hidden="true"></i><span>${esc(tr("web_loading").replace("{q}", q))}</span>`; list.appendChild(d); return; }
  if (web.state === "error") { const d = document.createElement("div"); d.className = "sh-empty"; d.textContent = tr(web.err); list.appendChild(d);
    const b = document.createElement("button"); b.type = "button"; b.className = "sh-row custom"; b.innerHTML = `<span class="sh-av" style="background:var(--track)">↻</span><span class="sh-main"><b>${esc(tr("web_retry"))}</b></span>`;
    b.onclick = webLookup; list.appendChild(b); return; }
  const res = web.res; if (!res || !res.found) { const d = document.createElement("div"); d.className = "sh-empty"; d.textContent = tr("web_none").replace("{q}", q); list.appendChild(d); return; }
  const cat = CAT_ORDER.includes(res.cat) ? res.cat : null;
  const head = document.createElement("div"); head.className = "sh-row web-head";
  head.innerHTML = `<span class="sh-av" style="background:${cat ? `hsl(${CATICON[cat][1]} 70% 50% / .18)` : "var(--track)"}">${cat ? CATICON[cat][0] : "🌐"}</span><span class="sh-main"><b>${esc(res.name || q)}</b><small>${res.plans.length} ${esc(tr("cat_plans"))}${res.checked ? " · " + esc(tr("cat_checked").replace("{d}", res.checked.slice(5, 7) + "/" + res.checked.slice(0, 4))) : ""}</small></span>`;
  list.appendChild(head);
  res.plans.forEach(p => {
    const b = document.createElement("button"); b.type = "button"; b.className = "sh-plan web-plan";
    const approx = p.cur !== prefs.cur ? `<small class="approx">≈ ${esc(money(conv(p.price, p.cur, prefs.cur)))}</small>` : "";
    b.innerHTML = `<span>${esc(p.plan || res.name || q)}</span><span class="sh-pp">${esc(money(p.price, p.cur))} <small>${esc(tr("cyc_name")[p.cyc])}</small>${approx}</span>`;
    b.onclick = () => webPick(res, p); list.appendChild(b);
  });
  const srcs = [...new Set(res.plans.map(p => p.url).filter(Boolean))].slice(0, 3);
  const n = document.createElement("div"); n.className = "sh-web-note";
  n.append(document.createTextNode((res.note ? res.note + " " : "") + tr("web_note")));
  srcs.forEach(u => { let host = u; try { host = new URL(u).hostname.replace(/^www\./, ""); } catch {}
    n.append(document.createTextNode(" · " + tr("web_src") + ": ")); const l = document.createElement("a"); l.href = u; l.target = "_blank"; l.rel = "noopener noreferrer"; l.textContent = host; n.appendChild(l); });
  list.appendChild(n);
}
function priceRegion(e, sel){
  if (sel !== "ALL" && availIn(e, sel)) return e.prices[sel] ? sel : null;
  const u = userRegion();
  if (u && availIn(e, u)) return e.prices[u] ? u : null;
  const order = [...new Set([...(u ? [u] : []), "US", "GB", "DE", ...CATALOG_REGIONS])];
  return order.find(r => e.prices[r] && (e.global || e.regions.includes(r))) || null;
}
function openSheet(){
  $("shTitle").textContent = tr("cat_title"); $("shSearch").placeholder = tr("cat_search"); $("shNote").textContent = tr("cat_note");
  $("shSearch").value = ""; $("shClear").hidden = true; sh = {cat:"all", open:"", active:-1, q:""}; web.state = "idle";
  $("shFilters").hidden = true; $("shFilter").classList.remove("on"); $("shFilter").setAttribute("aria-expanded", "false");
  renderChips(); renderSheet(); $("sheet").hidden = false; document.body.classList.add("noscroll"); $("shList").scrollTop = 0;
  if (!matchMedia("(pointer:coarse)").matches) setTimeout(() => $("shSearch").focus(), 50);
}
function closeSheet(){ $("sheet").hidden = true; syncScroll(); }
function chip(label, on, fn){ const b = document.createElement("button"); b.type = "button"; b.className = "fchip" + (on ? " on" : ""); b.setAttribute("role", "tab"); b.setAttribute("aria-selected", on ? "true" : "false"); b.innerHTML = label; b.onclick = fn; return b; }
function renderChips(){
  const rr = $("shRegions"); rr.innerHTML = "";
  const u = userRegion(), order = [...(u ? [u] : []), "ALL", ...CATALOG_REGIONS.filter(r => r !== u)];
  order.forEach(r => rr.appendChild(chip(r === "ALL" ? `🌍 ${esc(tr("all_countries"))}` : `${regionFlag(r)} ${esc(regionName(r))}`, prefs.catRegion === r,
    () => { prefs.catRegion = r; savePrefs(); sh.open = ""; renderChips(); renderSheet(); })));
  const cr = $("shCats"); cr.innerHTML = "";
  cr.appendChild(chip(esc(tr("all_cats")), sh.cat === "all", () => { sh.cat = "all"; renderChips(); renderSheet(); }));
  CAT_ORDER.forEach(c => cr.appendChild(chip(`${CATICON[c][0]} ${esc(tr("cats")[c])}`, sh.cat === c, () => { sh.cat = sh.cat === c ? "all" : c; renderChips(); renderSheet(); })));
  const on = rr.querySelector(".on"); if (on && !$("shFilters").hidden) on.scrollIntoView({block:"nearest", inline:"nearest"});
  updateFilterBtn();
}
function updateFilterBtn(){
  const active = sh.cat !== "all" || prefs.catRegion !== (userRegion() || "ALL"), b = $("shFilter");
  b.querySelector(".dot").hidden = !active || !$("shFilters").hidden; b.setAttribute("aria-label", tr("filter")); b.title = tr("filter");
}
$("shFilter").onclick = () => { const f = $("shFilters"); f.hidden = !f.hidden; $("shFilter").classList.toggle("on", !f.hidden); $("shFilter").setAttribute("aria-expanded", String(!f.hidden)); updateFilterBtn(); };
function scoreEntry(e, q){
  const catN = norm(tr("cats")[e.cat]);
  const full = Math.max(matchScore(q, e.nn), ...e.al.map(a => matchScore(q, a) * .96));
  let s = full, plan = null;
  const terms = q.split(" ").filter(Boolean);
  if (terms.length > 1 || !s) {
    let sum = 0, ok = true;
    for (const t of terms) {
      const name = Math.max(matchScore(t, e.nn), ...e.al.map(a => matchScore(t, a) * .96));
      const pm = e.pl.map(p => [p, matchScore(t, norm(planLabel(p)))]).sort((a, b) => b[1] - a[1])[0];
      const ts = Math.max(name, matchScore(t, catN) * .5, pm ? pm[1] * .45 : 0);
      if (pm && pm[1] >= 82 && pm[1] * .45 >= name) plan = pm[0];
      if (!ts) { ok = false; break; } sum += ts;
    }
    if (ok) s = Math.max(s, sum / terms.length * (terms.length > 1 ? .95 : 1));
  }
  if (!s && matchScore(q, catN) >= 82) s = 36;
  return [s, plan];
}
function highlight(name, qRaw){
  const q = qRaw.trim(); if (!q) return esc(name);
  const i = name.toLowerCase().indexOf(q.toLowerCase());
  return i < 0 ? esc(name) : esc(name.slice(0, i)) + "<mark>" + esc(name.slice(i, i + q.length)) + "</mark>" + esc(name.slice(i + q.length));
}
function isAdded(e){ return items.some(i => { const n = norm(i.name); return n === e.nn || n.startsWith(e.nn + " "); }); }
function renderSheet(){
  const qRaw = $("shSearch").value, q = norm(qRaw), list = $("shList"), sel = prefs.catRegion;
  sh.q = q; sh.active = -1; list.innerHTML = "";
  let rows;
  if (q) {
    const u = userRegion();
    rows = CAT.map(e => { const [s, plan] = scoreEntry(e, q); if (!s) return null;
        let b = s; if (sel !== "ALL" && availIn(e, sel)) b += 6; else if (u && availIn(e, u)) b += 4; if (!e.global && sel !== "ALL" && !availIn(e, sel)) b -= 6;
        return {e, s:b, plan}; })
      .filter(Boolean).filter(x => sh.cat === "all" || x.e.cat === sh.cat).sort((a, b) => b.s - a.s || a.e.idx - b.e.idx);
    sh.hit = null; if (rows.length && rows[0].plan && !sh.open) { sh.open = rows[0].e.name; sh.hit = rows[0].plan; }
    const strong = rows.filter(x => x.s >= 50); if (strong.length >= 3) rows = rows.filter(x => x.s >= 30);
  } else {
    rows = CAT.filter(e => (sel === "ALL" || availIn(e, sel)) && (sh.cat === "all" || e.cat === sh.cat))
      .sort((a, b) => CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat) || a.idx - b.idx)
      .map(e => ({e, s:0}));
  }
  $("shInfo").textContent = q ? `${tr("hits").replace("{n}", rows.length)}${sel !== "ALL" ? " · " + tr("search_all") : ""}` : "";
  const custom = () => { const b = document.createElement("button"); b.type = "button"; b.className = "sh-row custom";
    b.innerHTML = `<span class="sh-av" style="background:var(--track)">＋</span><span class="sh-main"><b>${esc(qRaw.trim())}</b><small>${esc(tr("cat_custom").replace("{q}", qRaw.trim()))}</small></span>`;
    b.onclick = () => pickCatalog({name:qRaw.trim(), cat:null}, null, null); list.appendChild(b); };
  /* Når katalogen ikke har tjenesten: åpne et nettsøk etter pris i nettleseren. */
  const webRow = () => { const auto = !!LOOKUP_URL && web.state === "idle"; const b = document.createElement("button"); b.type = "button"; b.className = "sh-row custom web";
    b.innerHTML = `<span class="sh-av" style="background:var(--track)">🌐</span><span class="sh-main"><b>${esc(tr(auto ? "web_title" : (LOOKUP_URL ? "web_google" : "web_title")).replace("{q}", qRaw.trim()))}</b><small>${esc(tr(auto ? "web_sub2" : (LOOKUP_URL ? "web_sub" : "web_sub")))}</small></span><span class="sh-plus">${auto ? "→" : "↗"}</span>`;
    b.onclick = () => { if (auto) webLookup(); else window.open(googleUrl(qRaw.trim()), "_blank", "noopener"); };
    list.appendChild(b); };
  const extras = () => { custom(); webRow(); };
  if (q && LOOKUP_URL && web.state !== "idle" && web.q === qRaw.trim()) webBlock(list, qRaw.trim());
  if (q && !rows.length) { const p = document.createElement("div"); p.className = "sh-empty"; p.textContent = tr("no_hits").replace("{q}", qRaw.trim()); list.appendChild(p); extras(); return; }
  if (q && rows.length <= 2) extras();
  if (!q) { const b = document.createElement("button"); b.type = "button"; b.className = "sh-row csv-open";
    b.innerHTML = `<span class="sh-av">📄</span><span class="sh-main"><b>${esc(tr("csv_row"))}</b><small>${esc(tr("csv_sub").split(". ")[0].replace(/\.$/, ""))}</small></span><span class="sh-plus">›</span>`;
    b.onclick = () => { closeSheet(); openCsv(); }; list.appendChild(b); }
  let last = "";
  rows.forEach(({e}) => {
    if (!q && sh.cat === "all" && e.cat !== last) { last = e.cat; const g = document.createElement("div"); g.className = "sh-group"; g.textContent = `${CATICON[e.cat][0]}  ${tr("cats")[e.cat]}`; list.appendChild(g); }
    const pr = priceRegion(e, sel), P = pr ? e.prices[pr] : null, plans = P ? P[2] : [];
    const many = plans.length > 1, open = many && sh.open === e.name, added = isAdded(e);
    const flags = e.global ? "" : `<span class="flags">${e.regions.slice(0, 3).map(regionFlag).join("")}${e.regions.length > 3 ? "…" : ""}</span>`;
    let sub;
    if (!P) {
      const u = sel !== "ALL" ? sel : userRegion();
      sub = Object.keys(e.prices).length && u ? tr("no_price").replace("{c}", regionName(u)) : tr("cats")[e.cat];
    } else {
      const [cur, d] = P, cheapest = plans.reduce((m, p) => Math.min(m, p[1] / (p[2] || 1)), Infinity);
      const first = plans[0], cyc = first[2] || 1;
      const priceTxt = many ? `${plans.length} ${tr("cat_plans")} · ${tr("cat_from")} ${money(cheapest, cur)}` : `${money(first[1], cur)} ${tr("cyc_name")[cyc]}`;
      const approx = cur !== prefs.cur ? ` (≈ ${money(conv(many ? cheapest : first[1], cur, prefs.cur))})` : "";
      const home = sel !== "ALL" ? sel : userRegion();
      sub = `${pr !== home ? regionFlag(pr) + " " : ""}${priceTxt}${approx} · ${d ? tr("cat_checked").replace("{d}", d) : tr("cat_est")}`;
    }
    const b = document.createElement("button"); b.type = "button"; b.className = "sh-row" + (open ? " open" : "");
    b.innerHTML = `<span class="sh-av" style="background:hsl(${CATICON[e.cat][1]} 70% 50% / .18)">${CATICON[e.cat][0]}</span><span class="sh-main"><b>${highlight(e.name, q ? qRaw : "")}${flags}</b><small>${esc(sub)}</small></span>${added ? `<span class="sh-added">✓ ${esc(tr("added"))}</span>` : ""}<span class="sh-plus">${many ? (open ? "−" : "▾") : "+"}</span>`;
    b.setAttribute("aria-expanded", many ? String(open) : "false");
    b.onclick = () => { if (many) { sh.open = open ? "" : e.name; renderSheet(); const el = list.querySelector(".sh-row.open"); if (el) el.scrollIntoView({block:"nearest"}); } else pickCatalog(e, P ? firstPlan(P) : null, P ? P[1] : null); };
    list.appendChild(b);
    if (open) plans.forEach(pl => {
      const [pn, price, cyc = 1] = pl, cur = P[0];
      const p = document.createElement("button"); p.type = "button"; p.className = "sh-plan" + (q && sh.hit === pn ? " hit" : "");
      const approx = cur !== prefs.cur ? `<small class="approx">≈ ${esc(money(conv(price, cur, prefs.cur)))}</small>` : "";
      p.innerHTML = `<span>${esc(planLabel(pn) || e.name)}</span><span class="sh-pp">${esc(money(price, cur))} <small>${esc(tr("cyc_name")[cyc])}</small>${approx}</span>`;
      p.onclick = () => pickCatalog(e, {plan:pn, price, cyc, cur}, P[1]); list.appendChild(p); });
  });
  if (q && rows.length > 2) extras();
  function firstPlan(P){ const [pn, price, cyc = 1] = P[2][0]; return {plan:pn, price, cyc, cur:P[0]}; }
}
function pickCatalog(e, p, date){
  const plan = p && p.plan ? planLabel(p.plan) : "";
  if (p && isFinite(p.price) && p.price >= 0 && CYCLES.includes(p.cyc)) { quickAdd({name:plan ? `${e.name} ${plan}` : e.name, price:Math.round(p.price * 100) / 100, cur:p.cur, cycle:p.cyc, cat:e.cat ? tr("cats")[e.cat] : ""}); return; }
  state.editId = null; $("formErr").textContent = "";
  $("fName").value = plan ? `${e.name} ${plan}` : e.name;
  $("fCat").value = e.cat ? tr("cats")[e.cat] : "";
  if (p) { $("fPrice").value = priceStr(p.price); state.formCur = p.cur; state.cycle = p.cyc; }
  else { $("fPrice").value = ""; state.formCur = prefs.cur; state.cycle = 1; }
  closeSheet(); renderForm(); renderSegs(); openForm(p ? null : "fPrice");
}
function moveActive(d){
  const els = [...$("shList").querySelectorAll(".sh-row:not(.csv-open), .sh-plan")]; if (!els.length) return;
  sh.active = Math.max(0, Math.min(els.length - 1, sh.active + d));
  els.forEach((el, i) => el.classList.toggle("active", i === sh.active)); els[sh.active].scrollIntoView({block:"nearest"});
}
$("btnCatalog").onclick = openSheet; $("shClose").onclick = closeSheet;
$("shSearch").addEventListener("input", () => { if (web.q !== webQuery()) web.state = "idle"; $("shClear").hidden = !$("shSearch").value; sh.open = ""; renderSheet(); $("shList").scrollTop = 0; });
$("shClear").onclick = () => { $("shSearch").value = ""; $("shClear").hidden = true; sh.open = ""; renderSheet(); $("shSearch").focus(); };
$("shSearch").addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
  else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
  else if (e.key === "Enter") { e.preventDefault();
    if (sh.active < 0 && LOOKUP_URL && webQuery().length >= 2) { webLookup(); return; }      // Enter = søk på nettet
    const els = [...$("shList").querySelectorAll(".sh-row:not(.csv-open), .sh-plan")]; const t = els[sh.active >= 0 ? sh.active : 0]; if (t) t.click(); }
});
$("sheet").addEventListener("click", e => { if (e.target === $("sheet")) closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { if (!$("picker").hidden) closePicker(); else if (!$("sheet").hidden) closeSheet(); else if (!$("csvSheet").hidden) closeCsv(); else if (!$("formSheet").hidden) closeForm(); } });
$("fCurBtn").onclick = e => { e.preventDefault(); openCurPicker(true); };

/* ---------- import fra kontoutskrift (CSV) ---------- */
const csv = {sug:[]};
/* Kobler banktekst til katalogen bare når hele tjenestenavnet står der ("DISNEY PLUS", "NETFLIX.COM"). */
function catalogFor(raw){
  const t = " " + norm(raw) + " "; let best = null, len = 0;
  for (const e of CAT) for (const a of [e.nn, ...e.al]) if (a && a.length >= 4 && a.length > len && t.includes(" " + a + " ")) { best = e; len = a.length; }
  return best;
}
function csvSuggest(a){
  const have = (n, loose) => { const x = norm(n); return items.some(i => { const y = norm(i.name); return y === x || (loose && (y.startsWith(x + " ") || x.startsWith(y + " "))); }); };
  const out = [];
  for (const g of a.groups) {
    const e = catalogFor(g.raw);
    if (!g.cycle && !(e && g.n <= 2)) continue;
    const name = e ? e.name : g.label; if (!name || have(name, !!e)) continue;
    out.push({name, cat:e ? tr("cats")[e.cat] : "", icon:e ? CATICON[e.cat][0] : "💳", hue:e ? CATICON[e.cat][1] : null, price:Math.round(g.price * 100) / 100, cycle:g.cycle || 1, n:g.n, maybe:!g.cycle,
      on:!!g.cycle && (!!e || (g.n >= 3 && g.spread <= g.price * .01)), rank:(e ? 2 : 0) + (g.cycle ? 1 : 0)});
  }
  return out.sort((x, y) => y.rank - x.rank || y.n - x.n);
}
function openCsv(){
  $("csvTitle").textContent = tr("csv_title"); $("csvSub").textContent = tr("csv_sub"); $("csvBody").innerHTML = ""; $("csvAdd").hidden = true;
  $("csvPick").textContent = tr("csv_pick"); $("csvPick").className = "btn primary wide"; $("csvSheet").hidden = false; syncScroll();
}
function closeCsv(){ $("csvSheet").hidden = true; syncScroll(); }
function csvMsg(txt){ $("csvBody").innerHTML = ""; const d = document.createElement("div"); d.className = "csv-empty"; d.textContent = txt; $("csvBody").appendChild(d); $("csvAdd").hidden = true; $("csvPick").textContent = tr("csv_again"); $("csvPick").className = "btn wide"; }
function csvCount(){ const n = csv.sug.filter(s => s.on).length; $("csvAdd").textContent = tr("csv_add").replace("{n}", n); $("csvAdd").disabled = !n; $("csvAdd").style.opacity = n ? "" : ".4"; }
function csvRender(a){
  csv.sug = csvSuggest(a); const body = $("csvBody"); body.innerHTML = "";
  const fmt = d => d ? d.toLocaleDateString(prefs.lang, {month:"short", year:"numeric", timeZone:"UTC"}) : "";
  const st = document.createElement("div"); st.className = "csv-stat"; st.textContent = tr("csv_read").replace("{n}", a.count).replace("{a}", fmt(a.from)).replace("{b}", fmt(a.to)); body.appendChild(st);
  $("csvPick").textContent = tr("csv_again"); $("csvPick").className = "btn wide";
  if (!csv.sug.length) { const d = document.createElement("div"); d.className = "csv-empty"; d.textContent = tr("csv_none"); body.appendChild(d); $("csvAdd").hidden = true; return; }
  $("csvSub").textContent = tr("csv_found");
  csv.sug.forEach(s => {
    const l = document.createElement("label"); l.className = "csv-row";
    l.innerHTML = `<input type="checkbox"${s.on ? " checked" : ""}><span class="sh-av" style="background:${s.hue === null ? "var(--track)" : `hsl(${s.hue} 70% 50% / .18)`}">${s.icon}</span><span class="sh-main"><b>${esc(s.name)}${s.maybe ? `<span class="csv-maybe">${esc(tr("csv_maybe"))}</span>` : ""}</b><small>${esc(money(s.price, prefs.cur))} ${esc(tr("cyc_name")[s.cycle])} · ${s.n} ${esc(tr("csv_seen"))}</small></span>`;
    l.querySelector("input").onchange = e => { s.on = e.target.checked; csvCount(); }; body.appendChild(l);
  });
  $("csvAdd").hidden = false; csvCount();
}
$("csvPick").onclick = () => $("fileCsv").click();
$("fileCsv").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { if (f.size > 8e6) throw 0; const a = Statement.analyze(await f.arrayBuffer()); if (!a.count) throw 0; csvRender(a); }
  catch { csvMsg(tr("csv_err")); }
};
$("csvAdd").onclick = () => {
  const add = csv.sug.filter(s => s.on).map(s => ({id:newId(), name:s.name, price:s.price, cur:prefs.cur, cycle:s.cycle, cat:s.cat})); if (!add.length) return;
  items.push(...add); saveItems(); closeCsv(); renderAll();
  const ids = new Set(add.map(x => x.id));
  toast(tr("csv_done").replace("{n}", add.length), [{label:tr("undo"), fn:() => { items = items.filter(i => !ids.has(i.id)); saveItems(); renderAll(); }}]);
};
$("csvClose").onclick = closeCsv; $("csvSheet").addEventListener("click", e => { if (e.target === $("csvSheet")) closeCsv(); });
$("btnCsv").onclick = () => { closeDrawer(); setTimeout(openCsv, 220); };

/* ---------- oppdateringsvarsel (Windows-appen) ---------- */
if (window.watchrUpdater) {
  let dismissed = false;
  window.watchrUpdater.onState(u => {
    if (!u || (dismissed && u.state !== "ready")) return;
    const ready = u.state === "ready", el = $("upd"), pct = Math.max(0, Math.min(100, Math.round(u.percent || 0)));
    el.hidden = false; el.dataset.state = u.state;
    $("updTitle").textContent = tr(ready ? "upd_ready" : "upd_found").replace("{v}", u.version || "");
    $("updSub").textContent = ready ? tr("upd_sub") : `${tr("upd_dl")}${pct ? " · " + pct + " %" : ""}`;
    $("updBar").hidden = ready; $("updFill").style.width = Math.max(pct, 6) + "%";
    $("updAct").hidden = !ready; $("updNow").textContent = tr("upd_now"); $("updLater").textContent = tr("upd_later");
    if (ready) { dismissed = false; }
  });
  if (window.watchrUpdater.version) window.watchrUpdater.version().then(v => { $("sigVer").textContent = " " + v; }).catch(() => {});
  $("updNow").onclick = () => window.watchrUpdater.restart();
  $("updLater").onclick = () => { dismissed = true; $("upd").hidden = true; };
}

/* ---------- oppsett av lås ---------- */
async function openSec(){
  bioOK = await bioAvailable();
  $("secTitle").textContent = tr("sec_title"); $("secSub").textContent = tr("sec_sub"); $("secBio").textContent = tr("sec_bio"); $("secPin").textContent = tr("sec_pin"); $("secSkip").textContent = tr("sec_skip");
  $("secBio").hidden = !bioOK; $("sec").hidden = false;
}
function closeSec(){ prefs.secAsked = true; savePrefs(); $("sec").hidden = true; }
$("secSkip").onclick = closeSec;
$("secPin").onclick = () => { closeSec(); showLock("new"); };
$("secBio").onclick = async () => {
  try { await bioRegister(); closeSec(); showLock("new"); pc.backup = true; drawLock(); }
  catch { closeSec(); toast(tr("bio_err")); showLock("new"); }
};

/* ---------- oppstart ---------- */
$("burger").onclick = openDrawer; $("drawerClose").onclick = closeDrawer; $("scrim").onclick = closeDrawer;
$("btnSave").onclick = save; $("btnCancel").onclick = closeForm; $("btnDelete").onclick = del;
$("formClose").onclick = closeForm;
$("formSheet").addEventListener("click", e => { if (e.target === $("formSheet")) closeForm(); });
$("composer").onclick = openSheet; $("composerAdd").onclick = newItem;
$("fName").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("fPrice").focus(); } });
$("fPrice").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("fCat").focus(); } });
$("fCat").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); save(); } });
$("hello").onclick = openWelcome; $("btnName").onclick = () => { closeDrawer(); setTimeout(openWelcome, 260); };
$("wOk").onclick = () => closeWelcome($("wName").value); $("wSkip").onclick = () => closeWelcome();
$("wName").addEventListener("keydown", e => { if (e.key === "Enter") closeWelcome($("wName").value); if (e.key === "Escape") closeWelcome(); });
$("btnExport").onclick = exportData; $("btnImport").onclick = () => $("fileImport").click();
$("fileImport").onchange = e => { if (e.target.files[0]) importData(e.target.files[0]); e.target.value = ""; };
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("drawer").classList.contains("open") && $("picker").hidden) closeDrawer(); });
let hiddenAt = 0;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { hiddenAt = Date.now(); if (prefs.pin) document.body.classList.add("hide"); }
  else { fetchRates(false); if (applyAuto()) { savePrefs(); applyLang(); renderAll(); }
    if (prefs.pin && !isLocked() && Date.now() - hiddenAt > 30000) { $("welcome").hidden = true; closeDrawer(); closeSheet(); closePicker(); closeForm(); showLock("unlock"); }
    document.body.classList.remove("hide"); }
});
savePrefs(); saveItems();
state.formCur = prefs.cur;
applyTheme(); applyLang(); renderAll();
if (prefs.bio && !prefs.pin) { delete prefs.bio; savePrefs(); }
bioAvailable().then(v => { bioOK = v; });
if (prefs.pin) showLock("unlock", () => { if (!prefs.asked) openWelcome(); });
else if (!prefs.asked) openWelcome();
else if (!prefs.secAsked) openSec();
fetchRates(false);
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
