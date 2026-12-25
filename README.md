# Zotero Native Proxy

[![Zotero Chinese Community · Collected](https://zotero-chinese.com/badges/listed.svg)](https://zotero-chinese.com/plugins/)

**English** | [中文](README_zh.md)

A native-style network proxy plugin for **Zotero 7 – 11**. It integrates directly into Zotero's Settings panel, allowing you to configure HTTP / HTTPS / SOCKS5 proxies without digging into the Config Editor.

## ✨ Features

- **Native UI**: Reuses Zotero's built-in controls and theme variables, automatically adapting to light and dark modes.
- **Full Proxy Support**: Switch between *Use system proxy settings*, *Manual proxy configuration*, and *No proxy (Direct connection)*, with HTTP, HTTPS, SOCKS5, and SOCKS5 remote DNS support.
- **Safe Editing**: Includes **Save Settings** and **Discard Changes** buttons; unsaved edits are automatically discarded when closing the settings window.
- **Default LAN Bypass**: Pre-configured with `localhost, 127.0.0.1, 192.168.0.0/16` using standard CIDR notation.
- **Quick Actions**: One-click preset for common local ports (`127.0.0.1:7890`) and one-click clear.
- **Auto Language Switching**: Automatically displays in Chinese or English based on Zotero's UI locale (defaults to English for non-Chinese locales).
- **Safe Uninstall**: Automatically resets Zotero's proxy mode back to *Use system proxy settings* upon uninstallation.
- **Auto Updates**: Supports checking and installing updates directly from Zotero's Plugins window.

## 📦 Installation

1. Download the latest `zotero-native-proxy.xpi` from the [Releases](https://github.com/hsiaotung-tan/zotero-native-proxy/releases) page.
2. Open Zotero and go to **Tools → Plugins**.
3. Drag and drop the `.xpi` file into the Plugins window, or click the gear icon in the top-right corner and select **Install Plugin From File...**.
4. Restart Zotero to apply.

## 🛠️ Usage

1. Open Zotero and go to **Edit → Settings** (or **Zotero → Settings** on macOS).
2. Select **Network Proxy** from the left sidebar.
3. Choose a connection mode, enter your proxy host and port, and click **Save Settings**.

> **Notes:**
> - If some third-party plugins still use the previous connection after changing proxy settings, restart Zotero.
> - Separate entries in **No Proxy for** with commas. Use CIDR notation for IP ranges (e.g., `192.168.0.0/16`); `*` wildcards are not supported by Gecko.

## 🔄 Updates

This plugin supports automatic updates via GitHub Releases. Go to **Tools → Plugins**, click the gear icon, and select **Check for Updates**.

## 💻 Build from Source

To package the `.xpi` locally after modifying the source code:

```bash
# Windows (PowerShell) / macOS / Linux
tar -a -c -f zotero-native-proxy.xpi manifest.json bootstrap.js content
