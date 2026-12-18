WATCHR for iPhone (PWA)
1. Opprett et repository på GitHub og last opp ALLE filene i denne mappen (inkl. icons-mappen).
2. Settings > Pages > Deploy from a branch > main / (root) > Save.
3. Åpne adressen (https://BRUKERNAVN.github.io/REPO/) i Safari på iPhone.
4. Del-knappen > Legg til på Hjem-skjerm.

WINDOWS-APP
-----------
Samme app som på iPhone, pakket med Electron. Bygges automatisk på GitHub når main oppdateres.
Nedlasting: github.com/olavarong/watchr-v1-pwa/releases/latest
  - WATCHR-Installer-...exe  installerer for din bruker (ingen administrator nødvendig)
  - WATCHR-Portable-...exe   kjører direkte uten installasjon
Data lagres lokalt på PC-en og er adskilt fra iPhone-appen. Bruk Eksporter/Importer i innstillinger for å flytte dem.
Biometri (Face ID) finnes bare på iPhone; på Windows brukes PIN-kode.
Lokalt: npm ci && npm start (kjør), npm run dist (bygg exe på Windows).
Installert versjon sjekker GitHub etter oppdateringer og spør før den starter på nytt. Bærbar versjon oppdateres ikke.

NETTSØK I SØKEFELTET
--------------------
Trykk Enter i «Finn abonnement» for å la appen lete etter nivåer og priser på nettet.
Krever oppsett av worker/ (se worker/OPPSETT.txt) og at adressen står i config.js.
Uten adresse får du i stedet en lenke til nettsøk i nettleseren.

LETTERE Å LEGGE TIL
-------------------
- Velg et nivå i søket, så legges abonnementet til med ett trykk. «Angre» og «Rediger» vises nederst i 6 sekunder.
- Filtre for land og kategori ligger bak knappen ved søkefeltet.
- Import fra kontoutskrift: Innstillinger -> «Importer fra kontoutskrift» (eller øverst i søket). Velg en CSV-fil fra nettbanken.
  Filen leses bare på enheten. Appen finner trekk som gjentar seg (månedlig, kvartalsvis, årlig), og du velger hva som legges til.
  Fungerer best med utskrift over minst tre måneder. Test mot din egen bank: formatene varierer.
