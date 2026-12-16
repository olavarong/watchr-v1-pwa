"use strict";
/* WATCHR – abonnementsoversikt (PWA). Alt lagres lokalt på enheten. */
const T = {
  no: {
    auto:"Automatisk (telefon)",cat_plans:"nivåer",cat_from:"fra",cat_checked:"pris sjekket {d}",cat_est:"uverifisert anslag",cat_btn:"Velg fra liste",cat_title:"Vanlige abonnementer",cat_search:"Søk etter tjeneste…",cat_note:"Priser i kroner hentet fra tjenestenes sider og nyhetssaker. De kan ha endret seg, så sjekk og juster selv.",cat_custom:"Legg til «{q}»",sec_title:"Lås appen",sec_sub:"Beskytt abonnementene dine med Face ID / Touch ID eller en 4-sifret kode.",sec_bio:"Bruk Face ID / Touch ID",sec_pin:"Bruk 4-sifret kode",sec_skip:"Ikke nå",bio_unlock:"Bruk Face ID / Touch ID",bio_fail:"Biometri mislyktes. Bruk koden.",bio_backup:"Velg en reservekode",bio_on:"Face ID / Touch ID er på",bio_enable:"Slå på Face ID / Touch ID",bio_disable:"Slå av Face ID / Touch ID",bio_done:"Biometri aktivert",bio_err:"Kunne ikke aktivere biometri",s_pin:"Kode",pin_set:"Sett kode",pin_change:"Endre kode",pin_remove:"Fjern kode",pin_new:"Velg en 4-sifret kode",pin_repeat:"Gjenta koden",pin_enter:"Skriv inn koden",pin_wrong:"Feil kode",pin_mismatch:"Kodene var ikke like. Prøv igjen.",pin_wait:"For mange forsøk. Vent {s} sek.",pin_forgot:"Glemt kode?",pin_forgot_txt:"Hvis du nullstiller, slettes alle abonnementene og koden. Du kan importere en sikkerhetskopi etterpå.",pin_forgot_yes:"Slett alt og lås opp",pin_on:"Koden er aktiv",pin_off:"Ingen kode satt",pin_cancel:"Avbryt",pin_done:"Kode satt",pin_gone:"Kode fjernet",pin_nocrypto:"Kode krever HTTPS",hero:"Du bruker hver måned",per_year:"per år",sub_one:"abonnement",sub_many:"abonnementer",add_title:"Legg til abonnement",edit_title:"Rediger abonnement",
    name:"Navn",price:"Pris",cat:"Kategori",pays:"Betales",cyc:["Måned","Kvartal","År"],cyc_name:{1:"per måned",3:"per kvartal",12:"per år"},
    add_btn:"Legg til",save_btn:"Lagre endringer",cancel:"Avbryt",err_name:"Skriv inn et navn.",err_price:"Skriv inn en pris, for eksempel 149.",
    no_cat:"Uten kategori",other:"Andre",dist:"Fordeling per måned",list:"Dine abonnementer",sorts:["Dyrest","Navn","Kategori"],
    empty_t:"Ingen abonnementer ennå",empty_s:"Fyll ut skjemaet over for å starte.",no_data:"Ingenting å vise ennå.",in_month:"i måneden",
    edit:"Rediger",del:"Slett",confirm:"Trykk igjen for å slette",hello:"Hei, {n}",w_title:"Velkommen til WATCHR",w_sub:"Hva skal vi kalle deg?",w_ph:"Fornavn",
    w_btn:"Fortsett",w_skip:"Hopp over",settings:"Innstillinger",s_lang:"Språk",s_cur:"Valuta",s_theme:"Farge",themes:["Oransje","Indigo","Natt"],
    s_name:"Endre navn",s_data:"Data",reset:"Nullstill alle data",reset_q:"Er du sikker?",reset_txt:"Dette sletter alle abonnementene dine. Det kan ikke angres.",
    reset_yes:"Ja, slett alt",reset_no:"Avbryt",exp:"Eksporter",imp:"Importer",imp_ok:"Data importert",imp_err:"Kunne ikke lese filen",rate:"Kurs",updated:"oppdatert",
    curs:["Norske kroner","Euro","Amerikanske dollar"],loc:"nb-NO",deleted:"Slettet",saved:"Lagret"},
  en: {
    auto:"Automatic (phone)",cat_plans:"plans",cat_from:"from",cat_checked:"price checked {d}",cat_est:"unverified estimate",cat_btn:"Choose from list",cat_title:"Popular subscriptions",cat_search:"Search for a service…",cat_note:"Prices from the services’ own pages and news articles. They may have changed, so check and adjust.",cat_custom:"Add “{q}”",sec_title:"Lock the app",sec_sub:"Protect your subscriptions with Face ID / Touch ID or a 4-digit code.",sec_bio:"Use Face ID / Touch ID",sec_pin:"Use a 4-digit code",sec_skip:"Not now",bio_unlock:"Use Face ID / Touch ID",bio_fail:"Biometrics failed. Use the code.",bio_backup:"Choose a backup code",bio_on:"Face ID / Touch ID is on",bio_enable:"Turn on Face ID / Touch ID",bio_disable:"Turn off Face ID / Touch ID",bio_done:"Biometrics enabled",bio_err:"Could not enable biometrics",s_pin:"Passcode",pin_set:"Set passcode",pin_change:"Change passcode",pin_remove:"Remove passcode",pin_new:"Choose a 4-digit code",pin_repeat:"Repeat the code",pin_enter:"Enter your code",pin_wrong:"Wrong code",pin_mismatch:"The codes didn't match. Try again.",pin_wait:"Too many attempts. Wait {s} sec.",pin_forgot:"Forgot code?",pin_forgot_txt:"If you reset, all subscriptions and the code are deleted. You can import a backup afterwards.",pin_forgot_yes:"Delete everything and unlock",pin_on:"Passcode is on",pin_off:"No passcode set",pin_cancel:"Cancel",pin_done:"Passcode set",pin_gone:"Passcode removed",pin_nocrypto:"Passcode needs HTTPS",hero:"You spend every month",per_year:"per year",sub_one:"subscription",sub_many:"subscriptions",add_title:"Add subscription",edit_title:"Edit subscription",
    name:"Name",price:"Price",cat:"Category",pays:"Billed",cyc:["Month","Quarter","Year"],cyc_name:{1:"per month",3:"per quarter",12:"per year"},
    add_btn:"Add",save_btn:"Save changes",cancel:"Cancel",err_name:"Enter a name.",err_price:"Enter a price, for example 149.",
    no_cat:"No category",other:"Other",dist:"Monthly breakdown",list:"Your subscriptions",sorts:["Priciest","Name","Category"],
    empty_t:"No subscriptions yet",empty_s:"Fill in the form above to get started.",no_data:"Nothing to show yet.",in_month:"per month",
    edit:"Edit",del:"Delete",confirm:"Tap again to delete",hello:"Hi, {n}",w_title:"Welcome to WATCHR",w_sub:"What should we call you?",w_ph:"First name",
    w_btn:"Continue",w_skip:"Skip",settings:"Settings",s_lang:"Language",s_cur:"Currency",s_theme:"Color",themes:["Orange","Indigo","Night"],
    s_name:"Change name",s_data:"Data",reset:"Reset all data",reset_q:"Are you sure?",reset_txt:"This deletes all of your subscriptions. It cannot be undone.",
    reset_yes:"Yes, delete everything",reset_no:"Cancel",exp:"Export",imp:"Import",imp_ok:"Data imported",imp_err:"Could not read the file",rate:"Rate",updated:"updated",
    curs:["Norwegian krone","Euro","US dollar"],loc:"en-US",deleted:"Deleted",saved:"Saved"},
  nl: {
    auto:"Automatisch (telefoon)",cat_plans:"abonnementen",cat_from:"vanaf",cat_checked:"prijs gecontroleerd {d}",cat_est:"niet gecontroleerde schatting",cat_btn:"Kies uit lijst",cat_title:"Populaire abonnementen",cat_search:"Zoek een dienst…",cat_note:"Prijzen van de sites van de diensten en nieuwsartikelen. Ze kunnen zijn gewijzigd, controleer en pas aan.",cat_custom:"Voeg “{q}” toe",sec_title:"Vergrendel de app",sec_sub:"Beveilig je abonnementen met Face ID / Touch ID of een code van 4 cijfers.",sec_bio:"Gebruik Face ID / Touch ID",sec_pin:"Gebruik code van 4 cijfers",sec_skip:"Niet nu",bio_unlock:"Gebruik Face ID / Touch ID",bio_fail:"Biometrie mislukt. Gebruik de code.",bio_backup:"Kies een reservecode",bio_on:"Face ID / Touch ID staat aan",bio_enable:"Face ID / Touch ID aanzetten",bio_disable:"Face ID / Touch ID uitzetten",bio_done:"Biometrie ingeschakeld",bio_err:"Biometrie kon niet worden ingeschakeld",s_pin:"Toegangscode",pin_set:"Code instellen",pin_change:"Code wijzigen",pin_remove:"Code verwijderen",pin_new:"Kies een code van 4 cijfers",pin_repeat:"Herhaal de code",pin_enter:"Voer je code in",pin_wrong:"Verkeerde code",pin_mismatch:"De codes kwamen niet overeen. Probeer opnieuw.",pin_wait:"Te veel pogingen. Wacht {s} sec.",pin_forgot:"Code vergeten?",pin_forgot_txt:"Als je reset, worden alle abonnementen en de code gewist. Daarna kun je een back-up importeren.",pin_forgot_yes:"Alles wissen en ontgrendelen",pin_on:"Code is actief",pin_off:"Geen code ingesteld",pin_cancel:"Annuleren",pin_done:"Code ingesteld",pin_gone:"Code verwijderd",pin_nocrypto:"Code vereist HTTPS",hero:"Je geeft elke maand uit",per_year:"per jaar",sub_one:"abonnement",sub_many:"abonnementen",add_title:"Abonnement toevoegen",edit_title:"Abonnement bewerken",
    name:"Naam",price:"Prijs",cat:"Categorie",pays:"Betaling",cyc:["Maand","Kwartaal","Jaar"],cyc_name:{1:"per maand",3:"per kwartaal",12:"per jaar"},
    add_btn:"Toevoegen",save_btn:"Wijzigingen opslaan",cancel:"Annuleren",err_name:"Vul een naam in.",err_price:"Vul een prijs in, bijvoorbeeld 149.",
    no_cat:"Geen categorie",other:"Overig",dist:"Verdeling per maand",list:"Jouw abonnementen",sorts:["Duurste","Naam","Categorie"],
    empty_t:"Nog geen abonnementen",empty_s:"Vul het formulier hierboven in om te beginnen.",no_data:"Nog niets om te tonen.",in_month:"per maand",
    edit:"Bewerken",del:"Verwijderen",confirm:"Tik nogmaals om te verwijderen",hello:"Hoi, {n}",w_title:"Welkom bij WATCHR",w_sub:"Hoe mogen we je noemen?",w_ph:"Voornaam",
    w_btn:"Doorgaan",w_skip:"Overslaan",settings:"Instellingen",s_lang:"Taal",s_cur:"Valuta",s_theme:"Kleur",themes:["Oranje","Indigo","Nacht"],
    s_name:"Naam wijzigen",s_data:"Gegevens",reset:"Alle gegevens wissen",reset_q:"Weet je het zeker?",reset_txt:"Hiermee worden al je abonnementen verwijderd. Dit kan niet ongedaan worden gemaakt.",
    reset_yes:"Ja, alles wissen",reset_no:"Annuleren",exp:"Exporteren",imp:"Importeren",imp_ok:"Gegevens geïmporteerd",imp_err:"Bestand kon niet worden gelezen",rate:"Koers",updated:"bijgewerkt",
    curs:["Noorse kroon","Euro","Amerikaanse dollar"],loc:"nl-NL",deleted:"Verwijderd",saved:"Opgeslagen"},
};
const LANGS = ["no","en","nl"], LANG_NAMES = {no:"Norsk",en:"English",nl:"Nederlands"}, LANG_FLAGS = ["🇳🇴","🇬🇧","🇳🇱"];
const CURS = ["kr","€","$"], CUR_FLAGS = ["🇳🇴","🇪🇺","🇺🇸"], SYM = {"kr":"NOK","€":"EUR","$":"USD"};
const THEMES = ["Oransje","Indigo","Natt"];
const THEME_META = {Oransje:{bg:"#FBF4EF",sw:"#FF5B24",pie:["#FF5B24","#5A2D91","#1FA3A3","#F5B301","#3B82F6","#E0457B","#2E9F6B","#7A8B99"]},
  Indigo:{bg:"#F2F1F8",sw:"#5A2D91",pie:["#5A2D91","#FF5B24","#1FA3A3","#F5B301","#3B82F6","#E0457B","#2E9F6B","#7A8B99"]},
  Natt:{bg:"#121019",sw:"#1C1927",pie:["#FF6A38","#9B7BFF","#2CC3C3","#F5B301","#5B9BFF","#F06292","#3DBE87","#8FA3B3"]}};
const CYCLES = [1,3,12];

const $ = id => document.getElementById(id);
const store = {
  get(k, d){ try { const v = localStorage.getItem("watchr."+k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem("watchr."+k, JSON.stringify(v)); } catch {} },
};
const EURO = new Set("AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK AD MC SM VA ME XK".split(" "));
function phoneLocale(){ const l = (navigator.languages && navigator.languages[0]) || navigator.language || "nb-NO"; return l.replace("_", "-"); }
function detectLang(){ const l = phoneLocale().slice(0, 2).toLowerCase(); return l === "nb" || l === "nn" || l === "no" ? "no" : l === "nl" ? "nl" : "en"; }
function detectCur(){
  const parts = phoneLocale().split("-"), region = (parts.find((p, i) => i > 0 && /^[A-Za-z]{2}$/.test(p)) || "").toUpperCase();
  let tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}
  if (region === "NO" || region === "SJ" || tz === "Europe/Oslo") return "kr";
  if (region === "US" || tz.startsWith("America/")) return "$";
  if (EURO.has(region) || tz.startsWith("Europe/")) return "€";
  const l = parts[0].toLowerCase(); return l === "nb" || l === "nn" || l === "no" ? "kr" : l === "nl" ? "€" : "$";
}
let prefs = Object.assign({lang:"no", cur:"kr", theme:null, name:"", asked:false, langMode:"auto", curMode:"auto"}, store.get("prefs", {}));
function applyAuto(){
  let changed = false;
  if (prefs.langMode !== "manual") { const v = detectLang(); if (v !== prefs.lang) { prefs.lang = v; changed = true; } }
  if (prefs.curMode !== "manual") { const v = detectCur(); if (v !== prefs.cur) { prefs.cur = v; changed = true; } }
  if (!LANGS.includes(prefs.lang)) { prefs.lang = detectLang(); changed = true; }
  if (!CURS.includes(prefs.cur)) { prefs.cur = detectCur(); changed = true; }
  return changed;
}
applyAuto();
if (!THEMES.includes(prefs.theme)) prefs.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "Natt" : "Oransje";
let items = store.get("items", []);
let rates = Object.assign({EUR:1,NOK:11.7,USD:1.17,t:0}, store.get("rates", {}));
let state = {cycle:1, editId:null, sort:"price", armed:null, confirmReset:false};
const tr = k => T[prefs.lang][k];
const savePrefs = () => store.set("prefs", prefs);
const saveItems = () => store.set("items", items);

/* ---------- valuta og tall ---------- */
const conv = (amt, from, to) => amt / rates[SYM[from]||"NOK"] * rates[SYM[to]];
const val = it => conv(it.price, it.cur||"kr", prefs.cur);
const mon = it => val(it) / it.cycle;
const fmt = n => new Intl.NumberFormat(tr("loc"), {maximumFractionDigits:0}).format(Math.round(n));
const money = n => prefs.cur==="kr" ? fmt(n)+" kr" : prefs.cur+fmt(n);
const fmtRate = n => n.toLocaleString(tr("loc"), {minimumFractionDigits:2, maximumFractionDigits:2});

async function fetchRates(force){
  if (!force && Date.now() - rates.t < 6*3600*1000) return;
  const tryJson = async u => { const c = new AbortController(); const id = setTimeout(()=>c.abort(), 8000);
    try { const r = await fetch(u, {signal:c.signal}); if (!r.ok) throw 0; return await r.json(); } finally { clearTimeout(id); } };
  let r = null;
  try { const j = await tryJson("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=NOK,USD"); r = j.rates; } catch {}
  if (!r) try { const j = await tryJson("https://open.er-api.com/v6/latest/EUR"); r = j.rates; } catch {}
  if (r && r.NOK > 0 && r.USD > 0) { rates = {EUR:1, NOK:r.NOK, USD:r.USD, t:Date.now()}; store.set("rates", rates); renderAll(); }
}

/* ---------- tekster ---------- */
function applyLang(){
  const t = T[prefs.lang];
  document.documentElement.lang = prefs.lang;
  $("heroLabel").textContent = t.hero; $("yearCap").textContent = t.per_year;
  $("lblName").textContent = t.name; $("lblPrice").textContent = `${t.price} (${prefs.cur})`; $("lblCat").textContent = t.cat; $("lblPays").textContent = t.pays;
  $("btnCancel").textContent = t.cancel; $("listTitle").textContent = t.list; $("distTitle").textContent = t.dist;
  $("setTitle").textContent = t.settings; $("hLang").textContent = t.s_lang; $("hCur").textContent = t.s_cur; $("hTheme").textContent = t.s_theme; $("hPin").textContent = t.s_pin;
  $("btnName").textContent = t.s_name; $("hData").textContent = t.s_data; $("btnExport").textContent = t.exp; $("btnImport").textContent = t.imp;
  $("wTitle").textContent = t.w_title; $("wSub").textContent = t.w_sub; $("wPh").textContent = t.w_ph; $("wOk").textContent = t.w_btn; $("wSkip").textContent = t.w_skip;
  renderForm(); renderSegs();
}
function applyTheme(){
  document.documentElement.dataset.theme = prefs.theme;
  document.querySelector('meta[name="theme-color"]').setAttribute("content", THEME_META[prefs.theme].bg);
}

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
  const t = T[prefs.lang];
  $("formTitle").textContent = state.editId ? t.edit_title : t.add_title;
  $("btnSave").textContent = state.editId ? t.save_btn : t.add_btn;
  $("btnCancel").hidden = !state.editId; $("btnCatalog").textContent = "＋  " + t.cat_btn; $("btnCatalog").hidden = !!state.editId;
  $("lblPrice").textContent = `${t.price} (${prefs.cur})`;
  const cats = [...new Set(items.map(i => i.cat).filter(Boolean))].sort();
  $("catList").innerHTML = cats.map(c => `<option value="${esc(c)}">`).join("");
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function renderHero(){
  const total = items.reduce((a, i) => a + mon(i), 0);
  $("hello").textContent = prefs.name ? tr("hello").replace("{n}", prefs.name) : "WATCHR";
  $("totalNum").textContent = fmt(total); $("totalCur").textContent = prefs.cur;
  $("yearVal").textContent = money(total * 12);
  $("countVal").textContent = items.length; $("countCap").textContent = items.length === 1 ? tr("sub_one") : tr("sub_many");
}
function sorted(){
  const a = [...items];
  if (state.sort === "name") a.sort((x, y) => x.name.localeCompare(y.name, tr("loc")));
  else if (state.sort === "cat") a.sort((x, y) => (x.cat||"~").localeCompare(y.cat||"~", tr("loc")) || x.name.localeCompare(y.name, tr("loc")));
  else a.sort((x, y) => mon(y) - mon(x));
  return a;
}
function renderList(){
  const el = $("list");
  if (!items.length) { el.innerHTML = `<div class="empty"><b>${esc(tr("empty_t"))}</b>${esc(tr("empty_s"))}</div>`; return; }
  el.innerHTML = "";
  sorted().forEach(it => {
    const d = document.createElement("div"); d.className = "item";
    let meta = it.cat || tr("no_cat"); if (it.cycle !== 1) meta += ` · ${money(mon(it))} ${tr("in_month")}`;
    const armed = state.armed === it.id;
    d.innerHTML = `<div class="item-top"><div class="item-name">${esc(it.name)}</div><div class="item-price">${money(val(it))}</div></div>
      <div class="item-sub"><span>${esc(meta)}</span><span>${esc(tr("cyc_name")[it.cycle])}</span></div>
      <div class="item-act"><button class="link" data-a="edit">${esc(tr("edit"))}</button><button class="link ${armed ? "armed" : "muted"}" data-a="del">${esc(armed ? tr("confirm") : tr("del"))}</button></div>`;
    d.querySelector('[data-a="edit"]').onclick = () => startEdit(it);
    d.querySelector('[data-a="del"]').onclick = () => del(it);
    el.appendChild(d);
  });
}
function renderChart(){
  const by = {};
  items.forEach(i => { const k = i.cat || tr("no_cat"); by[k] = (by[k]||0) + mon(i); });
  let order = Object.keys(by).sort((a, b) => by[b] - by[a]);
  let other = null;
  if (order.length > 7) { other = tr("other"); const rest = order.slice(6).reduce((a, k) => a + by[k], 0); const keep = order.slice(0, 6); by[other] = rest; order = [...keep, other]; }
  const total = order.reduce((a, k) => a + by[k], 0);
  const pal = THEME_META[prefs.theme].pie, muted = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
  const cols = order.map((k, i) => k === other ? muted : pal[i % pal.length]);
  drawPie($("pie"), order.map(k => by[k]), cols, getComputedStyle(document.documentElement).getPropertyValue("--card").trim());
  const lg = $("legend"); lg.innerHTML = "";
  if (!order.length) { lg.innerHTML = `<li class="muted" style="display:block">${esc(tr("no_data"))}</li>`; return; }
  order.forEach((k, i) => { const li = document.createElement("li");
    li.innerHTML = `<i style="background:${cols[i]}"></i><div><b>${esc(k)}</b><small>${money(by[k])} · ${Math.round(by[k] / total * 100)} %</small></div>`; lg.appendChild(li); });
}
function shade(hex, f){
  const h = hex.replace("#", ""), n = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16);
  const c = v => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c(n >> 16 & 255)},${c(n >> 8 & 255)},${c(n & 255)})`;
}
function drawPie(cv, vals, cols, card){
  const dpr = window.devicePixelRatio || 1, W = 210, H = 176;
  cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const rx = W / 2 - 6, ry = rx * .6, cx = W / 2, top = 8, cy = top + ry, depth = rx * .2;
  const empty = !vals.length || vals.every(v => v <= 0);
  if (empty) { vals = [1]; cols = [getComputedStyle(document.documentElement).getPropertyValue("--track").trim() || "#ddd"]; }
  const total = vals.reduce((a, b) => a + b, 0);
  const slices = []; let a0 = -Math.PI / 2;
  vals.forEach((v, i) => { if (v > 0) { const a1 = a0 + Math.PI * 2 * v / total; slices.push([a0, a1, cols[i]]); a0 = a1; } });
  const path = (y, s, e) => { c.beginPath(); c.moveTo(cx, y); c.ellipse(cx, y, rx, ry, 0, s, e); c.closePath(); };
  // skygge
  c.save(); c.shadowColor = "rgba(20,10,40,.35)"; c.shadowBlur = 18; c.shadowOffsetY = 8; c.fillStyle = "rgba(0,0,0,.01)";
  c.beginPath(); c.ellipse(cx, cy + depth, rx * .96, ry * .96, 0, 0, Math.PI * 2); c.fill(); c.restore();
  // side
  for (let k = depth; k >= 1; k -= .5) slices.forEach(([s, e, col]) => { path(cy + k, s, e); c.fillStyle = shade(col, .66 - .22 * k / depth); c.fill(); });
  // topp
  slices.forEach(([s, e, col]) => { path(cy, s, e); c.fillStyle = col; c.fill(); });
  c.save(); c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.clip();
  let g = c.createLinearGradient(0, cy - ry, 0, cy + ry); g.addColorStop(0, "rgba(255,255,255,.30)"); g.addColorStop(.55, "rgba(255,255,255,0)"); g.addColorStop(1, "rgba(30,10,50,.22)");
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(cx - rx * .35, cy - ry * .45, 2, cx - rx * .35, cy - ry * .45, rx * .6); g.addColorStop(0, "rgba(255,255,255,.38)"); g.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = g; c.fillRect(0, 0, W, H); c.restore();
  if (slices.length > 1) { c.strokeStyle = shade(card.startsWith("#") ? card : "#888888", .5); c.lineWidth = 1.6;
    slices.forEach(([s]) => { c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + rx * Math.cos(s), cy + ry * Math.sin(s)); c.stroke(); }); }
}
function renderAll(){ renderHero(); renderList(); renderChart(); renderDrawer(); }

/* ---------- handlinger ---------- */
function parsePrice(s){
  s = String(s).trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(s)) throw new Error("price");
  return parseFloat(s);
}
function toast(m){ const t = $("toast"); t.textContent = m; t.hidden = false; clearTimeout(toast.id); toast.id = setTimeout(() => t.hidden = true, 1600); }
function resetForm(){ state.editId = null; state.cycle = 1; $("fName").value = ""; $("fPrice").value = ""; $("fCat").value = ""; $("formErr").textContent = ""; renderForm(); renderSegs(); }
function save(){
  const name = $("fName").value.trim(); let price;
  if (!name) { $("formErr").textContent = tr("err_name"); $("fName").focus(); return; }
  try { price = parsePrice($("fPrice").value); } catch { $("formErr").textContent = tr("err_price"); $("fPrice").focus(); return; }
  const rec = {name, price, cur:prefs.cur, cycle:state.cycle, cat:$("fCat").value.trim()};
  if (state.editId) items = items.map(i => i.id === state.editId ? {id:i.id, ...rec} : i);
  else items.push({id:(crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()), ...rec});
  saveItems(); resetForm(); renderAll(); toast(tr("saved")); document.activeElement && document.activeElement.blur();
}
function startEdit(it){
  state.editId = it.id; state.cycle = it.cycle; $("formErr").textContent = "";
  const p = Math.round(val(it) * 100) / 100, dec = prefs.lang === "en" ? "." : ",";
  $("fName").value = it.name; $("fPrice").value = (Number.isInteger(p) ? String(p) : String(p).replace(".", dec)); $("fCat").value = it.cat || "";
  renderForm(); renderSegs(); $("formCard").scrollIntoView({behavior:"smooth", block:"start"});
}
function del(it){
  if (state.armed === it.id) { items = items.filter(i => i.id !== it.id); state.armed = null; saveItems(); if (state.editId === it.id) resetForm(); renderAll(); toast(tr("deleted")); return; }
  state.armed = it.id; renderList(); clearTimeout(del.t); del.t = setTimeout(() => { state.armed = null; renderList(); }, 3000);
}

/* ---------- meny ---------- */
function openDrawer(){ state.confirmReset = false; renderDrawer(); $("scrim").hidden = false; requestAnimationFrame(() => { $("scrim").classList.add("show"); $("drawer").classList.add("open"); }); $("drawer").setAttribute("aria-hidden", "false"); }
function closeDrawer(){ $("scrim").classList.remove("show"); $("drawer").classList.remove("open"); $("drawer").setAttribute("aria-hidden", "true"); state.confirmReset = false; setTimeout(() => { if (!$("drawer").classList.contains("open")) $("scrim").hidden = true; }, 250); }
function opts(el, rows, sel, cb){
  el.innerHTML = "";
  rows.forEach(([fl, title, sub], i) => { const b = document.createElement("button"); b.type = "button"; b.className = "opt" + (i === sel ? " on" : "");
    b.innerHTML = `<span class="fl">${fl}</span><span>${esc(title)}</span><span class="sub">${esc(sub)}</span>`; b.onclick = () => cb(i); el.appendChild(b); });
}
function renderDrawer(){
  const auto = [prefs.langMode !== "manual", prefs.curMode !== "manual"];
  opts($("optLang"), [["📱", tr("auto"), LANG_NAMES[detectLang()]], ...LANGS.map((l, i) => [LANG_FLAGS[i], LANG_NAMES[l], l.toUpperCase()])], auto[0] ? 0 : LANGS.indexOf(prefs.lang) + 1,
    i => { if (i === 0) prefs.langMode = "auto"; else { prefs.langMode = "manual"; prefs.lang = LANGS[i - 1]; } applyAuto(); savePrefs(); applyLang(); renderAll(); });
  opts($("optCur"), [["📱", tr("auto"), detectCur()], ...CURS.map((c, i) => [CUR_FLAGS[i], tr("curs")[i], c])], auto[1] ? 0 : CURS.indexOf(prefs.cur) + 1,
    i => { if (i === 0) prefs.curMode = "auto"; else { prefs.curMode = "manual"; prefs.cur = CURS[i - 1]; } applyAuto(); savePrefs(); applyLang(); renderAll(); });
  const ts = rates.t ? new Date(rates.t).toLocaleTimeString(tr("loc"), {hour:"2-digit", minute:"2-digit"}) : "";
  $("rateInfo").textContent = `${tr("rate")}: 1 € = ${fmtRate(rates.NOK)} kr = ${fmtRate(rates.USD)} $` + (ts ? ` · ${tr("updated")} ${ts}` : "");
  const ch = $("optTheme"); ch.innerHTML = "";
  THEMES.forEach((n, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "chip" + (n === prefs.theme ? " on" : "");
    b.innerHTML = `<i style="background:${THEME_META[n].sw}"></i><span>${esc(tr("themes")[i])}</span>`; b.onclick = () => { prefs.theme = n; savePrefs(); applyTheme(); setTimeout(() => { renderChart(); renderDrawer(); }, 40); }; ch.appendChild(b); });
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
  const blob = new Blob([JSON.stringify({app:"WATCHR", items, prefs}, null, 2)], {type:"application/json"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "watchr-data.json"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function importData(file){
  const r = new FileReader();
  r.onload = () => { try { const j = JSON.parse(r.result); if (!Array.isArray(j.items)) throw 0;
      items = j.items.filter(i => i && typeof i.name === "string" && isFinite(i.price)).map(i => ({id:String(i.id || Math.random()), name:i.name.slice(0, 60), price:+i.price, cur:CURS.includes(i.cur) ? i.cur : "kr", cycle:CYCLES.includes(i.cycle) ? i.cycle : 1, cat:String(i.cat || "").slice(0, 30)}));
      saveItems(); renderAll(); renderForm(); toast(tr("imp_ok")); } catch { toast(tr("imp_err")); } };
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
const bioAvailable = async () => { try { return !!(window.PublicKeyCredential && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()); } catch { return false; } };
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
  const t = T[prefs.lang], step2 = pc.mode === "new" && pc.first;
  $("lockTitle").textContent = pc.mode === "new" ? (step2 ? t.pin_repeat : (pc.backup ? t.bio_backup : t.pin_new)) : t.pin_enter;
  [...$("lockDots").children].forEach((d, i) => d.classList.toggle("on", i < pc.buf.length));
  const pad = $("lockPad"); pad.innerHTML = "";
  const mk = (txt, cls, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = txt; if (cls) b.className = cls; b.onclick = fn; pad.appendChild(b); return b; };
  for (let i = 1; i <= 9; i++) mk(String(i), "", () => digit(String(i)));
  if (pc.mode === "unlock" || pc.backup) mk("", "ghost", () => {}).disabled = true; else mk(t.pin_cancel, "ghost", () => hideLock());
  mk("0", "", () => digit("0")); mk("⌫", "ghost", () => { if (pc && !pc.busy) { pc.buf = pc.buf.slice(0, -1); drawLock(); } });
  const bb = $("lockBioBox"); bb.innerHTML = "";
  if (pc.mode === "unlock" && prefs.bio) { bb.innerHTML = `<button class="btn" type="button">${esc(t.bio_unlock)}</button>`; bb.firstChild.onclick = () => tryBio(true); }
  const fb = $("lockForgotBox");
  if (pc.mode === "unlock" && !fb.firstChild) { fb.innerHTML = `<button class="link" type="button">${esc(t.pin_forgot)}</button>`; fb.firstChild.onclick = forgot; }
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
  const code = pc.buf, t = T[prefs.lang];
  try {
    if (pc.mode === "new") {
      if (!pc.first) { pc.first = code; pc.buf = ""; pc.busy = false; drawLock(); return; }
      if (code !== pc.first) { pc.first = ""; pc.buf = ""; pc.busy = false; drawLock(); bad(t.pin_mismatch); return; }
      const salt = crypto.getRandomValues(new Uint8Array(16));
      prefs.pin = {salt:toB64(salt), hash:await hashPin(code, salt)}; prefs.secAsked = true; savePrefs(); store.set("pinfail", {n:0, until:0});
      hideLock(); renderDrawer(); toast(t.pin_done); return;
    }
    const ok = (await hashPin(code, fromB64(prefs.pin.salt))) === prefs.pin.hash;
    if (ok) { store.set("pinfail", {n:0, until:0}); const cb = pc.onOk; hideLock(); if (cb) cb(); return; }
    const f = failState(); f.n++;
    if (f.n % 5 === 0) f.until = Date.now() + Math.min(30 * 2 ** (f.n / 5 - 1), 900) * 1000;
    store.set("pinfail", f); pc.buf = ""; pc.busy = false; drawLock(); bad(t.pin_wrong);
    if (f.until > Date.now()) startWait();
  } catch { pc.buf = ""; pc.busy = false; drawLock(); bad(t.pin_nocrypto); }
}
function forgot(){
  const t = T[prefs.lang], fb = $("lockForgotBox");
  fb.innerHTML = `<div class="confirm"><div class="confirm-title">${esc(t.reset_q)}</div><p>${esc(t.pin_forgot_txt)}</p><div class="btn-row"><button class="btn" id="fNo" type="button">${esc(t.pin_cancel)}</button><button class="btn danger-solid" id="fYes" type="button">${esc(t.pin_forgot_yes)}</button></div></div>`;
  $("fNo").onclick = () => { fb.innerHTML = ""; drawLock(); };
  $("fYes").onclick = () => { items = []; saveItems(); delete prefs.pin; delete prefs.bio; savePrefs(); store.set("pinfail", {n:0, until:0}); state.armed = null; hideLock(); resetForm(); renderAll(); if (!prefs.asked) openWelcome(); };
}
function renderPinBox(){
  const t = T[prefs.lang], box = $("pinBox");
  if (!prefs.pin) { box.innerHTML = `<div class="muted tiny" style="margin-bottom:8px">${esc(t.pin_off)}</div><button class="btn wide" type="button">${esc(t.pin_set)}</button>`;
    box.querySelector("button").onclick = () => { closeDrawer(); setTimeout(() => showLock("new"), 260); }; return; }
  box.innerHTML = `<div class="muted tiny" style="margin-bottom:8px">${esc(t.pin_on)}</div><div class="btn-row"><button class="btn" id="pChg" type="button">${esc(t.pin_change)}</button><button class="btn danger" id="pRm" type="button">${esc(t.pin_remove)}</button></div>`;
  if (bioOK) { const r = document.createElement("div"); r.style.marginTop = "10px";
    r.innerHTML = `<div class="muted tiny" style="margin-bottom:8px">${esc(prefs.bio ? t.bio_on : "")}</div><button class="btn wide" type="button">${esc(prefs.bio ? t.bio_disable : t.bio_enable)}</button>`;
    r.querySelector("button").onclick = async () => { if (prefs.bio) { delete prefs.bio; savePrefs(); renderDrawer(); return; }
      try { await bioRegister(); toast(tr("bio_done")); } catch { toast(tr("bio_err")); } renderDrawer(); };
    box.appendChild(r); }
  $("pChg").onclick = () => { closeDrawer(); setTimeout(() => showLock("check", () => showLock("new")), 260); };
  $("pRm").onclick = () => { closeDrawer(); setTimeout(() => showLock("check", () => { delete prefs.pin; delete prefs.bio; savePrefs(); renderDrawer(); toast(tr("pin_gone")); }), 260); };
}
document.addEventListener("keydown", e => { if (pc && !$("lock").hidden) { if (/^\d$/.test(e.key)) digit(e.key); else if (e.key === "Backspace" && !pc.busy) { pc.buf = pc.buf.slice(0, -1); drawLock(); } } });

/* ---------- valg fra liste ---------- */
const CATN = {
  no:{stream:"Streaming",music:"Musikk",store:"Lagring",soft:"Programvare",game:"Spill",fit:"Trening",news:"Nyheter",mob:"Mobil",book:"Bøker"},
  en:{stream:"Streaming",music:"Music",store:"Storage",soft:"Software",game:"Games",fit:"Fitness",news:"News",mob:"Mobile",book:"Books"},
  nl:{stream:"Streaming",music:"Muziek",store:"Opslag",soft:"Software",game:"Games",fit:"Fitness",news:"Nieuws",mob:"Mobiel",book:"Boeken"},
};
/* Tjeneste: [navn, kategori, pris sjekket (mnd/år) eller null, [[nivå, NOK, måneder per betaling], …]]
   Priser er hentet fra Netflix, Spotify, Apple, Microsoft, Tek.no m.fl. Dato viser når prisen sist ble bekreftet.
   Tjenester uten dato er egne anslag som ikke er sjekket. */
const CATALOG = [
  ["Netflix","stream","12/2026",[["Basis",119,1],["Standard",149,1],["Premium",219,1]]],
  ["Disney+","stream","10/2025",[["Standard med reklame",69,1],["Standard",109,1],["Premium",159,1]]],
  ["HBO Max","stream","10/2025",[["Basic med reklame",89,1],["Standard",149,1],["Premium",189,1]]],
  ["Viaplay","stream","03/2026",[["Standard",109,1],["Total",199,1]]],
  ["Prime Video","stream","11/2023",[["",79,1]]],
  ["YouTube Premium","stream","09/2024",[["Individuell",169,1],["Familie",269,1]]],
  ["TV 2 Play","stream",null,[["",129,1]]],["SkyShowtime","stream",null,[["",99,1]]],["Apple TV+","stream",null,[["",99,1]]],
  ["Spotify","music","12/2026",[["Individual",139,1],["Student",75,1],["Duo",189,1],["Family",219,1]]],
  ["Apple Music","music","12/2023",[["Individual",139,1],["Student",75,1],["Familie",219,1]]],
  ["YouTube Music","music",null,[["",109,1]]],["Tidal","music",null,[["",119,1]]],["Deezer","music",null,[["",119,1]]],
  ["iCloud+","store","11/2026",[["50 GB",12,1],["200 GB",39,1],["2 TB",129,1],["6 TB",399,1],["12 TB",799,1]]],
  ["Google One","store",null,[["",25,1]]],["Dropbox","store",null,[["",120,1]]],["OneDrive","store",null,[["",25,1]]],
  ["Microsoft 365","soft","09/2026",[["Personal (månedlig)",121,1],["Personal (årlig)",1189,12]]],
  ["ChatGPT Plus","soft",null,[["",220,1]]],["Claude Pro","soft",null,[["",220,1]]],["Adobe Creative Cloud","soft",null,[["",650,1]]],
  ["Notion","soft",null,[["",100,1]]],["1Password","soft",null,[["",40,1]]],["NordVPN","soft",null,[["",90,1]]],
  ["Xbox Game Pass","game","10/2025",[["Essential",109,1],["Premium",149,1],["Ultimate",309,1]]],
  ["PlayStation Plus","game",null,[["",85,1]]],["Nintendo Switch Online","game",null,[["",200,12]]],["EA Play","game",null,[["",50,1]]],
  ["SATS","fit",null,[["",650,1]]],["Evo","fit",null,[["",450,1]]],["Fitness24Seven","fit",null,[["",300,1]]],["Strava","fit",null,[["",90,1]]],
  ["VG+","news",null,[["",119,1]]],["Aftenposten","news",null,[["",129,1]]],["Dagbladet Pluss","news",null,[["",99,1]]],["Dagens Næringsliv","news",null,[["",199,1]]],
  ["Mobilabonnement","mob",null,[["",400,1]]],["Bredbånd","mob",null,[["",600,1]]],
  ["Storytel","book",null,[["",249,1]]],["BookBeat","book",null,[["",199,1]]],["Audible","book",null,[["",129,1]]],
];
const CATICON = {stream:["🎬",350],music:["🎵",145],store:["☁️",205],soft:["💻",260],game:["🎮",30],fit:["🏋️",10],news:["📰",45],mob:["📱",190],book:["📚",320]};
let shOpen = "";
function openSheet(){
  $("shTitle").textContent = tr("cat_title"); $("shSearch").placeholder = tr("cat_search"); $("shNote").textContent = tr("cat_note");
  $("shSearch").value = ""; shOpen = ""; renderSheet(); $("sheet").hidden = false; document.body.classList.add("noscroll");
}
function closeSheet(){ $("sheet").hidden = true; document.body.classList.remove("noscroll"); }
const priceDate = d => d ? tr("cat_checked").replace("{d}", d) : tr("cat_est");
function renderSheet(){
  const q = $("shSearch").value.trim(), ql = q.toLowerCase(), cn = CATN[prefs.lang], list = $("shList"); list.innerHTML = "";
  const rows = CATALOG.filter(([n, c]) => !ql || n.toLowerCase().includes(ql) || cn[c].toLowerCase().includes(ql));
  let last = "";
  const tile = c => `<span class="sh-av" style="background:hsl(${CATICON[c][1]} 70% 50% / .18)">${CATICON[c][0]}</span>`;
  const cheapest = plans => Math.min(...plans.map(p => p[1] / p[2]));
  rows.forEach(([n, c, d, plans]) => {
    if (c !== last) { last = c; const g = document.createElement("div"); g.className = "sh-group"; g.textContent = cn[c]; list.appendChild(g); }
    const many = plans.length > 1, open = many && shOpen === n;
    const b = document.createElement("button"); b.type = "button"; b.className = "sh-row" + (open ? " open" : "");
    const sub = many ? `${plans.length} ${tr("cat_plans")} · ${tr("cat_from")} ~${money(conv(cheapest(plans) , "kr", prefs.cur))}` : `~${money(conv(plans[0][1], "kr", prefs.cur))} ${tr("cyc_name")[plans[0][2]]}`;
    b.innerHTML = `${tile(c)}<span class="sh-main"><b>${esc(n)}</b><small>${esc(sub)} · ${esc(priceDate(d))}</small></span><span class="sh-plus">${many ? (open ? "−" : "▾") : "+"}</span>`;
    b.onclick = () => { if (many) { shOpen = open ? "" : n; renderSheet(); const el = list.querySelector(".sh-row.open"); if (el) el.scrollIntoView({block:"nearest"}); } else pickCatalog(n, plans[0][0], c, plans[0][1], plans[0][2]); };
    list.appendChild(b);
    if (open) plans.forEach(([pn, nok, cyc]) => {
      const p = document.createElement("button"); p.type = "button"; p.className = "sh-plan";
      p.innerHTML = `<span>${esc(pn)}</span><span class="sh-pp">~${esc(money(conv(nok, "kr", prefs.cur)))} <small>${esc(tr("cyc_name")[cyc])}</small></span>`;
      p.onclick = () => pickCatalog(n, pn, c, nok, cyc); list.appendChild(p); });
  });
  if (q) { const b = document.createElement("button"); b.type = "button"; b.className = "sh-row";
    b.innerHTML = `<span class="sh-av" style="background:var(--track)">＋</span><span class="sh-main"><b>${esc(q)}</b><small>${esc(tr("cat_custom").replace("{q}", q))}</small></span>`;
    b.onclick = () => pickCatalog(q, "", null, null, 1); list.appendChild(b); }
}
function pickCatalog(name, plan, c, nok, cyc){
  state.editId = null; state.cycle = cyc; $("formErr").textContent = "";
  $("fName").value = plan ? `${name} ${plan}` : name; $("fCat").value = c ? CATN[prefs.lang][c] : "";
  if (nok != null) { const p = Math.round(conv(nok, "kr", prefs.cur) * 100) / 100; $("fPrice").value = Number.isInteger(p) ? String(p) : String(p).replace(".", prefs.lang === "en" ? "." : ","); }
  else $("fPrice").value = "";
  closeSheet(); renderForm(); renderSegs();
  $("formCard").scrollIntoView({behavior:"smooth", block:"start"});
  setTimeout(() => { const f = $("fPrice"); f.focus(); f.select && f.select(); }, 250);
}
$("btnCatalog").onclick = openSheet; $("shClose").onclick = closeSheet; $("shSearch").addEventListener("input", renderSheet);
$("sheet").addEventListener("click", e => { if (e.target === $("sheet")) closeSheet(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("sheet").hidden) closeSheet(); });

/* ---------- oppsett av lås ---------- */
async function openSec(){
  const t = T[prefs.lang]; bioOK = await bioAvailable();
  $("secTitle").textContent = t.sec_title; $("secSub").textContent = t.sec_sub; $("secBio").textContent = t.sec_bio; $("secPin").textContent = t.sec_pin; $("secSkip").textContent = t.sec_skip;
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
$("btnSave").onclick = save; $("btnCancel").onclick = resetForm;
$("fName").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("fPrice").focus(); } });
$("fPrice").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); $("fCat").focus(); } });
$("fCat").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); save(); } });
$("hello").onclick = openWelcome; $("btnName").onclick = () => { closeDrawer(); setTimeout(openWelcome, 260); };
$("wOk").onclick = () => closeWelcome($("wName").value); $("wSkip").onclick = () => closeWelcome();
$("wName").addEventListener("keydown", e => { if (e.key === "Enter") closeWelcome($("wName").value); if (e.key === "Escape") closeWelcome(); });
$("btnExport").onclick = exportData; $("btnImport").onclick = () => $("fileImport").click();
$("fileImport").onchange = e => { if (e.target.files[0]) importData(e.target.files[0]); e.target.value = ""; };
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("drawer").classList.contains("open")) closeDrawer(); });
let hiddenAt = 0;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { hiddenAt = Date.now(); if (prefs.pin) document.body.classList.add("hide"); }
  else { fetchRates(false); if (applyAuto()) { savePrefs(); applyLang(); renderAll(); }
    if (prefs.pin && !isLocked() && Date.now() - hiddenAt > 30000) { $("welcome").hidden = true; closeDrawer(); showLock("unlock"); }
    document.body.classList.remove("hide"); }
});
matchMedia("(prefers-reduced-motion: reduce)");
applyTheme(); applyLang(); renderAll();
if (prefs.bio && !prefs.pin) { delete prefs.bio; savePrefs(); }
bioAvailable().then(v => { bioOK = v; });
if (prefs.pin) showLock("unlock", () => { if (!prefs.asked) openWelcome(); });
else if (!prefs.asked) openWelcome();
else if (!prefs.secAsked) openSec();
fetchRates(false);
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js").catch(() => {});
