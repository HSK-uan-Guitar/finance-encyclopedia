# 財經百科（PWA 互動學習 App）

整合台指期權與技術籌碼、個體與總體經濟、財務報表與初級會計學、資產配置（美／台／歐 ETF・債券・外匯・原物料・加密貨幣）與台灣個人理財的互動式學習網頁 App。

- **391 個核心名詞與主題**（42 個章節）
- **355 組公式與步驟數值算例**
- **86 堂系統化課程**
- **73 筆標的速查資料庫**（美／台／歐 36 檔 ETF 並排 PK、18 檔代表個股、10 類基金、9 檔加密資產）
- **10 大互動計算機＋5 個情境模擬＋3 份檢核表＋989 題實戰測驗（839 題選擇、8 題分錄、104 題計算、18 題案例、20 題申論或計算）**

## [證券投資分析人員備考](https://hsk-uan-guitar.github.io/finance-encyclopedia/#analyst)

依證基會 [115 年第 3 次資格測驗簡章](https://www.sfi.org.tw/Node?id=216) 第十類與[近期公開試卷](https://www.sfi.org.tw/Node?id=217) 安排四科。每科一份 90 分鐘原創模擬卷，選擇占 70 分，申論或計算占 30 分，分科以 60 分檢視練習成果。其他梯次題數可能不同。報考須另符合簡章所列資格與證券相關工作經驗。法規、自律規範、當次適用會計準則及時事仍須依應試梯次更新。

| 科目 | 課程 | 模考單選 | 申論或計算 | 研讀主題 |
|---|---:|---:|---:|---|
| [證券交易相關法規與實務](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/law-1) | 6 | 28 | 3 | 股東會、私募、內線交易與全權委託、受託分配與財報賠償 |
| [投資學](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/invest-1) | 7 | 28 | 3 | 投資組合、CAPM、股利折現、免疫與選擇權複製、產業擴產與交易成本 |
| [會計及財務分析](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/reports-1) | 7 | 35 | 3 | 資產評價、租賃修改、稀釋 EPS、剩餘利益與槓桿、研發支出與合併沖銷 |
| [總體經濟及金融市場](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/economy-1) | 6 | 35 | 3 | 政策乘數、期限結構、貨幣與跨幣別資金成本、景氣燈號與 IS–LM |

每堂附 3 道課後單選、1 道數字填答及綜合案例。在專題閱讀中，26 篇講義各自整合一堂課與其延伸案例。未作答的 166 道計時測驗單選不進入隨機練習。交卷後已作答的單選更新進度與錯題本。申論按 3、4、3 分三項參考步驟自評，空白題零分。模考關閉後仍計時，草稿、參考評分與最近一次試卷保存在該裝置，不參與跨裝置同步。重考會覆蓋同科同一份試卷的本機記錄。

每科最後兩堂另設 30 分鐘專題卷，含 10 題單選與 2 題申論，共 50 分。交卷後可按失分主題回讀，兩種卷別獨立計時與保存。總經政策情境為假設數字，現行規定、決議及統計版本請查當期公告。

教材見 `analyst-v9.js` 和 `analyst-v10.js`，模考邏輯見 `exam-v10.js`。法規講義附全國法規資料庫連結，章節編號及練習配分為教學設計。

## 六領域系統課程

| 領域 | 堂數 | 主要內容 |
|---|---:|---|
| [初級會計](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/acct-1) | 9 | 借貸、期末調整、存貨與減損、租賃、權益、銀行調節 |
| [財報分析與估值](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/fin-1) | 8 | 從損益與周轉拆解獲利，再看折現、股利、回購與併購 |
| [總體經濟](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/macro-1) | 8 | 景氣資料、通膨、殖利率、外匯、GDP、銀行與財政政策 |
| [期貨、選擇權與籌碼](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/tx-1) | 10 | 結算、定價、流量、執行、避險與交易規則驗證 |
| [資產配置與風險管理](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/port-1) | 12 | 績效衡量、ETF、債券、風險預算與生命週期配置 |
| [個人理財與台灣稅務](https://hsk-uan-guitar.github.io/finance-encyclopedia/#course/wealth-1) | 13 | 家庭預算、股利與海外所得、購屋、保險、勞退、遺贈與提領 |

60 堂課各含四節講解、數值表格、觀念自測與一題可輸入數字的練習。課內研讀引用站內既有專題，可摺疊或進入專題頁查閱來源與題組。觀念自測供自行核對，不計入 989 題。課程頁與實戰測驗共用計算題完成紀錄。

課程資料位於 `courses-v5.js` 和 `market-v7.js`，沿用既有課次 ID 與完成紀錄。編輯後在專案根目錄執行 `node check-study.cjs`，核對課程順序、題目答案、詞條、專題及離線清單。

## 台灣制度與延伸閱讀

2026-12-23 查核。綜所稅使用 115、116 所得年度，遺產及贈與按事件年度切換。公式見 `tax.js`，各專題文末連到主管機關，地方稅率與個案資格須另查。實驗室 10 支援股利跨級距比較、逐筆一般股利補充保費與遺贈稅估算。

[市場先生文章](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/rich01) 收錄 2,404 筆可離線搜尋的標題與分類。點選後由 `reader-v8.js` 透過原站公開介面讀取單篇，在 App 中排版文字、表格及原站圖片。文中已收錄的市場先生文章可繼續在 App 內閱讀，站外連結只顯示文字。影片、互動工具和原網頁樣式不載入。

依標題與 81 個原站分類歸入 25 個學習主題，每個主題共用 3 題。其中六篇另有各兩道專文題。原文與圖片只在連線時載入，請求使用 `no-store`，不寫入離線快取或進度備份。舊版的本機副本可在「市場先生原文」中按「清除舊版原文與圖片」，只移除該裝置專用書庫和兩項下載偏好，保留書籤、答題及課程進度。

「投資與理財講義」收錄八篇原創教材，涵蓋比特幣價格預測、退休收支、基金費用、債券 ETF、外幣換算、定期定額、海外刷卡及複委託。每篇附計算示範、三道專屬練習與對應課程，收在 `guides-v8.js`，隨 App 更新，可離線閱讀。原文及圖片權利歸各權利人所有。

## [專題閱讀](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read)

89 篇文章從家庭預算、退休提領與實際交易，談到市場機制、企業記帳和財報分析。可搜尋全文或依主題篩選，文末提供詞條、參考資料及本篇測驗。隱藏詞條會同步排除對應的專題練習題。

### 研究與課本講義

- 《Economics》[選擇與均衡](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/choice)、[因果推論](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/evidence)、[最適化](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/optimize)
- [退休提領的動態決策](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/guardrails)
- [生命週期資產配置](https://hsk-uan-guitar.github.io/finance-encyclopedia/#read/lifecycle)

各講提供來源範圍、分節目錄、推導、例題與測驗。頁碼依本次使用的 PDF 檔案順序計算。網站收錄原創講解，未上傳原始 PDF。

### 教材範圍

- Acemoglu、Laibson、List《Economics》全球第 3 版的 84 頁節錄。正文涵蓋第 1、2 章與圖表附錄，止於第 3.2 節（書頁 83）。邊際分析及後續主題為獨立延伸。
- Libby、Libby、Hodge《Financial Accounting》第 9 版及初會講義，涵蓋第 1–13 章與內控實作。詞條所列章次依教科書編排。
- Guyton 與 Klinger 2006 年提領規則研究，以及 Anarkulova、Cederburg 與 O’Doherty 2025 年 7 月 10 日版生命週期投資研究。研究結果受模型與樣本限制。
- 站內專題引用或延伸閱讀涵蓋市場先生 133 篇文章。來源連結見各篇文末，試算採假設費率。

站內教材與原創題目在 `study-v4.js`、`courses-v5.js`、`market-v7.js`、`guides-v8.js`、`analyst-v9.js` 和 `analyst-v10.js`。更新檔名時請同步修改 `index.html` 與 `sw.js` 的離線清單與快取版本，並保留既有詞條與題目 ID。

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
