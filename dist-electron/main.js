import { app as o, BrowserWindow as r } from "electron";
import { createRequire as c } from "node:module";
import { fileURLToPath as p } from "node:url";
import n from "node:path";
const d = c(import.meta.url), i = n.dirname(p(import.meta.url));
process.env.APP_ROOT = n.join(i, "..");
const t = process.env.VITE_DEV_SERVER_URL, E = n.join(process.env.APP_ROOT, "dist-electron"), s = n.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = t ? n.join(process.env.APP_ROOT, "public") : s;
let e;
function a() {
  e = new r({
    width: 350,
    height: 550,
    // Disable resizing
    // resizable: false,
    autoHideMenuBar: !0,
    icon: n.join(process.env.VITE_PUBLIC, "bino.png"),
    webPreferences: {
      preload: n.join(i, "preload.mjs")
    }
  }), e.webContents.setWindowOpenHandler(({ url: l }) => (d("electron").shell.openExternal(l), { action: "deny" })), e.webContents.on("did-finish-load", () => {
    e == null || e.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), t ? e.loadURL(t) : e.loadFile(n.join(s, "index.html"));
}
o.on("window-all-closed", () => {
  process.platform !== "darwin" && (o.quit(), e = null);
});
o.on("activate", () => {
  r.getAllWindows().length === 0 && a();
});
o.whenReady().then(a);
export {
  E as MAIN_DIST,
  s as RENDERER_DIST,
  t as VITE_DEV_SERVER_URL
};
