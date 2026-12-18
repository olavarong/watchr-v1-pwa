"use strict";
/* WATCHR – les en kontoutskrift (CSV) og finn faste trekk. Alt skjer lokalt på enheten. */
const Statement = (() => {
  const fold = s => String(s).toLowerCase().replace(/ø/g, "o").replace(/æ/g, "ae").replace(/å/g, "a").replace(/ß/g, "ss")
    .normalize("NFD").replace(/[̀-ͯ]/g, "");

  /* Norske banker eksporterer ofte i Windows-1252, så UTF-8 prøves først. */
  function decode(buf){
    const u = new Uint8Array(buf);
    try { return new TextDecoder("utf-8", {fatal:true}).decode(u).replace(/^\uFEFF/, ""); }
    catch { return new TextDecoder("windows-1252").decode(u); }
  }

  function parse(text, d){
    const rows = []; let row = [], cur = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
      else if (c === '"') q = true;
      else if (c === d) { row.push(cur); cur = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(cur); cur = ""; if (row.some(x => x.trim())) rows.push(row); row = []; }
      else cur += c;
    }
    row.push(cur); if (row.some(x => x.trim())) rows.push(row);
    return rows.map(r => r.map(x => x.trim()));
  }

  function delimiter(text){
    const lines = text.split(/\r?\n/).filter(Boolean).slice(0, 12); let best = ";", score = -1;
    for (const d of [";", "\t", ",", "|"]) {
      const n = lines.filter(l => l.split(d).length > 2).length;
      if (n > score) { score = n; best = d; }
    }
    return best;
  }

  const DATE_RE = /^(\d{1,4})[.\/-](\d{1,2})[.\/-](\d{1,4})(?:[ T].*)?$/;
  function dateParts(s){ const m = DATE_RE.exec(String(s).trim()); return m ? [+m[1], +m[2], +m[3]] : null; }

  /* Bestem rekkefølgen (d.m.å, å-m-d eller m/d/å) ut fra alle datoene i filen. */
  function dateOrder(cells){
    let first = 0, second = 0, iso = 0;
    for (const s of cells) { const p = dateParts(s); if (!p) continue; if (p[0] > 31) { iso++; continue; } if (p[0] > 12) first++; if (p[1] > 12) second++; }
    if (iso) return "ymd";
    return second > first ? "mdy" : "dmy";
  }
  function toDate(s, order){
    const p = dateParts(s); if (!p) return null; let y, m, d;
    if (order === "ymd") [y, m, d] = p; else if (order === "mdy") [m, d, y] = p; else [d, m, y] = p;
    if (y < 100) y += 2000;
    const dt = new Date(Date.UTC(y, m - 1, d));
    return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d ? dt : null;
  }

  /* "1 234,50", "-199,00", "199,00-", "1.234,50", "1,234.50", "−79" */
  function amount(s){
    let t = String(s).replace(/[\s\u00A0\u202F]/g, "").replace(/[−–]/g, "-").replace(/[A-Za-z$€£]/g, "");
    if (!t || !/\d/.test(t)) return NaN;
    let neg = false;
    if (t.startsWith("-")) { neg = true; t = t.slice(1); } else if (t.endsWith("-")) { neg = true; t = t.slice(0, -1); }
    if (t.startsWith("+")) t = t.slice(1);
    const lc = t.lastIndexOf(","), ld = t.lastIndexOf(".");
    if (lc >= 0 && ld >= 0) t = lc > ld ? t.replace(/\./g, "").replace(",", ".") : t.replace(/,/g, "");
    else if (lc >= 0) t = /,\d{3}$/.test(t) && !/,\d+,/.test(t) && t.length > 5 ? t.replace(",", "") : t.replace(",", ".");
    else if (ld >= 0 && /^\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, "");
    if (!/^\d+(\.\d+)?$/.test(t)) return NaN;
    return neg ? -parseFloat(t) : parseFloat(t);
  }

  const H_TEXT = /forklaring|beskrivelse|tekst|description|details|text|merchant|mottaker|payee|narrative|transaction|navn|name|memo|reference|referanse|beskr|betalingsmottaker|bokf/;
  const H_OUT = /uttak|debet|debit|withdraw|belast|paid out|money out|utgift|ut fra/;
  const H_IN = /innskudd|kredit|credit|deposit|money in|inntekt|inn pa/;
  const H_AMT = /belop|amount|sum|value|verdi/;
  const H_BAL = /saldo|balance|rest|disponibelt/;

  /* Leser filen og returnerer trekk: {date, text, out}. out > 0 er penger ut. */
  function transactions(text){
    const rows = parse(text, delimiter(text)); if (rows.length < 2) return [];
    const width = Math.max(...rows.map(r => r.length));
    const cols = Array.from({length:width}, (_, c) => rows.map(r => r[c] || ""));
    const dateScore = cols.map(col => col.filter(s => dateParts(s)).length);
    const dc = dateScore.indexOf(Math.max(...dateScore));
    if (dateScore[dc] < 2) return [];
    const dataIdx = rows.map((r, i) => dateParts(r[dc] || "") ? i : -1).filter(i => i >= 0);
    const head = (() => { for (let i = dataIdx[0] - 1; i >= 0; i--) if (rows[i].filter(Boolean).length >= 2) return rows[i].map(fold); return []; })();
    const data = dataIdx.map(i => rows[i]);
    const order = dateOrder(data.map(r => r[dc]));
    const isDateCol = c => cols[c].filter(s => dateParts(s)).length >= dataIdx.length * .6;
    const numeric = c => !isDateCol(c) && data.filter(r => !isNaN(amount(r[c] || ""))).length >= data.length * .5;
    const find = re => head.findIndex((h, c) => re.test(h) && c !== dc);
    let out = find(H_OUT), inn = find(H_IN), amt = find(H_AMT);
    if (amt >= 0 && (H_BAL.test(head[amt] || "") || (out >= 0 && inn >= 0))) amt = -1;
    if (out < 0 && inn < 0 && amt < 0) {
      const nums = [...cols.keys()].filter(c => numeric(c) && !H_BAL.test(head[c] || ""));
      if (nums.length) amt = nums[0];
    }
    let tc = head.findIndex((h, c) => H_TEXT.test(h) && c !== dc && !numeric(c));
    if (tc < 0) {
      let best = -1, len = 0;
      for (let c = 0; c < width; c++) { if (c === dc || isDateCol(c) || numeric(c)) continue;
        const avg = data.reduce((a, r) => a + (r[c] || "").length, 0) / data.length; if (avg > len) { len = avg; best = c; } }
      tc = best;
    }
    if (tc < 0 || (out < 0 && amt < 0)) return [];
    let signedOut = true;
    if (out < 0 && amt >= 0) {
      const v = data.map(r => amount(r[amt])).filter(x => !isNaN(x) && x !== 0);
      const neg = v.filter(x => x < 0).length;
      signedOut = neg >= v.length * .2;
    }
    const res = [];
    for (const r of data) {
      const date = toDate(r[dc], order); if (!date) continue;
      let o = NaN;
      if (out >= 0) { const v = amount(r[out]); o = isNaN(v) ? NaN : Math.abs(v); if (o === 0) o = NaN; }
      else { const v = amount(r[amt]); if (!isNaN(v)) o = signedOut ? (v < 0 ? -v : NaN) : (v > 0 ? v : NaN); }
      if (isNaN(o)) continue;
      res.push({date, text:r[tc] || "", out:o});
    }
    return res;
  }

  const STOP = new Set(("visa mastercard master varekjop kortkjop kjop betaling betalt nettgiro avtalegiro efaktura faktura kort til fra kurs valuta pos ref dato nok usd eur gbp sek dkk " +
    "bankaxept bank axept purchase payment card debit direct dd sepa lastschrift kartenzahlung paiement achat compra pago www com no se dk net org co uk de ab as asa aps oy gmbh ltd inc llc " +
    "hos av ved nr kid bet betal tjeneste abonnement subscription mnd mnd. maned monthly overforsel overf lonn").split(" "));
  /* Ord som bare er betalingsformidler: brukes bare hvis ingenting annet står igjen ("APPLE.COM/BILL"). */
  const SOFT = new Set(["paypal", "google", "apple", "bill", "vipps", "amazon", "amzn", "stripe", "klarna"]);
  /* Gjør "VISA 3456 NETFLIX.COM 12.03" om til "netflix". */
  function merchant(text){
    const all = fold(text).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(t => t.length >= 2 && !/\d/.test(t));
    const base = all.filter(t => !STOP.has(t)), toks = base.filter(t => !SOFT.has(t));
    return (toks.length ? toks : base)[0] || "";
  }
  /* Visningsnavn: de to første meningsfulle ordene, med stor forbokstav. */
  function label(text){
    const all = fold(text).replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(t => t.length >= 2 && !/\d/.test(t));
    const base = all.filter(t => !STOP.has(t)), toks = base.filter(t => !SOFT.has(t));
    return (toks.length ? toks : base).filter(t => t !== "bill").slice(0, 2).map(w => w[0].toUpperCase() + w.slice(1)).join(" ");
  }

  const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const DAY = 864e5;

  /* Grupper trekk per forhandler og beløp, og finn de som gjentar seg jevnt. */
  function recurring(tx){
    const by = new Map();
    for (const t of tx) { const k = merchant(t.text); if (!k) continue; if (!by.has(k)) by.set(k, []); by.get(k).push(t); }
    const out = [];
    for (const [key, list] of by) {
      const sorted = [...list].sort((a, b) => a.out - b.out); const clusters = [];
      for (const t of sorted) { const c = clusters[clusters.length - 1]; if (c && t.out <= c[0].out * 1.04 + .5) c.push(t); else clusters.push([t]); }
      for (const c of clusters) {
        const items = c.sort((a, b) => a.date - b.date); const n = items.length;
        const price = median(items.map(t => t.out)); const spread = Math.max(...items.map(t => t.out)) - Math.min(...items.map(t => t.out));
        const last = items[n - 1].date, raw = items[n - 1].text;
        let cycle = 0;
        if (n >= 2) {
          const gaps = items.slice(1).map((t, i) => (t.date - items[i].date) / DAY);
          const share = (lo, hi) => gaps.filter(g => g >= lo && g <= hi).length / gaps.length;
          if (share(26, 35) >= .6 && (n >= 3 || share(26, 35) === 1)) cycle = 1;
          else if (share(84, 97) >= .6) cycle = 3;
          else if (share(350, 380) >= .6) cycle = 12;
        }
        out.push({key, label:label(raw), n, price, spread, cycle, last, raw});
      }
    }
    return out;
  }

  function analyze(buf){
    const text = typeof buf === "string" ? buf : decode(buf);
    const tx = transactions(text);
    const dates = tx.map(t => t.date);
    return {count:tx.length, from:dates.length ? new Date(Math.min(...dates)) : null, to:dates.length ? new Date(Math.max(...dates)) : null, groups:recurring(tx), tx};
  }
  return {analyze, decode, amount, merchant, label, transactions, recurring};
})();
if (typeof module !== "undefined") module.exports = Statement;
