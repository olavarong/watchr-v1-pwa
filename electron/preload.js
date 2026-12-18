const { ipcRenderer, contextBridge } = require("electron");
// Smal bro mellom appvinduet og hovedprosessen: oppdateringsstatus inn, «start på nytt» ut.
contextBridge.exposeInMainWorld("watchrUpdater", {
  onState: (cb) => { ipcRenderer.on("update", (_e, u) => cb(u)); ipcRenderer.send("update:hello"); },
  restart: () => ipcRenderer.send("update:restart"),
  version: () => ipcRenderer.invoke("app:version"),
});
window.addEventListener("DOMContentLoaded", () => {
  const el = document.documentElement;
  const send = () => ipcRenderer.send("theme", el.getAttribute("data-theme"));
  send();
  new MutationObserver(send).observe(el, { attributes: true, attributeFilter: ["data-theme"] });
});
