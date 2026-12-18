// WATCHR for Windows: pakker nettappen i et eget vindu. All logikk ligger i app.js.
const { app, BrowserWindow, Menu, shell, ipcMain, nativeTheme } = require("electron");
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

ipcMain.handle("app:version", () => app.getVersion());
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
  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;
  // Statusen sendes til appvinduet, som viser et eget varsel (ingen systemdialog).
  let last = null;
  const push = (u) => { last = u; if (win && !win.isDestroyed()) win.webContents.send("update", u); };
  ipcMain.on("update:hello", () => { if (last && win && !win.isDestroyed()) win.webContents.send("update", last); });
  ipcMain.on("update:restart", () => autoUpdater.quitAndInstall());
  autoUpdater.on("update-available", (info) => push({ state: "downloading", version: info.version, percent: 0 }));
  autoUpdater.on("download-progress", (p) => push({ state: "downloading", version: last && last.version, percent: p.percent }));
  autoUpdater.on("update-downloaded", (info) => push({ state: "ready", version: info.version }));
  autoUpdater.on("error", () => {});
  const check = () => autoUpdater.checkForUpdates().catch(() => {});
  check(); setInterval(check, 6 * 60 * 60 * 1000);
}

app.whenReady().then(() => { create(); setupUpdates(); });
app.on("window-all-closed", () => app.quit());
