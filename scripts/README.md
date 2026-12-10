# 半自动榜单更新

页面读取 `outputs/data/spotify.json`，用它覆盖 Spotify 标签页的数据；读取失败时回退到 `outputs/app.js` 内置快照。

## 一次性准备

1. 打开 https://developer.spotify.com/dashboard 创建 App，拿到 Client ID 与 Client Secret。
2. 复制 `.env.example` 为 `scripts/.env`，填入两个值。

## 更新

```powershell
pwsh -File scripts/refresh.ps1
```

脚本会拉取华语、日本、美国、英国四个 Spotify Top 50，与上一次 `spotify.json` 对比生成涨跌，然后重新打包手机单文件版。

## 离线验证

```powershell
pwsh -File scripts/refresh.ps1 -Demo
```

不联网，用内置数据生成同格式 JSON，用于确认页面加载链路正常。

## 说明

- Spotify 只提供排名，不提供名次变化；涨跌是与上一次抓取结果对比得出的。
- Billboard、Oricon、UK Official、QQ音乐、网易云没有稳定公开 API，仍由 `outputs/app.js` 手动维护。
