# 部署为手机独立 App（PWA）

需要 HTTPS。局域网 HTTP 不能安装，Service Worker 也不会启用。

## 方式 A：Netlify Drop（最快，无需账号）

1. 电脑打开 https://app.netlify.com/drop
2. 把整个 `outputs` 文件夹拖进页面。
3. 等待生成 `https://xxxx.netlify.app` 地址。
4. 手机打开该地址，按下面步骤安装。

匿名站点建议注册后 Claim，避免以后被回收。

## 方式 B：GitHub Pages

仓库已配置 `.github/workflows/pages.yml`。推送到 `main` 后，GitHub Actions 会发布 `outputs` 目录。

首次使用需在 Settings → Pages → Source 选择 **GitHub Actions**。

## 手机上安装

- iPhone Safari：分享 → 添加到主屏幕。
- Android Chrome：右上角菜单 → 安装应用 / 添加到主屏幕。

安装后从桌面图标启动，独立窗口，无浏览器地址栏；页面外壳可离线打开，试听仍需联网。

## 更新

重新上传 `outputs` 内容。若改了页面结构，把 `outputs/sw.js` 里的 `music-charts-v1` 改成 `v2`，强制刷新缓存。
