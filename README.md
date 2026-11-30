# Ian Wang — Technical Artist Portfolio (v5)

零依賴靜態響應式作品集網站，支援 Light / Dark 主題切換與中英雙語（ZH / EN）對照，收錄 4 項技術美術與數位孿生工程案例及 `Visual Lab` 視覺實驗室。

## 頁面結構

- **作品集首頁**：`index.html`（中文）／ `index-en.html`（英文），包含 Showreel 影片（`assets/video/banner-video-v4.mp4`）、左側案例清單與右側 sticky 預覽舞台。
- **CASE 01 — DSX Liquid-Cooled AI Pod**：`dsx-liquid-cooling.html` / `dsx-liquid-cooling-en.html`（樣式與互動：`dsx-case.css`、`dsx-case.js`），涵蓋 Creo STEP AP242 直轉 OpenUSD、Omniverse Kit 109 Sublayer、凹槽碰撞與機構關節、兩階段幾何干涉檢核、3 層液冷機房與熱電遙測。
- **CASE 02 — Omni Mini Factory**：`omni-mini-factory.html` / `omni-mini-factory-en.html`（主樣式：`styles.css`、`umber-theme.css`、`script.js`），展示程序化設備、USD `defectState` 變體與合成資料管線。
- **CASE 03 — CAD Asset Toolkit**：`cad-asset-toolkit.html` / `cad-asset-toolkit-en.html`（共用摘要樣式：`case-brief.css`），展示批次網格處理、LOD 與 PBR 貼圖自動化工具鏈。
- **CASE 04 — Procedural Road**：`procedural-road.html` / `procedural-road-en.html`（共用摘要樣式：`case-brief.css`），展示道路程序化場景組裝與變體生成。
- **Visual Lab**：`visual-lab.html` / `visual-lab-en.html`（`visual-lab.css`、`visual-lab.js`），收錄產品與材質視覺研究紀錄。
- **共用主題與視窗控制**：`umber-theme.css`、`type-scale.css`、`viewport-preview.js`（提供 Light / Dark 主題、桌機／行動裝置比例預覽切換與全域 `/` 識別符號適配）。

## 本機預覽

在 `portfolio-site-v5` 目錄執行任一靜態伺服器即可預覽（支援影片與相對路徑切換）：

```powershell
python -m http.server 8080
```

或使用隨附的 Node.js 預覽伺服器：

```powershell
node preview-server.mjs
```

啟動後於瀏覽器開啟 `http://127.0.0.1:8080/`（或 `http://localhost:8080/`）。

> 不建議直接以 `file://` 開啟；透過 HTTP 預覽可確保影片播放、範圍請求與跨頁導覽行為一致。

## 內容原則

- **Case 01（DSX）**：僅呈現來自 Creo、OpenUSD（`pxr`）與 NVIDIA Omniverse Kit 109 實測環境之管線數據、階段稽核結果與熱電遙測指標。
- **Case 02（Omni Mini Factory）**：USD `defectState` 僅宣稱 `Clean` / `MissingPart`；`Scratch` 明確標示為 Blender Geometry Nodes；資料集只宣稱已存在的 RGB PNG 與 JSON label。
- **Case 03（CAD Asset Toolkit）**：明示為合成工程測試網格，不宣稱真實客戶 CAD 經驗。
- **Case 04（Procedural Road）**：目前只宣稱場景變體與 metadata，不宣稱 segmentation、depth 或 bbox 標註。
- **個人資訊**：姓名（Ian Wang / 王奕儼）、職稱、公開經歷與聯絡方式僅使用本人提供之內容。
