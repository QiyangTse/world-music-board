# World Music board

Apple Music 风格的多地区、多平台音乐榜单合集。

在线使用：https://qiyangtse.github.io/world-music-board/

## 内容

- Apple Music Top 100、Spotify Top 50、Billboard 综合榜、本土流媒体热歌榜
- 华语、日本、韩国、美国、欧洲五个地区
- 默认显示前 10 首，可展开到 50 首
- 30 秒 iTunes 试听，正式播放跳转到 Apple Music、Spotify、QQ 音乐或 Melon
- 手机浏览器可直接使用，也可安装为独立 PWA

## 本地查看

直接用浏览器打开 `outputs/index.html`。手机试听和安装请使用部署后的 HTTPS 地址。

## 部署

推送到 `main` 后，GitHub Actions 会自动把 `outputs` 发布到 GitHub Pages。仓库首次发布前，需要在 `Settings -> Pages -> Build and deployment -> Source` 选择 **GitHub Actions**。

安装方式：

- iPhone Safari：分享 -> 添加到主屏幕
- Android Chrome：菜单 -> 安装应用

## 数据说明

榜单主体是人工整理的静态快照，不是实时官方榜单。Spotify 可通过 `scripts/refresh.ps1` 半自动更新；Billboard、Oricon、UK Official、Circle Chart、Melon、QQ 音乐和网易云当前仍需手动维护。试听音频来自 iTunes Search API 的 30 秒公开预览。

