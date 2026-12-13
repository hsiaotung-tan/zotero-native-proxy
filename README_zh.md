# Zotero Native Proxy

[![Zotero 中文社区 · 已收录](https://zotero-chinese.com/badges/listed.svg)](https://zotero-chinese.com/plugins/)

一个原生风格的 Zotero 网络代理配置插件，支持 **Zotero 7 – 10**。直接集成在 Zotero 原生设置面板中，无需手动翻找 `Config Editor` 即可直观配置 HTTP / HTTPS / SOCKS5 代理。

## ✨ 核心特性

- **原生界面风格**：复用 Zotero 内置控件与样式变量，自动适配浅色 / 深色主题。
- **完整代理配置**：支持「跟随系统代理」「手动配置代理」「不使用代理（直连）」三种模式，支持 HTTP、HTTPS、SOCKS5 及 SOCKS5 远程 DNS 解析。
- **防误改机制**：提供「保存设置」与「放弃更改」按钮，未保存的编辑在关闭设置窗口时自动丢弃。
- **局域网直连默认规则**：内置 `localhost, 127.0.0.1, 192.168.0.0/16` 默认绕过列表，支持标准 CIDR 网段格式。
- **快捷操作**：支持一键填入常用本地代理端口（`127.0.0.1:7890`）及一键清空配置。
- **中英文自动切换**：根据 Zotero 当前界面语言自动显示中文或英文（非中文环境自动切换为英文）。
- **安全卸载**：卸载插件时自动将 Zotero 代理恢复为「跟随系统代理」，避免残留失效代理导致断网。
- **自动检查更新**：支持在 Zotero 插件管理页面直接检查并安装最新版本。

## 📦 安装方式

1. 前往 [Releases](https://github.com/hsiaotung-tan/zotero-native-proxy/releases) 页面，下载最新版本的 `zotero-native-proxy.xpi`。
2. 打开 Zotero，进入 **工具 (Tools) → 插件 (Plugins)**。
3. 将下载好的 `.xpi` 文件直接拖入插件窗口，或点击右上角齿轮图标选择 **Install Plugin From File...** 完成安装。
4. 重启 Zotero 后即可生效。

## 🛠️ 使用说明

1. 打开 Zotero，进入 **编辑 (Edit) → 设置 (Settings)**。
2. 在左侧导航栏点击 **网络代理 (Network Proxy)**。
3. 选择连接方式并填写对应的代理地址与端口，点击底部的 **保存设置 (Save Settings)** 即可生效。

> **提示：**
> - 若修改代理后部分第三方插件仍沿用旧连接，重启 Zotero 即可完全生效。
> - 「不使用代理的地址」支持英文逗号分隔，IP 网段请使用 CIDR 格式（如 `192.168.0.0/16`），不支持 `*` 通配符。

## 🔄 检查更新

本插件已接入 GitHub Releases 自动更新。在 Zotero 的 **工具 → 插件** 页面点击右上角齿轮图标 → **检查更新 (Check for Updates)** 即可获取最新版本。

## 💻 本地打包

如需自行修改源码并打包：

```bash
# Windows (PowerShell) / macOS / Linux
tar -a -c -f zotero-native-proxy.xpi manifest.json bootstrap.js content
