// WATCHR for Windows: pakker nettappen i et eget vindu. All logikk ligger i app.js.
const { app, BrowserWindow, Menu, shell, ipcMain, nativeTheme, dialog } = require("electron");
const path = require("path");

if (!app.requestSingleInstanceLock()) { app.quit(); }

let win;
const BG = { dark: "#000000", light: "#F2F2F2" };

function create() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 1180, height: 800, minWidth: 920, minHeight: 600,
    backgroundColor: BG.dark, title: "WATCHR", autoHideMenuBar: true, show: false,
    icon: path.join(__dirname, "..", "icons", "icon-512.png"),
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false },
  });
  win.once("ready-to-show", () => win.show());
  win.loadFile(path.join(__dirname, "..", "index.html"));
  // Lenker åpnes i vanlig nettleser, aldri i appvinduet.
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("will-navigate", (e, url) => { if (!url.startsWith("file:")) { e.preventDefault(); if (/^https?:/i.test(url)) shell.openExternal(url); } });
}

// Vindustittelen følger valgt tema i appen (mørk/lys).
ipcMain.on("theme", (_e, t) => {
  const k = t === "light" ? "light" : "dark";
  nativeTheme.themeSource = k;
  if (win && !win.isDestroyed()) win.setBackgroundColor(BG[k]);
});

app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
// Automatisk oppdatering fra GitHub. Gjelder installert versjon; den bærbare filen oppdateres ikke.
function setupUpdates() {
  if (!app.isPackaged || process.env.PORTABLE_EXECUTABLE_FILE) return;
  const { autoUpdater } = require("electron-updater");
  const no = /^(nb|nn|no)/i.test(app.getLocale());
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on("update-downloaded", (info) => {
    dialog.showMessageBox(win, {
      type: "info", buttons: [no ? "Start på nytt nå" : "Restart now", no ? "Senere" : "Later"], defaultId: 0, cancelId: 1,
      title: "WATCHR", message: no ? `Ny versjon ${info.version} er klar.` : `Version ${info.version} is ready.`,
      detail: no ? "Start på nytt for å ta den i bruk. Dataene dine beholdes." : "Restart to use it. Your data is kept.",
    }).then(r => { if (r.response === 0) autoUpdater.quitAndInstall(); });
  });
  autoUpdater.on("error", () => {});
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  check(); setInterval(check, 6 * 60 * 60 * 1000);
}

app.whenReady().then(() => { create(); setupUpdates(); });
app.on("window-all-closed", () => app.quit());
