let paneID = null;

const ICON_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  );

async function startup({ id, rootURI }) {
  const isZh = String(Zotero.locale || "").toLowerCase().startsWith("zh");

  paneID = await Zotero.PreferencePanes.register({
    pluginID: id,
    src: rootURI + "content/preferences.xhtml",
    label: isZh ? "网络代理" : "Network Proxy",
    image: ICON_SVG,
    scripts: [rootURI + "content/preferences.js"],
  });
}

function shutdown() {
  if (paneID) {
    Zotero.PreferencePanes.unregister(paneID);
    paneID = null;
  }
}

function install() {}

function uninstall() {
  try {
    // 卸载时自动恢复为“跟随系统代理”
    Services.prefs.setIntPref("network.proxy.type", 5);
  } catch (e) {
    Zotero.logError(e);
  }
}