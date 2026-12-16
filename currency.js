"use strict";
/* WATCHR – valutaer. Kurser er per 1 EUR. Øyeblikksbildet under er fra 16.12.2026 (fawazahmed0/currency-api)
   og brukes bare til appen har hentet ferske kurser første gang. */
const RATE_SNAPSHOT = {t:Date.parse("2026-12-16T12:00:00Z"), r:{"AED":3.93111,"AFN":71.2476,"ALL":89.3494,"AMD":384.489,"AOA":980.065,"ARS":1740.51,"AUD":1.67264,"AWG":1.91605,"AZN":1.81971,"BAM":1.95583,"BBD":2.14084,"BDT":133.627,"BHD":0.402478,"BIF":3211.08,"BMD":1.07042,"BND":1.39535,"BOB":12.7329,"BRL":6.19498,"BSD":1.07042,"BTN":98.6241,"BWP":15.4018,"BYN":3.24385,"BZD":2.15076,"CAD":1.54857,"CDF":2475.99,"CHF":0.932752,"CLP":1078.71,"CNY":7.18426,"COP":3757.58,"CRC":472.904,"CUP":25.6253,"CVE":110.27,"CZK":24.5363,"DJF":190.424,"DKK":7.47602,"DOP":66.1338,"DZD":149.827,"EGP":58.0281,"ERN":16.0563,"ETB":175.822,"EUR":1.0,"FJD":2.50076,"FKP":0.838712,"GBP":0.838712,"GEL":2.76623,"GHS":12.7953,"GIP":0.838712,"GMD":79.4769,"GNF":9518.65,"GTQ":8.18682,"GYD":223.679,"HKD":8.38692,"HNL":28.7237,"HTG":140.309,"HUF":368.147,"IDR":19704.4,"ILS":3.63088,"INR":98.6241,"IQD":1620.47,"IRR":2166150.0,"ISK":136.208,"JMD":169.839,"JOD":0.758927,"JPY":173.502,"KES":139.567,"KGS":93.6172,"KHR":4347.44,"KMF":491.968,"KRW":1450.83,"KWD":0.334782,"KYD":0.889434,"KZT":499.311,"LAK":24179.6,"LBP":96150.7,"LKR":356.428,"LRD":172.478,"LSL":18.9511,"LYD":6.97864,"MAD":11.0248,"MDL":19.8637,"MGA":4904.25,"MKD":61.5807,"MMK":2247.16,"MNT":3861.18,"MOP":8.63853,"MRU":43.6129,"MUR":50.386,"MVR":16.5321,"MWK":1858.58,"MXN":21.3122,"MYR":4.47588,"MZN":68.3796,"NAD":18.9511,"NGN":1479.06,"NIO":39.3415,"NOK":10.8551,"NPR":157.872,"NZD":2.0071,"OMR":0.411967,"PAB":1.07042,"PEN":3.71912,"PGK":4.83471,"PHP":68.4782,"PKR":295.531,"PLN":4.47402,"PYG":6740.87,"QAR":3.89633,"RON":5.34727,"RSD":117.801,"RUB":89.5065,"RWF":1583.18,"SAR":4.01407,"SBD":8.78681,"SCR":15.061,"SDG":642.432,"SEK":11.367,"SGD":1.39535,"SHP":0.838712,"SLE":25.1279,"SOS":609.612,"SRD":40.1438,"SSP":6461.08,"STN":24.6206,"SVC":9.36617,"SYP":13916.3,"SZL":18.9511,"THB":36.4099,"TJS":9.91974,"TMT":3.75326,"TND":3.32711,"TOP":2.59163,"TRY":54.8868,"TTD":7.2595,"TWD":35.4342,"TZS":2924.5,"UAH":48.5355,"UGX":4657.79,"USD":1.07042,"UYU":44.3769,"UZS":13093.3,"VES":1005.23,"VND":27971.7,"VUV":131.698,"WST":3.05221,"XAF":655.957,"XCD":2.89777,"XCG":1.92544,"XOF":655.957,"XPF":119.332,"YER":253.244,"ZAR":18.9511,"ZMW":23.4399,"ZWG":28.5857}};
const CURRENCIES = Object.keys(RATE_SNAPSHOT.r).sort();
const POPULAR_CUR = ["NOK","SEK","DKK","EUR","USD","GBP","CHF","ISK","PLN","CAD","AUD","JPY"];
const EURO_REGIONS = new Set("AT BE BG CY DE EE ES FI FR GR HR IE IT LT LU LV MT NL PT SI SK AD MC SM VA ME XK AX GF GP MQ RE YT PM BL MF TF".split(" "));
const REGION_CUR = {LI:"CHF",GL:"DKK",FO:"DKK",SJ:"NOK",BV:"NOK",GG:"GBP",JE:"GBP",IM:"GBP",PR:"USD",EC:"USD",SV:"USD",PA:"USD",TL:"USD",FM:"USD",MH:"USD",PW:"USD",TC:"USD",VG:"USD",BQ:"USD",AS:"USD",GU:"USD",MP:"USD",VI:"USD",UM:"USD",IO:"USD",ZW:"ZWG",
  CW:"XCG",SX:"XCG",KI:"AUD",NR:"AUD",TV:"AUD",CX:"AUD",CC:"AUD",NF:"AUD",CK:"NZD",NU:"NZD",PN:"NZD",TK:"NZD",PS:"ILS",EH:"MAD",NC:"XPF",PF:"XPF",WF:"XPF",
  BJ:"XOF",BF:"XOF",CI:"XOF",GW:"XOF",ML:"XOF",NE:"XOF",SN:"XOF",TG:"XOF",CM:"XAF",CF:"XAF",TD:"XAF",CG:"XAF",GQ:"XAF",GA:"XAF",AG:"XCD",DM:"XCD",GD:"XCD",KN:"XCD",LC:"XCD",VC:"XCD",AI:"XCD",MS:"XCD"};
const TZ_REGION = {"Europe/Oslo":"NO","Arctic/Longyearbyen":"NO","Europe/Stockholm":"SE","Europe/Copenhagen":"DK","Europe/Helsinki":"FI","Europe/Berlin":"DE","Europe/Amsterdam":"NL","Europe/Paris":"FR","Europe/Madrid":"ES","Europe/Rome":"IT","Europe/Lisbon":"PT","Europe/Warsaw":"PL","Europe/London":"GB","Europe/Dublin":"IE","Europe/Zurich":"CH","Europe/Vienna":"AT","Europe/Brussels":"BE","Atlantic/Reykjavik":"IS","Europe/Prague":"CZ","Europe/Budapest":"HU","Europe/Athens":"GR","Europe/Istanbul":"TR","Asia/Tokyo":"JP","Australia/Sydney":"AU","Australia/Melbourne":"AU","America/Toronto":"CA","America/Vancouver":"CA"};
function regionCurrency(region){
  if (!region) return null;
  if (EURO_REGIONS.has(region)) return "EUR";
  if (REGION_CUR[region]) return REGION_CUR[region];
  const m = CURRENCIES.filter(c => c.startsWith(region));
  return m.length ? m[0] : null;
}
function regionFlag(cc){ return String.fromCodePoint(...[...cc].map(ch => 0x1F1E6 + ch.charCodeAt(0) - 65)); }
function curFlag(code){
  if (code === "EUR") return "🇪🇺";
  if (/^X/.test(code)) return {XCG:"🇨🇼",XCD:"🌎",XAF:"🌍",XOF:"🌍",XPF:"🌏"}[code] || "🌐";
  return regionFlag(code.slice(0, 2));
}
