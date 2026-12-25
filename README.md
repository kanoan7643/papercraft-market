# 台中夜市聖誕夜 — Papercraft 紙雕場景

一個立體書（pop-up book）風格的互動 3D 紙雕場景：彎曲的夜市街道、兩側 11 個攤位（條紋遮陽棚、紅燈籠、串燒／水果／包子食物堆、蒸氣）、大聖誕樹、雪人、戴聖誕帽逛夜市的人、飄雪。全部由程式生成，沒有使用 AI 生圖。

## 操作方式

- 用本機伺服器開啟 `index.html`（例如 `python3 -m http.server` 後開 `http://localhost:8000/`），three.js 由 CDN 載入，需要連網。
- **WASD / 方向鍵 / 左下虛擬搖桿**：操作戴聖誕帽的紙人主角逛夜市，鏡頭會跟隨。
- 拖曳旋轉視角；點燈籠／攤位／聖誕樹會有鈴聲和紙卡小跳動。
- 右上「🎵 音樂」按鈕：播放／停止 felt-piano 版 Jingle Bells 背景音樂（循環、無人聲）。
- 左上「📖 折平／展開」按鈕：整個紙雕世界像立體書一樣折平／展開（附紙張聲）；點畫面不會再誤觸折疊。

## 檔案

- `index.html` — 入口頁
- `scene.js` — 本場景的紙卡設計與佈置
- `harness.js` — popup-3d 模板的微距鏡頭、鉸鏈升起動畫與開合邏輯
- `lib/` — papercraft 的紙材、印刷、動作、聲音等程式庫

## Credit

Built with [xikhar/papercraft](https://github.com/xikhar/papercraft) by Shikhar (@xikhar), MIT License. The papercraft skill and its bundled libraries (`lib/`, `harness.js`) are used under that license.
