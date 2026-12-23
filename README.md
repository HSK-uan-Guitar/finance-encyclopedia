# 財經百科（PWA 互動學習 App）

整合台指期權與技術籌碼、個體與總體經濟、財務報表與初級會計學、資產配置（美／台／歐 ETF・債券・外匯・原物料・加密貨幣）與台灣個人理財的互動式學習網頁 App。

- **387 個核心名詞與主題**（41 個章節）
- **351 組公式與步驟數值算例**
- **30 堂系統化課程**
- **73 筆標的速查資料庫**（美／台／歐 36 檔 ETF 並排 PK、18 檔代表個股、10 類基金、9 檔加密資產）
- **10 大互動計算機＋5 個情境模擬＋3 份檢核表＋528 題實戰測驗（484 題選擇、8 題分錄、18 題計算、18 題案例）**

## 台灣制度與延伸閱讀

2026-12-23 查核。綜所稅使用 115、116 所得年度，遺產及贈與按事件年度切換。公式見 `tax.js`，各專題文末連到主管機關，地方稅率與個案資格須另查。實驗室 10 支援股利跨級距比較、逐筆一般股利補充保費與遺贈稅估算。

`rich-index.js` 收錄市場先生公開索引 2,404 筆標題、分類及原文連結。[離線可查索引](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/rich01)，原文須連網。站內另有原創教材和練習。

## [專題閱讀](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read)

55 篇文章從家庭預算、退休提領與實際交易，談到市場機制、企業記帳和財報分析。可搜尋全文或依主題篩選，文末提供詞條、參考資料及本篇測驗。隱藏詞條會同步排除對應的專題練習題。

### 研究與課本講義

- 《Economics》[選擇與均衡](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/choice)、[因果推論](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/evidence)、[最適化](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/optimize)
- [退休提領的動態決策](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/guardrails)
- [生命週期資產配置](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/lifecycle)

各講提供來源範圍、分節目錄、推導、例題與測驗。頁碼依本次使用的 PDF 檔案順序計算。網站收錄原創講解，未上傳原始 PDF。

### 教材範圍

- Acemoglu、Laibson、List《Economics》全球第 3 版的 84 頁節錄。正文涵蓋第 1、2 章與圖表附錄，止於第 3.2 節（書頁 83）。邊際分析及後續主題為獨立延伸。
- Libby、Libby、Hodge《Financial Accounting》第 9 版及初會講義，涵蓋第 1–13 章與內控實作。詞條所列章次依教科書編排。
- Guyton 與 Klinger 2006 年提領規則研究，以及 Anarkulova、Cederburg 與 O’Doherty 2025 年 7 月 10 日版生命週期投資研究。研究結果受模型與樣本限制。
- 站內專題引用或延伸閱讀涵蓋市場先生 129 篇文章。來源連結見各篇文末，試算採假設費率。

新增的教材與原創題目在 `study-v4.js`。更新檔名時請同步修改 `index.html` 與 `sw.js` 的離線清單與快取版本，並保留既有詞條與題目 ID。

## 線上網址
- https://hsk-uan-guitar.github.io/finance-encyclopedia/

## 安裝成手機／平板／電腦 App（PWA）
- **Android Chrome**：開啟網址 → 右上角 `⋮` → **「安裝應用程式」**（或「加到主畫面」）。
- **iPhone / iPad Safari**：開啟網址 → 底部「分享」→ **「加入主畫面」**。
- **電腦 Chrome / Edge**：開啟網址 → 網址列右側 **安裝圖示** → 安裝為獨立視窗 App。

## 手機・平板・電腦三端自動同步（GitHub 私人 Gist）
1. 點網頁右上角 **「同步」** 按鈕。
2. 點 **「點此一鍵產生 Token ↗」**（僅勾選 `gist` 權限），建議 Expiration 選 `No expiration`，產生後複製 `ghp_...`。
3. 在手機、平板、電腦各自貼上同一組 Token（Gist ID 留空會自動對應同一個私人進度檔）並按 **「儲存並立即雙向同步」** 即可完成！
4. 同時也內建 **本機 JSON 檔案備份** 與 **一鍵進度碼** 作為離線備援。
