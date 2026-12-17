const { ipcRenderer } = require("electron");
window.addEventListener("DOMContentLoaded", () => {
  const el = document.documentElement;
  const send = () => ipcRenderer.send("theme", el.getAttribute("data-theme"));
  send();
  new MutationObserver(send).observe(el, { attributes: true, attributeFilter: ["data-theme"] });
});
