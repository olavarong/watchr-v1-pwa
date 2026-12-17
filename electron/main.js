// WATCHR for Windows: pakker nettappen i et eget vindu. All logikk ligger i app.js.
const { app, BrowserWindow, Menu, shell, ipcMain, nativeTheme } = require("electron");
const path = require("path");

if (!app.requestSingleInstanceLock()) { app.quit(); }

let win;
const BG = { dark: "#000000", light: "#F2F2F2" };

function create() {
  Menu.setApplicationMenu(null);
  win = new BrowserWindow({
    width: 480, height: 900, minWidth: 380, minHeight: 560,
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
app.whenReady().then(create);
app.on("window-all-closed", () => app.quit());
