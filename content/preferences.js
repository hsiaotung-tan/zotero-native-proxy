Zotero.NativeProxyPrefs = {
  DEFAULT_NO_PROXIES: "localhost, 127.0.0.1, 192.168.0.0/16",
  _statusTimer: null,
  _isDirty: false,

  I18N: {
    zh: {
      headingMode: "代理模式",
      labelType: "连接方式：",
      optSystem: "跟随系统代理（默认）",
      optManual: "手动配置代理",
      optNone: "不使用代理（直连）",
      hintSave: "点击下方「保存设置」后生效；未保存的修改在关闭窗口后会自动放弃。若部分插件仍走旧连接，重启 Zotero 即可。",
      headingManual: "手动代理配置",
      labelHttp: "HTTP 代理：",
      labelSsl: "HTTPS 代理：",
      labelSocks: "SOCKS5 代理：",
      labelPort: "端口：",
      socksDns: "使用 SOCKS5 时通过代理服务器解析 DNS（推荐）",
      labelNoProxies: "不使用代理的地址：",
      hintNoProxies: "多个地址用英文逗号分隔，IP 网段请使用 CIDR 格式（如 192.168.0.0/16）。",
      btnPreset: "填入常用本地端口 (127.0.0.1:7890)",
      btnClear: "清空手动配置",
      btnSave: "保存设置",
      btnDiscard: "放弃更改",
      statusDirty: "有未保存的更改",
      statusSaved: "已保存",
    },
    en: {
      headingMode: "Proxy Mode",
      labelType: "Connection:",
      optSystem: "Use system proxy settings (Default)",
      optManual: "Manual proxy configuration",
      optNone: "No proxy (Direct connection)",
      hintSave: "Click \"Save Settings\" below to apply. Unsaved changes are discarded when closing this window. Restart Zotero if some plugins still use the previous connection.",
      headingManual: "Manual Proxy Configuration",
      labelHttp: "HTTP Proxy:",
      labelSsl: "HTTPS Proxy:",
      labelSocks: "SOCKS5 Proxy:",
      labelPort: "Port:",
      socksDns: "Proxy DNS when using SOCKS5 (Recommended)",
      labelNoProxies: "No Proxy for:",
      hintNoProxies: "Separate entries with commas. Use CIDR notation for IP ranges (e.g., 192.168.0.0/16).",
      btnPreset: "Fill Local Preset (127.0.0.1:7890)",
      btnClear: "Clear Manual Settings",
      btnSave: "Save Settings",
      btnDiscard: "Discard Changes",
      statusDirty: "Unsaved changes",
      statusSaved: "Saved",
    },
  },

  _isZh() {
    return String(Zotero.locale || "").toLowerCase().startsWith("zh");
  },

  t(key) {
    const lang = this._isZh() ? "zh" : "en";
    return this.I18N[lang][key] || this.I18N.en[key] || "";
  },

  applyLocale() {
    document.getElementById("proxy-heading-mode").textContent = this.t("headingMode");
    document.getElementById("proxy-label-type").setAttribute("value", this.t("labelType"));
    document.getElementById("proxy-opt-system").setAttribute("label", this.t("optSystem"));
    document.getElementById("proxy-opt-manual").setAttribute("label", this.t("optManual"));
    document.getElementById("proxy-opt-none").setAttribute("label", this.t("optNone"));
    document.getElementById("proxy-hint-save").textContent = this.t("hintSave");

    document.getElementById("proxy-heading-manual").textContent = this.t("headingManual");
    document.getElementById("proxy-label-http").setAttribute("value", this.t("labelHttp"));
    document.getElementById("proxy-label-ssl").setAttribute("value", this.t("labelSsl"));
    document.getElementById("proxy-label-socks").setAttribute("value", this.t("labelSocks"));
    document.getElementById("proxy-label-http-port").setAttribute("value", this.t("labelPort"));
    document.getElementById("proxy-label-ssl-port").setAttribute("value", this.t("labelPort"));
    document.getElementById("proxy-label-socks-port").setAttribute("value", this.t("labelPort"));

    document.getElementById("proxy-socks-dns").setAttribute("label", this.t("socksDns"));
    document.getElementById("proxy-label-no-proxies").setAttribute("value", this.t("labelNoProxies"));
    document.getElementById("proxy-hint-no-proxies").textContent = this.t("hintNoProxies");

    document.getElementById("proxy-btn-preset").setAttribute("label", this.t("btnPreset"));
    document.getElementById("proxy-btn-clear").setAttribute("label", this.t("btnClear"));
    document.getElementById("proxy-save-btn").setAttribute("label", this.t("btnSave"));
    document.getElementById("proxy-discard-btn").setAttribute("label", this.t("btnDiscard"));
  },

  init() {
    this.applyLocale();
    this.load();

    const inputIds = [
      "proxy-http-host",
      "proxy-http-port",
      "proxy-ssl-host",
      "proxy-ssl-port",
      "proxy-socks-host",
      "proxy-socks-port",
      "proxy-no-proxies",
    ];
    for (const id of inputIds) {
      document.getElementById(id).addEventListener("input", () => this.markDirty());
    }
  },

  load() {
    const prefs = Services.prefs;

    const type = prefs.getIntPref("network.proxy.type", 5);
    const typeSelect = document.getElementById("proxy-type-select");
    typeSelect.value = [0, 1, 5].includes(type) ? String(type) : "5";

    this._val("proxy-http-host", prefs.getStringPref("network.proxy.http", ""));
    this._val("proxy-http-port", prefs.getIntPref("network.proxy.http_port", 0) || "");

    this._val("proxy-ssl-host", prefs.getStringPref("network.proxy.ssl", ""));
    this._val("proxy-ssl-port", prefs.getIntPref("network.proxy.ssl_port", 0) || "");

    this._val("proxy-socks-host", prefs.getStringPref("network.proxy.socks", ""));
    this._val("proxy-socks-port", prefs.getIntPref("network.proxy.socks_port", 0) || "");

    document.getElementById("proxy-socks-dns").checked = prefs.getBoolPref(
      "network.proxy.socks_remote_dns",
      true
    );

    const savedNoProxies = prefs.getStringPref("network.proxy.no_proxies_on", "").trim();
    this._val("proxy-no-proxies", savedNoProxies || this.DEFAULT_NO_PROXIES);

    this._updateDisabledState();
    this._setDirty(false);
    this._clearStatus();
  },

  onTypeChange() {
    this._updateDisabledState();
    this.markDirty();
  },

  markDirty() {
    this._setDirty(true);
    this._showStatus(this.t("statusDirty"), "dirty", false);
  },

  _setDirty(dirty) {
    this._isDirty = dirty;
    document.getElementById("proxy-save-btn").disabled = !dirty;
    document.getElementById("proxy-discard-btn").disabled = !dirty;
  },

  _updateDisabledState() {
    const isManual = document.getElementById("proxy-type-select").value === "1";
    const box = document.getElementById("proxy-manual-box");
    box.classList.toggle("proxy-disabled", !isManual);
  },

  save() {
    const prefs = Services.prefs;
    const type = parseInt(document.getElementById("proxy-type-select").value, 10);

    prefs.setIntPref("network.proxy.type", type);
    prefs.setStringPref("network.proxy.http", this._get("proxy-http-host"));
    prefs.setIntPref("network.proxy.http_port", this._getPort("proxy-http-port"));

    prefs.setStringPref("network.proxy.ssl", this._get("proxy-ssl-host"));
    prefs.setIntPref("network.proxy.ssl_port", this._getPort("proxy-ssl-port"));

    const socksHost = this._get("proxy-socks-host");
    prefs.setStringPref("network.proxy.socks", socksHost);
    prefs.setIntPref("network.proxy.socks_port", this._getPort("proxy-socks-port"));
    if (socksHost) {
      prefs.setIntPref("network.proxy.socks_version", 5);
    }

    prefs.setBoolPref(
      "network.proxy.socks_remote_dns",
      document.getElementById("proxy-socks-dns").checked
    );

    const noProxies = this._get("proxy-no-proxies") || this.DEFAULT_NO_PROXIES;
    this._val("proxy-no-proxies", noProxies);
    prefs.setStringPref("network.proxy.no_proxies_on", noProxies);

    this._setDirty(false);
    this._showStatus(this.t("statusSaved"), "saved", true);
  },

  discard() {
    this.load();
  },

  fillPreset(host, port) {
    document.getElementById("proxy-type-select").value = "1";
    this._val("proxy-http-host", host);
    this._val("proxy-http-port", port);
    this._val("proxy-ssl-host", host);
    this._val("proxy-ssl-port", port);
    this._val("proxy-socks-host", host);
    this._val("proxy-socks-port", port);
    document.getElementById("proxy-socks-dns").checked = true;
    if (!this._get("proxy-no-proxies")) {
      this._val("proxy-no-proxies", this.DEFAULT_NO_PROXIES);
    }
    this._updateDisabledState();
    this.markDirty();
  },

  clearManual() {
    for (const id of [
      "proxy-http-host",
      "proxy-http-port",
      "proxy-ssl-host",
      "proxy-ssl-port",
      "proxy-socks-host",
      "proxy-socks-port",
    ]) {
      this._val(id, "");
    }
    this._val("proxy-no-proxies", this.DEFAULT_NO_PROXIES);
    this.markDirty();
  },

  _val(id, value) {
    document.getElementById(id).value = value;
  },

  _get(id) {
    return document.getElementById(id).value.trim();
  },

  _getPort(id) {
    const n = parseInt(document.getElementById(id).value, 10);
    return Number.isInteger(n) && n > 0 && n <= 65535 ? n : 0;
  },

  _showStatus(text, type, autoHide) {
    const el = document.getElementById("proxy-save-status");
    el.value = text;
    el.classList.remove("proxy-status-saved", "proxy-status-dirty");
    if (type === "saved") el.classList.add("proxy-status-saved");
    if (type === "dirty") el.classList.add("proxy-status-dirty");

    clearTimeout(this._statusTimer);
    if (autoHide) {
      this._statusTimer = setTimeout(() => this._clearStatus(), 2000);
    }
  },

  _clearStatus() {
    const el = document.getElementById("proxy-save-status");
    el.value = "";
    el.classList.remove("proxy-status-saved", "proxy-status-dirty");
  },
};