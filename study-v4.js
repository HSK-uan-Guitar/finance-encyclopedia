// Article lines use # for section headings, = for formulas and | for table rows.
const STUDY_SOURCES = {
  "A": {
    "label": "Libby、Libby、Hodge《Financial Accounting》第 9 版與初級會計課堂講義"
  },
  "E": {
    "label": "Acemoglu、Laibson、List《Economics》全球第 3 版（節錄至第 3.2 節）"
  },
  "G": {
    "label": "Guyton & Klinger（2006）Decision Rules and Maximum Initial Withdrawal Rates"
  },
  "L": {
    "label": "Anarkulova、Cederburg、O’Doherty（2025 年 7 月 10 日版）Beyond the Status Quo: A Critical Assessment of Lifecycle Investment Advice"
  },
  "R10": {
    "label": "市場先生・給新手的從0到1索引",
    "url": "https://rich01.com/mr-market-for-new/"
  },
  "R17": {
    "label": "市場先生・股票入門",
    "url": "https://rich01.com/learn-stock-all/"
  },
  "R18": {
    "label": "市場先生・ETF入門",
    "url": "https://rich01.com/etf0050/"
  },
  "R19": {
    "label": "市場先生・基金入門",
    "url": "https://rich01.com/fund-01/"
  },
  "R20": {
    "label": "市場先生・美股入門",
    "url": "https://rich01.com/us-stock-invest-all/"
  },
  "R21": {
    "label": "市場先生・債券入門",
    "url": "https://rich01.com/what-is-bonds/"
  },
  "R22": {
    "label": "市場先生・認識資產配置",
    "url": "https://rich01.com/how-asset-allocation-1/"
  },
  "R26": {
    "label": "市場先生・ETF費用有哪些",
    "url": "https://rich01.com/etf-all-expense/"
  },
  "R27": {
    "label": "市場先生・台股ETF怎麼買",
    "url": "https://rich01.com/how-buy-etfs/"
  },
  "R29": {
    "label": "市場先生・投資進階",
    "url": "https://rich01.com/invest-asset-return/"
  },
  "R31": {
    "label": "市場先生・期貨",
    "url": "https://rich01.com/what-is-futures/"
  },
  "R32": {
    "label": "市場先生・選擇權",
    "url": "https://rich01.com/what-is-options/"
  },
  "R33": {
    "label": "市場先生・權證",
    "url": "https://rich01.com/what-warrant/"
  },
  "R34": {
    "label": "市場先生・加密貨幣",
    "url": "https://rich01.com/how-to-invest-in-cryptocurrencies/"
  },
  "R39": {
    "label": "市場先生・投資稅務",
    "url": "https://rich01.com/tax-saving01/"
  },
  "R40": {
    "label": "市場先生・投資統計研究",
    "url": "https://rich01.com/blog-page_5/"
  },
  "R45": {
    "label": "市場先生・海外消費信用卡",
    "url": "https://rich01.com/credit-card-oversea/"
  },
  "R46": {
    "label": "市場先生・哩程累積信用卡",
    "url": "https://rich01.com/creditcard-miles-rewards/"
  },
  "R48": {
    "label": "市場先生・美元定存利率排名",
    "url": "https://rich01.com/usd-deposit-all/"
  },
  "R50": {
    "label": "市場先生・數位帳戶比較",
    "url": "https://rich01.com/digital-account-review/"
  },
  "R61": {
    "label": "市場先生・勞保與勞退的差別",
    "url": "https://rich01.com/dif-retire-insurance/"
  },
  "R69": {
    "label": "市場先生・是否選擇勞退自提",
    "url": "https://rich01.com/243765-2/"
  },
  "R71": {
    "label": "市場先生・勞退自提與節稅試算",
    "url": "https://rich01.com/blog-post_21-2/"
  },
  "R14": {
    "label": "市場先生・投資新手常犯的錯誤",
    "url": "https://rich01.com/10-6/"
  },
  "R3": {
    "label": "市場先生・美股開戶",
    "url": "https://rich01.com/us-stocks-broker-choose/"
  },
  "R12": {
    "label": "市場先生・開始投資前的準備",
    "url": "https://rich01.com/5-4/"
  },
  "R44": {
    "label": "市場先生・現金回饋信用卡",
    "url": "https://rich01.com/best-only-cashback-credit-cards/"
  },
  "R51": {
    "label": "市場先生・銀行VIP資訊整理",
    "url": "https://rich01.com/bank-financial-management-comparison/"
  },
  "famt": {
    "label": "116年發生之繼承或贈與案件適用免稅額、不計入遺產",
    "url": "https://www.dot.gov.tw/download/5e1d322756004d10a2ceb400adf7e3ff"
  },
  "gfr": {
    "label": "4503 贈與稅應納稅額如何計算？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/gift-tax/exemption-calculation/Bj0gO35"
  },
  "houselegal": {
    "label": "房屋稅條例",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340102"
  },
  "rules": {
    "label": "土地稅法",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340096"
  },
  "rent": {
    "label": "1210  綜合所得稅申報房屋租金支出特別扣除之規定如何？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/filling/mMbJabb"
  },
  "bank": {
    "label": "1203 綜合所得稅之儲蓄投資特別扣除額包括那些？限額多少？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/filling/DP95za"
  },
  "annual": {
    "label": "公告116年度綜合所得稅及所得基本稅額相關免稅額、扣除額、課稅級距及計算退職所得定額免稅之金額",
    "url": "https://www.dot.gov.tw/singlehtml/ch26?cntId=81e184950e384b6caa0339fd184e29af"
  },
  "quick": {
    "label": "116 年度綜合所得稅速算公式",
    "url": "https://www.dot.gov.tw/download/c208c02a51404728940e618f9c924932"
  },
  "tab": {
    "label": "116年度綜合所得稅及所得基本稅額相關免稅額、扣除額及課稅級距金額一覽表",
    "url": "https://www.dot.gov.tw/download/8045c886b1954ecba798a6f5451e2b46"
  },
  "taxlaw": {
    "label": "所得稅法",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340003"
  },
  "living": {
    "label": "公告115年度每人基本生活所需費用金額",
    "url": "https://www.dot.gov.tw/singlehtml/ch26?cntId=36bc6fab4275425c82ae4b32af1e706a"
  },
  "rich-222": {
    "label": "市場先生｜2026 綜合所得稅怎麼算？所得稅級距多少？最完整的綜所稅懶人包",
    "url": "https://rich01.com/personal-tax-taiwan/"
  },
  "rich-223": {
    "label": "市場先生｜報稅新制有哪些？申報綜所稅新制解析 (適用於2027年報稅)",
    "url": "https://rich01.com/personal-tax-new-policy/"
  },
  "childcare": {
    "label": "1208 綜合所得稅申報幼兒學前特別扣除之規定如何？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/filling/RvOb1Q2"
  },
  "longterm": {
    "label": "1209 綜合所得稅申報長期照顧特別扣除之規定如何?",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/filling/Q93kjbx"
  },
  "marry": {
    "label": "1305 納稅義務人與配偶是否應合併申報綜合所得稅？在年度中結婚或離婚，應如何申報？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/file-procedure/krj7pM9"
  },
  "rich-218": {
    "label": "市場先生｜2026 夫妻報稅合併還是分開比較省稅？實際試算稅務差異",
    "url": "https://rich01.com/married-file-tax/"
  },
  "rich-215": {
    "label": "市場先生｜2026 綜所稅如何報稅？如何繳稅比較划算？手機與電腦報稅繳稅方法",
    "url": "https://rich01.com/how-to-file-tax/"
  },
  "rich-1991": {
    "label": "市場先生｜2026 股利所得稅要多少？如何節稅？最完整的股利所得稅懶人包",
    "url": "https://rich01.com/stock-tax-3/"
  },
  "rich-1900": {
    "label": "市場先生｜「不參加」除權息可以節稅？股利配息想合法節稅應該如何計算？要注意哪些事？",
    "url": "https://rich01.com/dividend-tax-saving-1/"
  },
  "nhirule": {
    "label": "補充保險費計算公式-衛生福利部中央健康保險署,NHI-健保服務-投保與保費-補充保險費-補充保險費計算與繳納",
    "url": "https://www.nhi.gov.tw/ch/cp-4516-74b0f-2613-1.html"
  },
  "rich-1755": {
    "label": "市場先生｜股利要繳多少二代健保補充保費？如何節稅二代健保補充保費？季配息有什麼影響？",
    "url": "https://rich01.com/dividend-insurance-tax-2/"
  },
  "rich-843": {
    "label": "市場先生｜年終獎金要扣稅嗎？最完整的年終獎金/三節獎金問答懶人包",
    "url": "https://rich01.com/year-end-bonus-tax-qa/"
  },
  "rich-746": {
    "label": "市場先生｜定存利息要繳稅嗎？台幣定存/外幣定存課稅規定，節稅的4種方法",
    "url": "https://rich01.com/is-fixed-deposit-interest-taxable/"
  },
  "rich-527": {
    "label": "市場先生｜租屋報稅怎麼申報？申報限制/準備文件/房東不給報怎麼辦？",
    "url": "https://rich01.com/rental-expenses-tax/"
  },
  "rich-646": {
    "label": "市場先生｜分離課稅是什麼？哪些所得是分離課稅，如何計算及申報稅額",
    "url": "https://rich01.com/separation-tax/"
  },
  "family": {
    "label": "公告116年發生之繼承或贈與案件適用遺產稅、贈與稅之免稅額、不計入遺產總額之金額、各項扣除額及課稅級距金額",
    "url": "https://www.dot.gov.tw/singlehtml/ch26?cntId=b2e49ec7ab8e4567af1557b2a6bd17fb"
  },
  "inhamt": {
    "label": "3501 被繼承人的免稅額多少？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/exemption/5qQDqg9"
  },
  "inhrt": {
    "label": "3601 遺產稅應納稅額如何計算？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/payable/aYEGrlw"
  },
  "spouse": {
    "label": "3502 被繼承人遺有配偶者，得自遺產總額中扣除的金額多少？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/exemption/BGlqqL2"
  },
  "child": {
    "label": "3503 被繼承人遺有第一順序繼承人（直系血親卑親屬，如子女及代位繼承孫子女等）每人得自遺產總額中扣除的金額多少？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/exemption/oAwRRQM"
  },
  "funeral": {
    "label": "3508 得自遺產總額中扣除之喪葬費多少？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/exemption/EorV9GG"
  },
  "deadline": {
    "label": "3107 遺產稅應於何時辦理申報？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/estate-tax/filing/N3rNv73"
  },
  "taxgift": {
    "label": "遺產及贈與稅法",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340072"
  },
  "civil": {
    "label": "民法",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=B0000001"
  },
  "rich-1250": {
    "label": "市場先生｜2026 遺產稅是什麼？如何節稅？最新最完整的遺產稅懶人包",
    "url": "https://rich01.com/inheritance-tax-tw-0/"
  },
  "gfa": {
    "label": "4501 計算贈與稅可減除的免稅額多少？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/gift-tax/exemption-calculation/JENLVwO"
  },
  "gfwhen": {
    "label": "4104 贈與稅應於什麼時候辦理申報",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/gift-tax/filing/LK5gP1Z"
  },
  "rich-1249": {
    "label": "市場先生｜贈與稅是什麼？免稅額多少？最新最完整的贈與稅懶人包",
    "url": "https://rich01.com/what-is-gift-tax-0/"
  },
  "rich-1745": {
    "label": "市場先生｜生前將土地、房子過戶子女要多少費用？該用「贈與」還是「買賣」稅金最少？",
    "url": "https://rich01.com/land-transfer-tax-1/"
  },
  "houses": {
    "label": "稅制介紹-房屋稅2.0",
    "url": "https://www.mof.gov.tw/house/multiplehtml/a6d7b0a6e9e34b88893c260e285b784f"
  },
  "rich-447": {
    "label": "市場先生｜2026 房屋稅是什麼？何時繳納及如何節省房屋稅",
    "url": "https://rich01.com/house-tax-tw-0/"
  },
  "rich-272": {
    "label": "市場先生｜「投資房地產，房子租不出去就自己住？」這並不是好的投資決策",
    "url": "https://rich01.com/bad-investment-decisions01/"
  },
  "landrule": {
    "label": "自己住的房子已經按住家用稅率課徵房屋稅，土地是否不用再申請就可以按自用住宅用地稅率課徵地價稅？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/local/land-value-tax/zLQKwk5"
  },
  "rich-1048": {
    "label": "市場先生｜地價稅是什麼？何時要繳納及如何節省地價稅",
    "url": "https://rich01.com/land-tax-0/"
  },
  "rsale": {
    "label": "1809 如何計算房屋土地交易所得額(或損失金額)及課稅所得？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/house-tax-and-land-tax-consolidation-question/bD1Kz5A"
  },
  "selfhouse": {
    "label": "1811 「自住房地租稅優惠」的適用條件有哪些?應如何計算「自住房地免稅額」？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/house-tax-and-land-tax-consolidation-question/zVYM8j0"
  },
  "rtime": {
    "label": "1803  什麼時間應辦理個人房屋土地交易所得稅申報？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/house-tax-and-land-tax-consolidation-question/Grxw6g5"
  },
  "rehouse": {
    "label": "1812 什麼是重購自住房地扣抵稅額？應檢附什麼證明文件？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/house-tax-and-land-tax-consolidation-question/app8KMl"
  },
  "rich-1462": {
    "label": "市場先生｜房地合一稅2.0 是什麼？稅率/申報/重購/退稅房地合一稅解析",
    "url": "https://rich01.com/house-land-tax-combine-0/"
  },
  "rich-1607": {
    "label": "市場先生｜賣房入門懶人包》房屋如何出售？賣房時要繳什麼稅？要注意哪些風險？",
    "url": "https://rich01.com/sell-house-know-0/"
  },
  "deedrate": {
    "label": "契稅課徵稅率如何？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/local/deed-tax/Z5z3mQJ"
  },
  "lvchild": {
    "label": "移轉房地給子女，究以買賣或贈與方式稅負較輕？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/local/land-value-increment-tax/RrDRDzQ"
  },
  "rich-1044": {
    "label": "市場先生｜契稅是什麼？何時要申報/如何節省契稅",
    "url": "https://rich01.com/deed-tax-tw-0/"
  },
  "rich-993": {
    "label": "市場先生｜土地增值稅是什麼？大約多少？自用、贈與、重購退稅試算詳解",
    "url": "https://rich01.com/land-value-increment-tax-0/"
  },
  "rich-1708": {
    "label": "市場先生｜買賣房屋要繳哪些稅？一次了解買屋/持屋/賣屋時要繳的稅費",
    "url": "https://rich01.com/buy-house-tax-all-0/"
  },
  "rich-1606": {
    "label": "市場先生｜買房新手懶人包》首購族看房重點/稅費/貸款注意事項/買房8大疑問全揭露",
    "url": "https://rich01.com/how-buy-house-0/"
  },
  "loan": {
    "label": "1231 綜合所得稅申報列舉扣除自用住宅購屋借款利息之規定如何？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/deduction/313OKzw"
  },
  "ins": {
    "label": "1230 綜合所得稅申報列舉扣除保險費之規定如何？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/exemption-scope/deduction/DJM6N9a"
  },
  "basiclaw": {
    "label": "所得基本稅額條例",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0340115"
  },
  "bcalc": {
    "label": "1733 什麼是基本稅額？如何計算？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/basic-tax-question/calculation/kM5p8PQ"
  },
  "bscope": {
    "label": "1709  應計入114年度個人基本所得額的項目有哪些？",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/individual-income-tax/basic-tax-question/scope/reRxw29"
  },
  "rich-661": {
    "label": "市場先生｜2026 海外所得稅課稅 – 海外所得該怎麼節稅？(境外基金、美股配息、資本利得)",
    "url": "https://rich01.com/oversea-fund-tax-2018/"
  },
  "rich-1014": {
    "label": "市場先生｜基金所得稅懶人包 – 基金配息要課稅嗎？3個節稅方法整理",
    "url": "https://rich01.com/fund-tax-for-tw-all/"
  },
  "irsa": {
    "label": "Estate tax for nonresidents not citizens of the United States | Internal Revenue Service",
    "url": "https://www.irs.gov/businesses/small-businesses-self-employed/estate-tax-for-nonresidents-not-citizens-of-the-united-states"
  },
  "rich-1264": {
    "label": "市場先生｜美股遺產稅》投資人如何預先安排，讓家人取回海外遺產？",
    "url": "https://rich01.com/federal-estate-tax-for-nonresident-aliens-us/"
  },
  "rich-487": {
    "label": "市場先生｜愛爾蘭籍美股ETF清單：投資美股有稅務優勢",
    "url": "https://rich01.com/irish-domiciled-etf-list/"
  },
  "rich-1148": {
    "label": "市場先生｜投資美股要繳稅嗎？美股配息30%預扣稅及海外所得稅詳解",
    "url": "https://rich01.com/us-dividend-tax/"
  },
  "rich-52": {
    "label": "市場先生｜安養信託是什麼？費用、優缺點、適合誰一次看懂",
    "url": "https://rich01.com/elder-care-trust/"
  },
  "rich-366": {
    "label": "市場先生｜在台灣設立家族信託好嗎？費用門檻和稅務解析",
    "url": "https://rich01.com/tw-family-trusts/"
  },
  "rich-380": {
    "label": "市場先生｜如何透過家族信託做財富傳承？門檻、費用、稅務解析",
    "url": "https://rich01.com/what-is-family-trusts/"
  },
  "rich-413": {
    "label": "市場先生｜遺囑信託是什麼？遺囑信託辦理流程/稅負/費用/優缺點整理",
    "url": "https://rich01.com/what-is-testamentary-trust/"
  },
  "employlaw": {
    "label": "就業保險法",
    "url": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=N0050021"
  },
  "rich-1059": {
    "label": "市場先生｜緊急預備金是什麼？多少才夠？最完整的緊急預備金指南",
    "url": "https://rich01.com/emergency-reserve/"
  },
  "rich-605": {
    "label": "市場先生｜理財規劃怎麼做？財務規劃的觀念及步驟",
    "url": "https://rich01.com/financial-planning-3steps/"
  },
  "rich-276": {
    "label": "市場先生｜房貸轉貸划算嗎？2026最新轉貸利率與實際費用試算",
    "url": "https://rich01.com/what-is-transfer-house-loan/"
  },
  "rich-282": {
    "label": "市場先生｜寬限期是什麼？2026房貸寬限期試算比較與注意事項",
    "url": "https://rich01.com/what-mortgage-grace-period/"
  },
  "rich-727": {
    "label": "市場先生｜房貸繳不出來怎麼辦？房子會被法拍嗎？7種解決方法",
    "url": "https://rich01.com/mortgage-default/"
  },
  "rich-150": {
    "label": "市場先生｜2026 信用貸款推薦哪間銀行？18間銀行信貸利率比較/額度/手續費",
    "url": "https://rich01.com/what-is-credit-loans/"
  },
  "rich-278": {
    "label": "市場先生｜循環型信用貸款是什麼？2026年循環型信用貸款銀行比較整理",
    "url": "https://rich01.com/revolving-loan/"
  },
  "rich-1062": {
    "label": "市場先生｜貸款投資可行嗎？先了解3大風險及5大借貸投資原則",
    "url": "https://rich01.com/loan-invest-risk/"
  },
  "rich-35": {
    "label": "市場先生｜保險種類有哪些？常見保險分類、保障內容完整整理",
    "url": "https://rich01.com/insurance-type-6/"
  },
  "rich-54": {
    "label": "市場先生｜壽險是什麼？定期vs終身壽險差在哪？壽險提前解約會怎樣？",
    "url": "https://rich01.com/what-life-insurance-whole-or-not/"
  },
  "rich-117": {
    "label": "市場先生｜讀者提問：保險要買多少才夠？我的保險規劃與觀念(從風險、預算到資產)",
    "url": "https://rich01.com/how-much-insurance-do-you-need/"
  },
  "rich-70": {
    "label": "市場先生｜新生兒保單怎麼買？新生兒保險規劃重點、投保時機一次看懂",
    "url": "https://rich01.com/how-baby-insurance-plan/"
  },
  "rich-1453": {
    "label": "市場先生｜身故保險金受益人怎麼填？不想被課遺產稅這樣做",
    "url": "https://rich01.com/insurance-beneficiary-fill/"
  },
  "rich-57": {
    "label": "市場先生｜我該買儲蓄險嗎？利率怎麼算？最完整的儲蓄險解析懶人包",
    "url": "https://rich01.com/what-insurance-saving-plan/"
  },
  "rich-86": {
    "label": "市場先生｜2026 海外旅平險推薦比較：挑選重點、保障範圍、出國保險時間怎麼算",
    "url": "https://rich01.com/overseas-travel-insurance/"
  },
  "rich-64": {
    "label": "市場先生｜意外險是什麼？意外險理賠項目/範圍、和醫療險實支實付的差異",
    "url": "https://rich01.com/what-is-accident-insurance-0/"
  },
  "rich-32": {
    "label": "市場先生｜讀者提問：如何檢視與調整資產配置？什麼情況下會新增投資標的及比重？",
    "url": "https://rich01.com/asset-allocation-review/"
  },
  "rich-137": {
    "label": "市場先生｜讀者提問：股債雙殺時的投資選擇？",
    "url": "https://rich01.com/stock-bond-selloff/"
  },
  "rich-179": {
    "label": "市場先生｜讀者提問：小資族投資一定要資產配置嗎？要怎麼配置呢？",
    "url": "https://rich01.com/asset-allocation-for-small-investors/"
  },
  "rich-679": {
    "label": "市場先生｜簡單資產配置 VS 多元資產配置，哪一種方式比較好？",
    "url": "https://rich01.com/simple-vs-diverse-asset-allocation/"
  },
  "rich-11": {
    "label": "市場先生｜MDD最大回檔與市場波動性，在衡量風險的關聯性",
    "url": "https://rich01.com/mdd-market-volatility/"
  },
  "rich-175": {
    "label": "市場先生｜如何解讀歷史上的劇烈回檔？不要只看下跌幅度，也要了解發生原因",
    "url": "https://rich01.com/thinking-about-the-risk-of-mdd/"
  },
  "rich-10": {
    "label": "市場先生｜原型ETF與槓桿ETF的報酬與風險差多少？以QQQ(原型ETF)、QLD(2倍槓桿)、TQQQ(3倍槓桿)為比較案例",
    "url": "https://rich01.com/etf-vs-leveraged-etf-risk-return/"
  },
  "rich-220": {
    "label": "市場先生｜槓桿ETF長期資產配置可行嗎？一次看懂報酬與風險",
    "url": "https://rich01.com/leveraged-etf01/"
  },
  "rich-133": {
    "label": "市場先生｜我可以動用槓桿投資嗎？開槓桿前的9大評估與風險控管",
    "url": "https://rich01.com/prerequisites-for-using-leverage/"
  },
  "rich-219": {
    "label": "市場先生｜ETF規模大小重要嗎？對投資人與市場的影響",
    "url": "https://rich01.com/etf-aum01/"
  },
  "rich-129": {
    "label": "市場先生｜ETF用Swap合成複製法，和實物複製法差異在哪？報酬差多少？以愛爾蘭籍美股ETF為例",
    "url": "https://rich01.com/physical-vs-swap-synthetic-replication/"
  },
  "rich-192": {
    "label": "市場先生｜迷思：台股大漲，是因為大家都買ETF？",
    "url": "https://rich01.com/etf-buying-drive-taiwan-stocks/"
  },
  "rich-1597": {
    "label": "市場先生｜交易對手風險是什麼？投資時如何減少違約與信用風險？",
    "url": "https://rich01.com/what-is-counterparty-risk/"
  },
  "rich-149": {
    "label": "市場先生｜債券存續期間是什麼？存續期間與利率變動的關係？",
    "url": "https://rich01.com/what-is-bond-duration-0/"
  },
  "rich-488": {
    "label": "市場先生｜債券凸性是什麼？如何影響利率和債券價格的計算方式？",
    "url": "https://rich01.com/bond-convexity/"
  },
  "rich-409": {
    "label": "市場先生｜債券投資迷思：債券ETF股價漲跌有風險，直接買債券就沒有下跌風險嗎？",
    "url": "https://rich01.com/bond-investing-misconceptions2/"
  },
  "rich-357": {
    "label": "市場先生｜Fed是什麼？Fed升降息的影響？重點一次看懂",
    "url": "https://rich01.com/waht-is-fed-libor-and-sibor/"
  },
  "rich-338": {
    "label": "市場先生｜讀者提問：美國公司債券型ETF，投資期間10年，要考量哪些風險？",
    "url": "https://rich01.com/corporate-bond-etf-risk/"
  },
  "rich-402": {
    "label": "市場先生｜債券怎麼買才划算？ 報價內含多少手續費才合理",
    "url": "https://rich01.com/handling-fees-included-in-bond-quotes/"
  },
  "rich-441": {
    "label": "市場先生｜債券ETF股利殖利率，並無法判斷報酬好壞，意義也不等於單一債券YTM",
    "url": "https://rich01.com/bond-etf-yields-are-meaningless/"
  },
  "rich-700": {
    "label": "市場先生｜美元匯率風險會很高嗎？投資海外基金/ETF/股票/債券時，匯率問題該如何思考？",
    "url": "https://rich01.com/the-exchange-rate-risk-of-u-s-dollar-products/"
  },
  "rich-416": {
    "label": "市場先生｜匯率如何影響基金績效？介紹基金投資的匯差和買賣價差",
    "url": "https://rich01.com/fund-exchange-effect/"
  },
  "rich-421": {
    "label": "市場先生｜基金級別是什麼？看懂基金名稱後面的英文字母意思",
    "url": "https://rich01.com/fund-name-aa-at-acc/"
  },
  "rich-423": {
    "label": "市場先生｜境外基金、境內基金是什麼意思？(境外、境內、海外、國內基金差異)",
    "url": "https://rich01.com/what-offshore-fund/"
  },
  "rich-365": {
    "label": "市場先生｜0050ETF連結基金持有現金，績效與0050ETF差異大嗎？ – 讀者提問",
    "url": "https://rich01.com/0050-etf-connect-fund-03/"
  },
  "rich-406": {
    "label": "市場先生｜台股ETF和指數型基金，追蹤誤差比美股大？2014-2022年數據比較",
    "url": "https://rich01.com/tw-etf-vs-tif/"
  },
  "rich-1665": {
    "label": "市場先生｜基金ETF投資績效實測比較：定期定額 vs 定期定值 vs 定期定股",
    "url": "https://rich01.com/3-systematic-investment-plan-vs/"
  },
  "rich-210": {
    "label": "市場先生｜台股主動式ETF vs 共同基金：6大差異與選擇重點整理",
    "url": "https://rich01.com/taiwan-active-etf-vs-mutual-fund/"
  },
  "rich-525": {
    "label": "市場先生｜回測局限性：回測有哪些限制？要怎麼避免無效回測？",
    "url": "https://rich01.com/limitation-of-backtesting/"
  },
  "rich-538": {
    "label": "市場先生｜回測是什麼？為什麼需要回測？",
    "url": "https://rich01.com/what-is-backtesting/"
  },
  "rich-1084": {
    "label": "市場先生｜斯隆比率是什麼？計算公式及如何用它分析企業收入品質",
    "url": "https://rich01.com/what-is-sloan-ratio/"
  },
  "rich-650": {
    "label": "市場先生｜流動資產是什麼？了解企業資產快速變現的能力",
    "url": "https://rich01.com/current-assets/"
  },
  "rich-665": {
    "label": "市場先生｜約當現金是什麼？約當現金增減對企業的影響",
    "url": "https://rich01.com/cash-equivalents/"
  },
  "rich-1056": {
    "label": "市場先生｜財務比率教學》投資股票基礎4大類型財務比率指標意義",
    "url": "https://rich01.com/financial-ratios-4/"
  },
  "rich-434": {
    "label": "市場先生｜本益比河流圖是什麼？怎麼看？本益比河流圖選股的注意事項",
    "url": "https://rich01.com/price-to-earning-ratio-river/"
  },
  "rich-411": {
    "label": "市場先生｜為什麼基本分析會失效？3個主要原因",
    "url": "https://rich01.com/financial-report-analysis-benefits/"
  },
  "rich-1188": {
    "label": "市場先生｜EBITDA稅前息前折舊攤銷前獲利 是什麼意思？如何計算及使用注意事項",
    "url": "https://rich01.com/what-is-ebitda-0/"
  },
  "rich-985": {
    "label": "市場先生｜商譽減值是什麼？對財報有什麼影響？最新法規及案例分享",
    "url": "https://rich01.com/goodwill-impairment/"
  },
  "rich-988": {
    "label": "市場先生｜每股淨值BVPS是什麼？每股帳面價值越高越好嗎？",
    "url": "https://rich01.com/what-is-book-value-per-share/"
  },
  "rich-734": {
    "label": "市場先生｜會計年度(Fiscal Year)是什麼？日曆年度 vs. 非日曆年度",
    "url": "https://rich01.com/fiscal-year/"
  },
  "rich-557": {
    "label": "市場先生｜PPI生產者物價指數是什麼意思？和CPI有何差異？如何查詢？",
    "url": "https://rich01.com/what-is-producer-price-index/"
  },
  "rich-427": {
    "label": "市場先生｜工業生產指數IPI是什麼？編製規則/如何解讀查詢？",
    "url": "https://rich01.com/industrial-production-index-ipi/"
  },
  "rich-601": {
    "label": "市場先生｜景氣對策信號是什麼意思？景氣燈號顏色與股市有什麼關聯？",
    "url": "https://rich01.com/what-is-monitoring-indicator/"
  },
  "rich-61": {
    "label": "市場先生｜處置效應是什麼？為什麼投資人賺錢時急著賣、虧錢時卻一直抱？",
    "url": "https://rich01.com/disposition-effect/"
  },
  "rich-898": {
    "label": "市場先生｜為什麼你的財務目標遲遲無法達成？和尚打水的故事",
    "url": "https://rich01.com/investment-target-not-achieved/"
  },
  "rich-873": {
    "label": "市場先生｜定期定額是什麼？怎麼買？定期定額試算/優缺點/手續費整理",
    "url": "https://rich01.com/dollar-cost-averaging/"
  },
  "rich-926": {
    "label": "市場先生｜複利是什麼？複利計算公式是什麼？單利與複利差別？(附EXCEL檔下載)",
    "url": "https://rich01.com/what-is-compound-interest/"
  },
  "rich-436": {
    "label": "市場先生｜如何利用有限資金規劃長期投資組合？長期組合應該多久審視調整一次？ – 讀者提問",
    "url": "https://rich01.com/secrets-of-long-investment-for-limited-funds/"
  },
  "rich-101": {
    "label": "市場先生｜讀者提問：投資該留多少現金？",
    "url": "https://rich01.com/how-much-cash-to-hold-in-portfolio/"
  },
  "trade": {
    "label": "買賣股票的證券交易稅稅率是多少？(6206)",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/securities-transaction-tax/filing/mM8n39b"
  },
  "etf": {
    "label": "買賣受益憑證的證券交易稅稅率是多少？(6208)",
    "url": "https://www.etax.nat.gov.tw/etwmain/tax-info/understanding/tax-q-and-a/national/securities-transaction-tax/filing/KJZD0QV"
  },
  "rich-33": {
    "label": "市場先生｜讀者提問：退休金怎麼領？提領率設定、固定或動態提領比較",
    "url": "https://rich01.com/retirement-withdrawal-strategies/"
  },
  "rich-34": {
    "label": "市場先生｜4%法則為什麼提高到4.7%？新版法則的改變與限制",
    "url": "https://rich01.com/a-richer-retirement/"
  },
  "rich-131": {
    "label": "市場先生｜擔心4%法則失效怎麼辦？分享我怎麼看4%法則",
    "url": "https://rich01.com/has-the-4-rule-failed/"
  },
  "rich-359": {
    "label": "市場先生｜讀者提問：即將要退休了，投資如何兼顧風險與報酬率？",
    "url": "https://rich01.com/balance-between-risk-and-reward-about-retire/"
  },
  "X": {
    "label": "經濟學延伸教材｜依主題另行編寫，未依據《Economics》後續章節正文"
  },
  "E1": {
    "label": "《Economics》第 1 章｜PDF 第 37–54 頁，含教學推演"
  },
  "E2": {
    "label": "《Economics》第 2 章與附錄｜PDF 第 55–78 頁，含統計延伸"
  },
  "E3": {
    "label": "《Economics》第 3 章節錄｜PDF 第 79–84 頁，僅至第 3.2 節"
  }
};

const STUDY_CHAPTERS = [
  {
    "id": "econ-choices",
    "domain": "macro",
    "name": "2.5 選擇、實證與市場均衡"
  },
  {
    "id": "econ-policy",
    "domain": "macro",
    "name": "2.6 貿易、市場失靈與策略互動"
  },
  {
    "id": "econ-info",
    "domain": "macro",
    "name": "2.7 風險、資訊與行為"
  },
  {
    "id": "econ-growth",
    "domain": "macro",
    "name": "2.8 國民所得、金融與開放經濟"
  },
  {
    "id": "acct-cycle-lab",
    "domain": "acct",
    "name": "4.5 交易、調整與結帳實作"
  },
  {
    "id": "acct-working",
    "domain": "acct",
    "name": "4.6 內控、收款與存貨截止"
  },
  {
    "id": "acct-capital",
    "domain": "acct",
    "name": "4.7 長期資產、債務與股東權益"
  },
  {
    "id": "fin-bridge",
    "domain": "fin",
    "name": "3.6 從權責數字還原現金與趨勢"
  },
  {
    "id": "wealth-guard",
    "domain": "wealth",
    "name": "6.5 退休提領與 Guyton–Klinger 護欄"
  },
  {
    "id": "port-lifecycle",
    "domain": "port",
    "name": "5.6 生命週期投資研究判讀"
  },
  {
    "id": "port-products",
    "domain": "port",
    "name": "5.7 選基金、買債券與交易成本"
  },
  {
    "id": "tx-payoff",
    "domain": "tx",
    "name": "1.6 交易契約、履約與損益"
  },
  {
    "id": "port-review",
    "domain": "port",
    "name": "5.8 投資決策與績效檢驗"
  },
  {
    "id": "wealth-cost",
    "domain": "wealth",
    "name": "6.6 家庭預算、存款與回饋試算"
  }
];

const STUDY_TERMS = [
  {
    "id": "opp",
    "chapter": "econ-choices",
    "source": "E1",
    "title": "機會成本與經濟利潤",
    "en": "Opportunity Cost",
    "related": [
      "w-sunk-cost",
      "experiment"
    ],
    "def": "把時間、店面或資金用在某件事上，就放棄了次佳可行方案的淨收益。",
    "understand": "自有房子開店也有成本。比較出租與自營時，先扣掉兩邊各自才會發生的費用。",
    "formula": "經濟利潤＝收入－外顯成本－隱含機會成本",
    "example": "月收 12 萬，付現成本 8 萬，帳面賺 4 萬。若放棄淨租金 2 萬及受僱薪水 3 萬，經濟利潤為負 1 萬。",
    "pitfall": "同一時段只能選一份工作，不能把所有可能薪水加總。"
  },
  {
    "id": "experiment",
    "chapter": "econ-choices",
    "source": "E2",
    "title": "反事實與隨機分派",
    "en": "Counterfactual",
    "related": [
      "ev-oos",
      "marginal"
    ],
    "def": "因果效果取決於同一對象在接受與未接受措施時的結果差，但只能觀察其中之一。",
    "understand": "把合格客戶隨機分派為收信組和對照組，追蹤兩組所有人，降低本來就愛消費的人較常開信的偏誤。",
    "formula": "分派的平均效果估計＝處理組平均－對照組平均",
    "example": "各 500 人，寄信組 60 人購買，對照組 40 人。轉換率差 12%－8%＝4 個百分點。",
    "pitfall": "結果仍有抽樣誤差。只比較開信者與未開信者會破壞隨機分派。"
  },
  {
    "id": "marginal",
    "chapter": "econ-choices",
    "source": "X",
    "title": "邊際分析與最適數量",
    "en": "Marginal Analysis",
    "related": [
      "opp",
      "elastic"
    ],
    "def": "多做一單位帶來的額外利益，應與額外成本比較。",
    "understand": "若每多做一件的淨利益一路下降，依序接受淨利益為正的單位。遇到整批折扣要重算各可行方案的總淨利益。",
    "formula": "邊際淨利益＝總利益變動－總成本變動",
    "example": "加班前三小時依序多賺 500、400、250，每小時放棄休閒價值 300。淨增 200、100、負 50，做兩小時最佳。",
    "pitfall": "固定且不可退的入場費不影響進場後要再玩幾次。"
  },
  {
    "id": "eq",
    "chapter": "econ-choices",
    "source": "X",
    "title": "供需均衡與曲線移動",
    "en": "Market Equilibrium",
    "related": [
      "macro-cpi",
      "elastic"
    ],
    "def": "均衡價格使願買與願賣的數量相等。價格以外的條件改變，才使整條供給或需求曲線移動。",
    "understand": "颱風減產使每個價格下供給量都下降；沿原需求曲線走向更高價格、更少成交量。",
    "formula": "令需求量 Qd＝供給量 Qs，解出價格 P 再代回",
    "example": "Qd＝100－2P，Qs＝10＋P。解得 3P＝90，P＝30，兩邊皆為 40。",
    "pitfall": "需求與供給同時增加，成交量上升，價格方向仍取決於移動幅度。"
  },
  {
    "id": "elastic",
    "chapter": "econ-choices",
    "source": "X",
    "title": "需求價格彈性與營收",
    "en": "Price Elasticity",
    "related": [
      "fin-rev",
      "utility"
    ],
    "def": "需求彈性衡量價格每改變 1%，需求量約改變多少百分比。比較敏感度常取絕對值。",
    "understand": "以兩端平均作分母，從漲價或降價方向計算會得到相同的弧彈性。",
    "formula": "弧彈性絕對值＝（數量差÷平均量）的絕對值 ÷（價差÷均價）的絕對值",
    "example": "單價 9 變 11，銷量 120 變 80。量變 40%，價變 20%，彈性 2，營收從 1,080 降到 880。",
    "pitfall": "沿同一需求曲線才能如此推論。漲價期間也做促銷，不能直接拿前後差解讀。"
  },
  {
    "id": "utility",
    "chapter": "econ-choices",
    "source": "X",
    "title": "預算線與每元邊際效用",
    "en": "Utility Maximization",
    "related": [
      "marginal",
      "surplus"
    ],
    "def": "預算線描述花光預算能買到的商品組合。每元邊際效用衡量多花一元的額外滿足。",
    "understand": "兩種商品都買且可細分、偏好平滑時，若每元效用尚不相等，挪一點錢到較高者可改善結果。",
    "formula": "預算＝Px × X＋Py × Y；內點最適時 MUx ÷ Px＝MUy ÷ Py",
    "example": "茶 40 元多得 8 單位效用，水果 20 元多得 6。每元分別 0.2 與 0.3，先把少量支出移向水果。",
    "pitfall": "整件購買要檢查剩餘預算。只買一種商品的角點解也可能最優。"
  },
  {
    "id": "shutdown",
    "chapter": "econ-choices",
    "source": "X",
    "title": "短期停業點與退出",
    "en": "Shutdown Rule",
    "related": [
      "fin-oplev",
      "surplus"
    ],
    "def": "完全競爭廠商短期即使虧損，只要收入足以彌補可避免的變動成本，生產仍可能較好。",
    "understand": "先找正產量中利潤最高者，再與停業時仍要支付的固定成本比較。長期能退出時要重新評估全部成本。",
    "formula": "標準模型停業條件為價格低於最低平均變動成本；生產相對停業的收益＝營收－變動成本",
    "example": "賣 100 件各 70，變動成本 5,000，固定成本 3,000。生產虧 1,000，停業虧 3,000。",
    "pitfall": "固定成本若能透過停業避免，也應納入比較。"
  },
  {
    "id": "surplus",
    "chapter": "econ-choices",
    "source": "X",
    "title": "經濟剩餘與價格管制",
    "en": "Economic Surplus",
    "related": [
      "eq",
      "experiment"
    ],
    "def": "消費者剩餘是願付金額超過實付的部分；生產者剩餘是售價超過最低願售價格的部分。",
    "understand": "沒有外部性且價格可調時，願付高於成本的交易創造剩餘。低於均衡的價格上限可能使部分互利交易消失。",
    "formula": "每筆總剩餘＝願付價格－邊際成本；短缺量＝需求量－供給量",
    "example": "買方願付 120，賣方成本 70，以 90 成交。買方得 30，賣方得 20，合計 50。",
    "pitfall": "只調成交價可能只改變分配，無謂損失來自總剩餘減少。"
  },
  {
    "id": "trade",
    "chapter": "econ-policy",
    "source": "X",
    "title": "比較利益與交易條件",
    "en": "Comparative Advantage",
    "related": [
      "macro-tariff",
      "external"
    ],
    "def": "能以較少的其他產品為代價生產某物，就具有該物的比較利益。",
    "understand": "即使一方兩種商品都做得快，雙方仍可能透過專業分工與交換得利。",
    "formula": "每件 X 的機會成本＝同一資源可做的 Y 數量 ÷ 可做的 X 數量",
    "example": "一天甲可寫 6 篇或畫 3 圖，乙可寫 4 篇或畫 1 圖。每圖成本各 2、4 篇，以 3 篇換一圖，甲畫乙寫都省工。",
    "pitfall": "要把運費與轉換成本納入，交換比例剛好等於一方成本時該方沒有額外利益。"
  },
  {
    "id": "external",
    "chapter": "econ-policy",
    "source": "X",
    "title": "外部成本與矯正稅",
    "en": "Pigouvian Tax",
    "related": [
      "surplus",
      "public"
    ],
    "def": "污染對第三人造成未反映在成交價的損害，市場可能生產過多。",
    "understand": "把有效率產量下的邊際外部損害納入廠商決策，使私人誘因更接近社會成本。",
    "formula": "邊際社會成本＝邊際私人成本＋邊際外部損害",
    "example": "新增一件的私人收益 95、成本 80，另造成 25 損害。私人淨得 15，社會淨損 10。",
    "pitfall": "平均歷史損害不一定等於再排放一單位的損害。"
  },
  {
    "id": "public",
    "chapter": "econ-policy",
    "source": "X",
    "title": "公共財與搭便車",
    "en": "Public Goods",
    "related": [
      "external",
      "labor"
    ],
    "def": "純公共財具有非敵對性與非排他性。多一人受益不減少他人可用量，又難阻止未付費者使用。",
    "understand": "同一套防災警報同時服務居民。評估擴充時要加總每人對同一單位的願付價值。",
    "formula": "社會邊際效益＝各受益人邊際願付金額之和",
    "example": "三戶對新增警報願付 40、35、25，合計 100，高於成本 90，淨效益 10。",
    "pitfall": "漁場雖難排他，但捕走一條魚會減少剩餘漁獲，屬共有資源。"
  },
  {
    "id": "incidence",
    "chapter": "econ-policy",
    "source": "X",
    "title": "租稅歸宿與稅楔",
    "en": "Tax Incidence",
    "related": [
      "elastic",
      "labor"
    ],
    "def": "稅楔是買方支付與賣方實收間的差額。真正的負擔取決於雙方調整數量的能力。",
    "understand": "在競爭市場，供需中較缺乏彈性的一方較難避開交易，通常承擔較多稅負。",
    "formula": "單位稅＝買價－賣方淨價；稅收＝單位稅 × 課稅後成交量",
    "example": "原價 50，課稅後買方付 56，賣方收 46。每件稅 10，買方負擔 6、賣方 4。",
    "pitfall": "法定代繳者與經濟負擔者可能不同。"
  },
  {
    "id": "labor",
    "chapter": "econ-policy",
    "source": "X",
    "title": "勞動需求與邊際產值",
    "en": "Marginal Revenue Product",
    "related": [
      "macro-wage",
      "monopoly"
    ],
    "def": "加聘一人帶來的營收增量，決定廠商最多願為這個新增勞動投入支付多少。",
    "understand": "產品價格固定時，機器改善可提高每人新增產量，進而提高勞動需求。",
    "formula": "競爭產品市場下，勞動邊際收益產值＝邊際產量 × 售價",
    "example": "多一人每天多做 12 件，每件 200 元，額外營收 2,400。若只增加薪資 2,100，日利潤多 300。",
    "pitfall": "若增產要降低售價，須用邊際收益取代價格。"
  },
  {
    "id": "monopoly",
    "chapter": "econ-policy",
    "source": "X",
    "title": "獨占定價與邊際收益",
    "en": "Monopoly Pricing",
    "related": [
      "fin-moat",
      "nash"
    ],
    "def": "單一價格獨占者想多賣，通常必須對原有銷量一起降價，所以邊際收益低於價格。",
    "understand": "先找利潤最大的數量，再從需求曲線讀可收的價格。光有市場力量仍受消費者願付金額限制。",
    "formula": "線性反需求 P＝a－bQ 時，邊際收益 MR＝a－2bQ；內點令 MR＝邊際成本",
    "example": "P＝100－Q，邊際成本 20。100－2Q＝20 得 Q＝40，代回需求得 P＝60。",
    "pitfall": "直接令價格等於邊際成本會求到競爭基準。"
  },
  {
    "id": "nash",
    "chapter": "econ-policy",
    "source": "X",
    "title": "最佳回應與納許均衡",
    "en": "Nash Equilibrium",
    "related": [
      "monopoly",
      "trade"
    ],
    "def": "在其他人策略不變時，每一方都無法單靠自己改變選擇來提高報酬。",
    "understand": "把對手每一個可能選擇固定，逐一標出自己的最佳回應，再找雙方標記重疊的位置。",
    "formula": "單方偏離收益＝改策略後報酬－原報酬；均衡時各種單方偏離收益均不大於零",
    "example": "兩店都原價各賺 8，單店降價賺 10、對手賺 2，兩店降價各賺 5。對手降價時仍以降價較好，故兩店都降價是均衡。",
    "pitfall": "均衡未必使雙方總利潤最大，重複互動也可能改變誘因。"
  },
  {
    "id": "oligopoly",
    "chapter": "econ-policy",
    "source": "X",
    "title": "寡占、獨占性競爭與集中度",
    "en": "Market Concentration",
    "related": [
      "nash",
      "external"
    ],
    "def": "寡占市場由少數企業相互牽制。獨占性競爭則有多家差異化廠商，進出市場相對容易。",
    "understand": "先界定消費者會拿哪些產品互相替代，再用市占率衡量集中程度。大企業的權重經平方後更突出。",
    "formula": "HHI＝各企業市占百分數的平方和，滿分 10,000",
    "example": "三家占 50%、30%、20%，HHI＝2,500＋900＋400＝3,800。後兩家合併後成為 5,000。",
    "pitfall": "集中度高不能單獨證明聯合定價，還要看進入障礙與競爭行為。"
  },
  {
    "id": "discount",
    "chapter": "econ-info",
    "source": "X",
    "title": "跨期選擇與現值",
    "en": "Present Value",
    "related": [
      "macro-realrate",
      "riskpremium"
    ],
    "def": "不同日期的現金要換到同一時間點才能比較。折現率反映等待所放棄的其他機會。",
    "understand": "若可用相同風險的工具累積到未來金額，今天只需準備該筆現值。",
    "formula": "現值＝未來金額 ÷ (1＋每期利率)^期數",
    "example": "兩年後收 12,100，每年 10%，先折回一年得 11,000，再折一年得 10,000。",
    "pitfall": "以今日購買力表示的金額應搭配實質折現率。"
  },
  {
    "id": "riskpremium",
    "chapter": "econ-info",
    "source": "X",
    "title": "確定等值與風險溢酬",
    "en": "Certainty Equivalent",
    "related": [
      "port-ev",
      "adverse"
    ],
    "def": "確定等值是讓人願意放棄不確定結果的確定金額。風險趨避者可接受低於期望值的確定收入。",
    "understand": "先算機率加權平均，再詢問當事人願用多少固定收入交換這筆收入。",
    "formula": "個人風險溢酬＝期望金額－確定等值",
    "example": "各半機率拿 0 或 1,000，平均 500。若拿 420 就無差異，消除風險值 80。",
    "pitfall": "相同獎金分布，財務狀況不同的人可能給出不同等值。"
  },
  {
    "id": "adverse",
    "chapter": "econ-info",
    "source": "X",
    "title": "逆選擇與道德風險",
    "en": "Adverse Selection and Moral Hazard",
    "related": [
      "w-insurance-base",
      "auction"
    ],
    "def": "逆選擇源自簽約前一方較清楚自身風險。道德風險源自簽約後行為難以觀察。",
    "understand": "統一保費可能讓低風險者先退出；投保後自負額太低又可能削弱防範損失的動機。",
    "formula": "平均理賠成本＝各風險群占比 × 該群預期理賠後加總",
    "example": "高低風險者各半，預期理賠 900、100，平均 500。高風險占比提高到 75% 時，平均變成 700。",
    "pitfall": "先檢查是投保者組成改變，還是同一人的行為改變。"
  },
  {
    "id": "auction",
    "chapter": "econ-info",
    "source": "X",
    "title": "第二價格拍賣與贏家詛咒",
    "en": "Second-Price Auction",
    "related": [
      "adverse",
      "discount"
    ],
    "def": "密封第二價格拍賣由出價最高者得標，按次高價付款。",
    "understand": "在私人價值、無串通且無額外限制的模型中，照自身價值出價是弱優勢策略。高報可能買貴，低報可能錯失划算交易。",
    "formula": "得標淨利益＝自身價值－次高出價",
    "example": "三人出 95、83、60。第一人價值 95，支付 83，淨得 12。",
    "pitfall": "共同價值標的的最高估價可能過於樂觀，得標本身提供了要下修估值的訊息。"
  },
  {
    "id": "social",
    "chapter": "econ-info",
    "source": "X",
    "title": "公平偏好與最後通牒賽局",
    "en": "Ultimatum Game",
    "related": [
      "nash",
      "discount"
    ],
    "def": "提議者分配一筆錢，接受者可接受或拒絕。拒絕時雙方都拿不到。",
    "understand": "若接受者在乎公平，提議者就得權衡保留更多金額與被拒絕的風險。",
    "formula": "提議者期望所得＝（總額－分給對方）× 接受機率",
    "example": "分 100 元，給 10 的接受率 50%，期望得 45；給 30 的接受率 90%，期望得 63。",
    "pitfall": "實驗中的拒絕行為可能受文化、規範與金額影響，不能直接套用固定比例。"
  },
  {
    "id": "valueadded",
    "chapter": "econ-growth",
    "source": "X",
    "title": "附加價值與國內生產",
    "en": "Value Added",
    "related": [
      "macro-gdp",
      "productivity"
    ],
    "def": "附加價值衡量每一生產環節在購入的中間投入之外創造的產值。",
    "understand": "按生產、支出或所得衡量同一經濟活動，必須避免把已含在成品價格的中間財再算一次。",
    "formula": "附加價值＝產出價值－中間消耗",
    "example": "農場無中間投入，賣豆子 40；烘豆商賣 75；咖啡店賣 120。三段新增 40、35、45，合計 120。",
    "pitfall": "受僱者工資是新增價值的分配，別當中間消耗再扣。"
  },
  {
    "id": "productivity",
    "chapter": "econ-growth",
    "source": "X",
    "title": "人均產出與勞動生產力",
    "en": "Labor Productivity",
    "related": [
      "valueadded",
      "institutions"
    ],
    "def": "人均產出可拆為每工時產出與平均每人投入工時，後者也受就業比例影響。",
    "understand": "同樣工時下，設備、人力資本或流程改善都可能增加產出。",
    "formula": "實質產出÷人口＝（實質產出÷總工時）×（總工時÷人口）",
    "example": "總產出 600 萬，工作 2 萬小時，人口 100。每小時產值 300，每人平均投入 200 小時，人均 6 萬。",
    "pitfall": "每人工作更久可提高人均產出，未必提升每小時效率。"
  },
  {
    "id": "capital",
    "chapter": "econ-growth",
    "source": "X",
    "title": "資本累積與遞減報酬",
    "en": "Capital Accumulation",
    "related": [
      "fin-capex",
      "institutions"
    ],
    "def": "新增投資要先彌補折舊，剩餘部分才增加資本存量。",
    "understand": "工人數與技術固定時，再添第一台機器通常比第五台增加更多產出。長期人均成長還要看技術進步。",
    "formula": "期末資本＝期初資本 ×（1－折舊率）＋毛投資",
    "example": "設備存量 500，折舊率 8%，毛投資 60。折耗 40，淨增 20，期末 520。",
    "pitfall": "人口成長會稀釋人均資本，總存量增加仍可能趕不上。"
  },
  {
    "id": "institutions",
    "chapter": "econ-growth",
    "source": "X",
    "title": "制度、產權與投資誘因",
    "en": "Institutions and Development",
    "related": [
      "experiment",
      "flows"
    ],
    "def": "契約能否執行、產權能否受到保障，會影響投資人預期能保留多少收益。",
    "understand": "若收益可能被侵占，即使技術相同，原本有利的長期計畫也可能不被採用。",
    "formula": "簡化期望淨收益＝能保留收益的機率 × 成功保留時的收入－前期成本",
    "example": "成本 80、回收 100，若只有七成機會保留全部、其餘為零，期望虧 10；機率提高至九成則期望賺 10。",
    "pitfall": "跨國相關也受教育、地理與反向因果影響，不能靠一張散點圖確立因果。"
  },
  {
    "id": "flows",
    "chapter": "econ-growth",
    "source": "X",
    "title": "失業流量與穩態失業率",
    "en": "Labor Market Flows",
    "related": [
      "macro-unemp",
      "bank"
    ],
    "def": "失業人數是存量，每月離職進入失業與失業者找到工作是流量。",
    "understand": "固定勞動力且只有就業和失業兩種狀態時，流入等於流出便達穩態，市場仍持續有人轉職。",
    "formula": "穩態失業率＝離職轉失業率 s ÷（s＋求職成功率 f）",
    "example": "每月 s＝2%、f＝18%，穩態 10%。千人中 900 人就業，每月 18 人失業，100 名失業者也有 18 人就業。",
    "pitfall": "若大量人口離開勞動市場，兩狀態模型會漏掉重要變動。"
  },
  {
    "id": "bank",
    "chapter": "econ-growth",
    "source": "X",
    "title": "銀行槓桿、流動性與清償能力",
    "en": "Bank Solvency",
    "related": [
      "fin-bs-eq",
      "money"
    ],
    "def": "資產價值能否覆蓋負債決定清償能力，能否及時支付提款取決於流動性。",
    "understand": "銀行以可隨時提領的存款支應長期貸款，即便借款人日後會還錢，也可能暫時缺現金。",
    "formula": "資產槓桿＝資產÷權益；負債不變時，資產損失由權益吸收",
    "example": "資產 1,000，負債 950，權益 50，槓桿 20 倍。貸款損失 30 使權益減少 60%。",
    "pitfall": "用借款取得現金能紓解支付壓力，無法直接補回負權益。"
  },
  {
    "id": "money",
    "chapter": "econ-growth",
    "source": "X",
    "title": "貨幣流通速度與數量恆等式",
    "en": "Velocity of Money",
    "related": [
      "macro-m2",
      "gap"
    ],
    "def": "流通速度衡量一定期間的名目產出相對於平均貨幣存量有多大。",
    "understand": "相同一筆貨幣可以反覆支應交易。持有現金意願提高，速度可能下降，抵銷貨幣增加。",
    "formula": "M × V＝P × Y；V＝名目 GDP ÷ 平均貨幣存量",
    "example": "名目 GDP 900、貨幣 300，V＝3。貨幣變 360、速度降到 2.5，名目 GDP 仍為 900。",
    "pitfall": "恆等式本身不能保證速度固定或實質產出不變。"
  },
  {
    "id": "gap",
    "chapter": "econ-growth",
    "source": "X",
    "title": "產出缺口與供需衝擊",
    "en": "Output Gap",
    "related": [
      "macro-stagflation",
      "stabilizer"
    ],
    "def": "產出缺口把實際實質產出和可持續的潛在產出做比較。",
    "understand": "需求萎縮常使產出與通膨壓力一起走低。能源供給中斷則可能使產出跌、價格漲，政策取捨較困難。",
    "formula": "缺口率＝（實際產出－潛在產出）÷ 潛在產出",
    "example": "潛在產出 2,000，實際 1,920。短少 80，相當於負 4%。",
    "pitfall": "潛在產出靠估計且會修訂。成長率轉正時缺口仍可能為負。"
  },
  {
    "id": "stabilizer",
    "chapter": "econ-growth",
    "source": "X",
    "title": "自動穩定機制與財政時滯",
    "en": "Automatic Stabilizers",
    "related": [
      "macro-fiscal",
      "savings"
    ],
    "def": "既有稅制與移轉制度可在景氣轉弱時自動減輕可支配所得的跌幅。",
    "understand": "工時縮短後所得稅減少，符合資格者還可領給付，無須等到新預算通過。",
    "formula": "可支配所得變動＝市場所得變動－稅額變動＋移轉變動",
    "example": "薪資少 10,000，稅少 1,500，給付多 2,000。家庭實際可用所得少 6,500。",
    "pitfall": "衰退時赤字擴大可能只是既有制度運作，不能全部歸為新刺激措施。"
  },
  {
    "id": "savings",
    "chapter": "econ-growth",
    "source": "X",
    "title": "國民儲蓄、投資與經常帳",
    "en": "Saving–Investment Identity",
    "related": [
      "macro-ca",
      "realfx"
    ],
    "def": "以國民可支配所得扣掉民間與政府消費得到國民儲蓄。儲蓄超過國內投資時，經常帳為順差。",
    "understand": "把家庭、企業、政府一起看，某一部門多存的錢可能被另一部門的赤字抵銷。",
    "formula": "經常帳餘額＝國民毛儲蓄－國內毛投資",
    "example": "民間儲蓄 300、政府儲蓄負 80、國內投資 250，經常帳為 220－250＝負 30。",
    "pitfall": "經常帳還含初次與二次所得，不能直接等同商品貿易餘額。"
  },
  {
    "id": "realfx",
    "chapter": "econ-growth",
    "source": "X",
    "title": "實質匯率與相對購買力",
    "en": "Real Exchange Rate",
    "related": [
      "macro-fx",
      "valueadded"
    ],
    "def": "把兩地相同消費籃子換成同幣後相比，才能看出相對價格如何變動。",
    "understand": "此處匯率採一單位外幣換多少本幣，指標上升表示外國籃子相對變貴、本幣實質貶值。",
    "formula": "實質匯率＝名目匯率 × 外國籃子價格 ÷ 本國籃子價格",
    "example": "匯率 32 元兌 1 美元，美國籃子 100 美元、台灣 2,500 元。比值 3,200÷2,500＝1.28。",
    "pitfall": "有些資料庫方向相反。運費和非貿易財也會讓比值長期偏離 1。"
  },
  {
    "id": "links",
    "chapter": "acct-cycle-lab",
    "source": "A1",
    "title": "四表勾稽與保留盈餘",
    "en": "Statement Articulation",
    "related": [
      "fin-re",
      "posting"
    ],
    "def": "淨利從損益表進入權益變動表，期末權益帶到資產負債表；現金流量表的期末現金也要能調節至帳列餘額。",
    "understand": "先分清一段期間的流量與期末餘額，再從兩個日期間的變化追查交易。",
    "formula": "無其他調整時，期末保留盈餘＝期初餘額＋淨利－宣告的現金股利",
    "example": "期初 80，賺 30，宣告股利 12。期末 98。若尚未付款，另列應付股利 12，現金未減。",
    "pitfall": "股利是分配給股東的權益，不列營業費用。"
  },
  {
    "id": "posting",
    "chapter": "acct-cycle-lab",
    "source": "A2",
    "title": "日記簿、過帳與分類帳",
    "en": "Posting to the Ledger",
    "related": [
      "acct-debitcredit",
      "defer"
    ],
    "def": "日記簿按日期記下整筆交易。過帳則把借貸金額分別移到各科目，才能查每個科目的累計餘額。",
    "understand": "收到借款時借記現金、貸記借款。再付現購入設備，借記設備、貸記現金，兩筆都不直接產生收入。",
    "formula": "資產借餘＝期初借餘＋本期借方－本期貸方",
    "example": "現金期初 30，借入 100，付 75 買設備，現金借餘 55，設備增 75、負債增 100。",
    "pitfall": "借貸平衡查不出整筆漏記、重複入帳或借錯資產科目。"
  },
  {
    "id": "defer",
    "chapter": "acct-cycle-lab",
    "source": "A3",
    "title": "預收收入與履約進度",
    "en": "Deferred Revenue",
    "related": [
      "fin-unearned",
      "prepaid"
    ],
    "def": "先收款而尚未提供服務時仍欠客戶履約義務。服務隨時間均勻移轉時才按期間認列收入。",
    "understand": "收款日借現金、貸合約負債。每完成一段服務，借合約負債、貸服務收入。",
    "formula": "均勻履約的累計收入＝交易價款 × 已服務月數 ÷ 總月數",
    "example": "10 月初收一年服務費 24,000。年底已履約三個月，認列 6,000，負債剩 18,000。",
    "pitfall": "含設備、維修等多項承諾的合約須先辨認並分攤履約義務。"
  },
  {
    "id": "prepaid",
    "chapter": "acct-cycle-lab",
    "source": "A4",
    "title": "預付費用的期末調整",
    "en": "Prepaid Expenses",
    "related": [
      "acct-adjust",
      "accrued"
    ],
    "def": "先付款取得未來服務的權利，未耗用部分列資產，已耗用部分轉為本期費用。",
    "understand": "原先全記預付保險費時，期末借保險費、貸預付保險費，無須再動現金。",
    "formula": "本期耗用＝期初預付＋本期新增預付－期末未耗用",
    "example": "預付期初 2,000，年內再付 12,000，期末未到期 5,000。保險費為 9,000。",
    "pitfall": "漏做調整使資產與淨利同時高估。"
  },
  {
    "id": "accrued",
    "chapter": "acct-cycle-lab",
    "source": "A4",
    "title": "應計薪資與跨期付款",
    "en": "Accrued Wages",
    "related": [
      "acct-accrual",
      "close"
    ],
    "def": "員工已提供勞務但尚未領薪，企業在期末要認列費用和應付薪資。",
    "understand": "月底借薪資費用、貸應付薪資。若未做回轉分錄，下月發薪先沖應付，再認當月費用。",
    "formula": "尚欠薪資＝已工作未付天數 × 每日薪資總額",
    "example": "12 月欠 3 天，每天 4,000，應付 12,000。1 月支付兩週共 40,000，其中 28,000 是 1 月費用。",
    "pitfall": "付款時再把全額列費用，會重複認列上期部分。"
  },
  {
    "id": "close",
    "chapter": "acct-cycle-lab",
    "source": "A4",
    "title": "結帳分錄與結帳後試算表",
    "en": "Closing Entries",
    "related": [
      "acct-cycle",
      "links"
    ],
    "def": "收入、費用和股利等暫時科目於結帳歸零，資產、負債及永久權益科目延續到下一期。",
    "understand": "可先把收入與費用轉進損益彙總，再把淨額轉入保留盈餘，股利另結轉。",
    "formula": "結轉入保留盈餘的損益＝收入貸餘－費用借餘",
    "example": "收入 90，費用 72，損益彙總貸餘 18。借損益彙總 18、貸保留盈餘 18，完成損益結轉。",
    "pitfall": "累計折舊是資產抵減科目，折舊費用才要歸零。"
  },
  {
    "id": "control",
    "chapter": "acct-working",
    "source": "A5",
    "title": "公司治理、職務分離與資訊揭露",
    "en": "Segregation of Duties",
    "related": [
      "acct-audit",
      "recon"
    ],
    "def": "管理階層負責編製報表與建立內控，董事會及審計委員會監督，外部查核則對報表提供合理確信。",
    "understand": "把核准、保管、記帳與核對交給不同人，減少同一人能挪用資金又掩蓋紀錄的機會。小型企業可由負責人獨立查閱銀行資料補強。",
    "formula": "抽查偏差率＝控制程序未按規定執行的筆數÷抽查筆數",
    "example": "隨機抽查 80 筆付款，發現 4 筆缺少第二人核准，樣本偏差率 5%。下一步查驗憑證、授權紀錄與異常原因。",
    "pitfall": "偏差率不等於舞弊金額比例。即使查核意見無保留，仍要讀附註並追蹤重大估計。"
  },
  {
    "id": "recon",
    "chapter": "acct-working",
    "source": "A6",
    "title": "銀行調節表與未達帳項",
    "en": "Bank Reconciliation",
    "related": [
      "fin-cash",
      "discounts"
    ],
    "def": "把銀行對帳單與公司現金帳各自調整至同一正確餘額，區分時間差、未入帳交易和錯誤。",
    "understand": "在途存款加到銀行端，未兌現支票從銀行端扣。公司端補登銀行代收、手續費或退票，錯誤由出錯方更正。",
    "formula": "調整後銀行餘額＝對帳單＋在途存款－未兌現支票±銀行錯誤更正",
    "example": "銀行 50,000＋在途 8,000－支票 3,000＝55,000。帳上 54,100＋代收 1,000－費用 100＝55,000。",
    "pitfall": "已開出並入帳的支票切勿重複扣公司現金。調節工作宜由收付款以外的人負責。"
  },
  {
    "id": "discounts",
    "chapter": "acct-working",
    "source": "A6",
    "title": "銷貨折扣與信用條件",
    "en": "Cash Discounts",
    "related": [
      "fin-ar",
      "writeoff"
    ],
    "def": "條款 2/10，n/30 代表十天內付款折 2%，否則第三十天付全額。",
    "understand": "買方放棄折扣相當於多用二十天的錢，利息成本應除以原本能提早付清的折後款。",
    "formula": "放棄折扣的期間成本＝折扣率 ÷（1－折扣率）",
    "example": "貨款 10,000，第十天付 9,800 或第三十天付 10,000。多用 9,800 二十天，代價 200÷9,800≈2.04%。",
    "pitfall": "期間利率不可直接當年利率。退貨後也要重算可折扣基礎。"
  },
  {
    "id": "writeoff",
    "chapter": "acct-working",
    "source": "A6",
    "title": "備抵法沖銷與收回",
    "en": "Allowance Write-off",
    "related": [
      "acct-allowance",
      "cutoff"
    ],
    "def": "已估列信用損失後，確定收不回時，同時減少應收帳款和備抵。",
    "understand": "沖銷時借備抵、貸應收。教學上的兩步收回法先反轉沖銷，再借現金、貸應收。",
    "formula": "應收淨額＝應收總額－備抵貸餘",
    "example": "總額 100、備抵 8，淨額 92。沖銷 3 後成為 97－5＝92，本次不另認呆帳費用。",
    "pitfall": "期末重估剩餘信用風險是另一筆調整，可能影響當期損益。"
  },
  {
    "id": "cutoff",
    "chapter": "acct-working",
    "source": "A7",
    "title": "在途存貨與截止測試",
    "en": "Inventory Cutoff",
    "related": [
      "acct-fifo",
      "periodic"
    ],
    "def": "年底盤點須依控制權是否已移轉，調整不在倉庫的自有存貨及代他人保管的貨物。",
    "understand": "教學例中若約定起運點移轉，交運後由買方列帳；目的地移轉則送達前仍由賣方列帳。",
    "formula": "期末存貨＝實盤自有商品＋已取得控制的在途與寄外商品",
    "example": "倉內 90 萬含代銷 10 萬，另有已取得控制的在途貨 15 萬。應列 90－10＋15＝95 萬。",
    "pitfall": "實務要核對合約與驗收條件，不能只憑發票日或運費支付人。"
  },
  {
    "id": "periodic",
    "chapter": "acct-working",
    "source": "A7",
    "title": "定期盤存與永續盤存",
    "en": "Periodic vs Perpetual Inventory",
    "related": [
      "fin-inv",
      "moving"
    ],
    "def": "定期盤存期末靠實盤倒推成本，永續盤存每次銷貨即同步結轉成本，期末仍要盤點。",
    "understand": "永續制能把帳上應有量與實際量比較，找出耗損。定期制倒推的銷貨成本可能已含失竊。",
    "formula": "可供銷售成本＝期初存貨＋淨進貨；定期制銷貨成本＝可供銷售成本－期末存貨",
    "example": "期初 40、淨進貨 160、期末 55，成本 145。若期末誤列 65，成本少 10，毛利多 10。",
    "pitfall": "本期期末錯誤會帶入下期期初。下期期末正確時，兩期利潤誤差方向相反。"
  },
  {
    "id": "moving",
    "chapter": "acct-working",
    "source": "A7",
    "title": "永續制移動平均成本",
    "en": "Moving Average Cost",
    "related": [
      "acct-fifo",
      "control"
    ],
    "def": "每次購入後重新計算庫存單位成本，之後銷貨依當時的平均成本出帳。",
    "understand": "銷貨只減少數量和成本總額。新到貨時，前面已售出的商品不參與重新平均。",
    "formula": "新均價＝（現存成本＋新進成本）÷（現存量＋進貨量）",
    "example": "10 件各 20，售出 6 件後餘 80。再進 6 件各 30，新均價為 (80＋180)÷10＝26。",
    "pitfall": "定期加權平均把整期進貨一起計算，結果可能不同。"
  },
  {
    "id": "basket",
    "chapter": "acct-capital",
    "source": "A8",
    "title": "整批購入資產的成本分攤",
    "en": "Basket Purchase",
    "related": [
      "acct-ppe",
      "dispose"
    ],
    "def": "一筆價款購入多項獨立資產時，通常按相對公允價值分攤共同取得成本。",
    "understand": "土地與建物即使一起買，也要各自入帳，因為一般土地沒有確定使用年限，建物卻要折舊。",
    "formula": "分攤成本＝總價 × 個別公允價值 ÷ 公允價值合計",
    "example": "估價土地 600、建物 400，合購價 900。土地分 540，建物分 360，兩者加總仍為 900。",
    "pitfall": "分攤用的估價不是要直接記入帳上的金額。"
  },
  {
    "id": "dispose",
    "chapter": "acct-capital",
    "source": "A8",
    "title": "設備處分與帳面損益",
    "en": "Asset Disposal",
    "related": [
      "acct-ppe",
      "deplete"
    ],
    "def": "賣掉設備前先補提到處分日的折舊，再除列原始成本與累計折舊。",
    "understand": "收到的整筆款項是現金流入，但只有超過帳面金額的部分才是處分利益。",
    "formula": "處分損益＝出售淨額－（成本－累計折舊－累計減損）",
    "example": "設備原價 120，年初累折 70，本期補提 10，未減損。賣 45，帳面 40，利益 5。",
    "pitfall": "間接法從淨利出發時要扣除處分利益，售款另列投資流入。"
  },
  {
    "id": "deplete",
    "chapter": "acct-capital",
    "source": "A8",
    "title": "天然資源折耗與存貨",
    "en": "Depletion",
    "related": [
      "periodic",
      "warranty"
    ],
    "def": "按實際開採量把資源成本分配到產出，採出未售的部分先留在存貨中。",
    "understand": "礦藏的耗用取決於挖了多少，當期銷貨成本則看賣掉多少。",
    "formula": "單位折耗＝（可分攤成本－殘值）÷ 估計可採量",
    "example": "淨成本 900 萬，可採 30 萬噸，每噸 30。採 2 萬噸耗 60 萬；無期初存貨且售 1.5 萬噸，45 萬進銷貨成本。",
    "pitfall": "產量和銷量不相等時，當期折耗未必全部進入當期損益。"
  },
  {
    "id": "warranty",
    "chapter": "acct-capital",
    "source": "A9",
    "title": "保固負債的估計與動用",
    "en": "Warranty Liability",
    "related": [
      "acct-provisions",
      "note"
    ],
    "def": "品質保證型保固符合負債認列條件時，在銷售期間估列預期維修成本。",
    "understand": "初估借保固費用、貸負債準備；實際維修時借負債準備、貸零件存貨或現金。",
    "formula": "期末準備＝期初＋新增估列－實際動用±估計修正",
    "example": "期初 20，售 1,000 件，預計 3% 各修 2，新增 60，本期已修 45。期末 35。",
    "pitfall": "另售的延長服務可能是獨立履約義務，不能全部套用本例。"
  },
  {
    "id": "note",
    "chapter": "acct-capital",
    "source": "A9",
    "title": "短期應付票據與應計利息",
    "en": "Notes Payable",
    "related": [
      "accrued",
      "bondpv"
    ],
    "def": "票據承諾在到期日償還本金及約定利息，跨年度時按已經過的期間分攤利息。",
    "understand": "即使到期才付錢，資金已使用的時間仍會產生當期費用。",
    "formula": "單利＝本金 × 年利率 × 年數",
    "example": "11 月初借 120,000，年利 6%，半年到期。年底先認 120,000×6%×2÷12＝1,200，次年再認 2,400。",
    "pitfall": "按日計息要確認合約採 360、365 或其他天數基礎。"
  },
  {
    "id": "bondpv",
    "chapter": "acct-capital",
    "source": "A10",
    "title": "公司債發行價格與現值",
    "en": "Bond Issue Price",
    "related": [
      "acct-bonds",
      "retirebond"
    ],
    "def": "發行價格是未來票息和到期本金按市場要求報酬率折現後的總和。",
    "understand": "票面利率決定每次實付金額，市場利率決定每筆款項今天值多少。",
    "formula": "價格＝各期票息現值合計＋面額折現值",
    "example": "面額 1,000，每年付 50，兩年到期，市場年利率 10%。50÷1.1＋1,050÷1.1²≈913.22，折價發行。",
    "pitfall": "半年付息時要配對半年期利率與半年期數。"
  },
  {
    "id": "retirebond",
    "chapter": "acct-capital",
    "source": "A10",
    "title": "債券提前清償損益",
    "en": "Early Extinguishment",
    "related": [
      "bondpv",
      "preferred"
    ],
    "def": "發行人提前買回並消滅債務時，比較清償對價與清償日的負債帳面金額。",
    "understand": "先計入當期折溢價攤銷。付得比負債帳面額少，發行人就有清償利益。",
    "formula": "發行人清償損益＝負債帳面額－清償對價，另計應計息",
    "example": "面額 1,000，尚有折價 30，帳面 970。付息日以 990 買回，產生 20 損失。",
    "pitfall": "債權人與發行人觀點相反，並且雙方帳面基礎可能不同。"
  },
  {
    "id": "treasury",
    "chapter": "acct-capital",
    "source": "A11",
    "title": "庫藏股再發行與成本法",
    "en": "Treasury Stock",
    "related": [
      "fin-buyback",
      "preferred"
    ],
    "def": "買回自家股票會減少在外股數與權益。成本法下庫藏股是權益的減項。",
    "understand": "高於買回成本再發行，差額記入相關權益科目，不能當作賣股票的營業外獲利。",
    "formula": "在外股數＝已發行股數－庫藏股數",
    "example": "以 30 買回 100 股，權益減 3,000。再以 35 售 40 股，現金增 1,400，沖庫藏股 1,200，權益差額 200。",
    "pitfall": "庫藏股通常不參與現金股利分配，也不列金融資產。"
  },
  {
    "id": "preferred",
    "chapter": "acct-capital",
    "source": "A11",
    "title": "累積特別股與積欠股利",
    "en": "Cumulative Preferred Stock",
    "related": [
      "acct-equity",
      "basket"
    ],
    "def": "權益分類的累積特別股未分足約定股利時，往後要先補足積欠與本期優先額，才輪到普通股。",
    "understand": "先看是否累積及參加分配，再看董事會宣告總額足不足以滿足優先權。",
    "formula": "特別股為非參加型時，普通股可分額＝宣告總額減歷年欠額與本期優先額，最低為零",
    "example": "特別股每年應分 20，積欠一年，今年共宣告 75。優先分 40，普通股分 35。",
    "pitfall": "可由公司自行決定是否發放者，未宣告的累積欠額通常先揭露，尚非應付股利。"
  },
  {
    "id": "collections",
    "chapter": "fin-bridge",
    "source": "A12",
    "title": "銷貨收入還原收現數",
    "en": "Cash Collections",
    "related": [
      "fin-ocf",
      "suppliers"
    ],
    "def": "本期收現包含上期賒銷的收款，也排除本期尚未收回的銷售。",
    "understand": "從應收帳款期初餘額出發，加上賒銷，扣掉收款就能對回期末。",
    "formula": "無沖銷、預收或其他調整時，客戶收現＝營收＋期初應收－期末應收",
    "example": "營收 600，應收由 80 增至 125，表示多了 45 未收，實收 555。",
    "pitfall": "若有呆帳沖銷，應收下降也可能沒有收錢。"
  },
  {
    "id": "suppliers",
    "chapter": "fin-bridge",
    "source": "A12",
    "title": "從銷貨成本推算付現進貨",
    "en": "Cash Paid to Suppliers",
    "related": [
      "fin-ccc",
      "commonsize"
    ],
    "def": "銷貨成本、進貨與付給供應商的現金分別對應售出、取得與付款三個時點。",
    "understand": "先調整存貨找出進貨，再調整應付帳款，排除還沒付掉的部分。",
    "formula": "單純買賣業付現＝銷貨成本＋存貨增加額－應付貨款增加額",
    "example": "成本 400，存貨增 50，應付增 30。進貨 450，其中新增欠款 30，實付 420。",
    "pitfall": "本式排除非現金取得、跌價與匯率變動，應付款限於進貨相關。"
  },
  {
    "id": "commonsize",
    "chapter": "fin-bridge",
    "source": "A13",
    "title": "共同比報表與水平分析",
    "en": "Common-Size Analysis",
    "related": [
      "fin-gp",
      "turnover"
    ],
    "def": "垂直分析把同一期各項目換成基準數的比例，水平分析則追蹤同一項目跨期變動。",
    "understand": "把費用除以營收比較不同規模企業，再對照成長率，辨認費用是否跑得比業務快。",
    "formula": "費用率＝費用÷營收；正基期成長率＝增減額÷基期金額",
    "example": "營收 500 變 600，費用 50 變 72。營收增 20%，費用增 44%，費用率由 10% 升到 12%。",
    "pitfall": "增加兩個百分點與增加 2% 意義不同。基期為零時成長率無法定義。"
  },
  {
    "id": "turnover",
    "chapter": "fin-bridge",
    "source": "A13",
    "title": "總資產週轉率與擴產時差",
    "en": "Asset Turnover",
    "related": [
      "fin-dupont",
      "fin-ocf"
    ],
    "def": "總資產週轉率看平均每元資產帶來多少營收，反映營運資源使用效率。",
    "understand": "新廠先進資產負債表，量產後才貢獻營收。週轉率短期下降，還要查開工進度和產能利用率。",
    "formula": "總資產週轉率＝期間營收÷平均總資產",
    "example": "年初資產 400、年底 600，簡單平均 500。全年營收 750，週轉率 1.5 次。",
    "pitfall": "大額併購若集中年底，宜採月平均。比較時也要控制產業資本密集度。"
  },
  {
    "id": "sequence",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "報酬順序風險",
    "en": "Sequence of Returns Risk",
    "related": [
      "w-fire4",
      "currentwr"
    ],
    "def": "持續定額提款時，同一組年度報酬只改變先後順序，就可能改變期末餘額。",
    "understand": "前期下跌時賣出較多單位支應生活，後來反彈能參與的本金就較少。比較規則時要固定提款日期。",
    "formula": "年初提領時，年底餘額＝（年初餘額－當年提款）×（1＋年報酬率）",
    "example": "本金 100，每年初領 10。先跌 20% 再漲 25%，餘 72 再變 77.5；反過來先漲後跌，餘 112.5 再變 82。",
    "pitfall": "沒有外部現金流時，兩條路都回到 100。只看年化報酬會漏掉這個差別。"
  },
  {
    "id": "currentwr",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "初始提領率與當期提領率",
    "en": "Current Withdrawal Rate",
    "related": [
      "sequence",
      "guardcut"
    ],
    "def": "初始提領率是設定護欄的固定基準；當期提領率用本年預計提款與提款前可投資餘額計算。",
    "understand": "先把退休生活支出扣除可靠年金等收入，只有需要組合支應的部分進入分子。",
    "formula": "初始率＝首年提款÷退休起始資產；當期率＝本年擬提款÷本年提款前資產",
    "example": "起始 1,500 萬、首年領 60 萬，初始率 4%。今年擬領 63 萬，資產剩 1,260 萬，當期率為 5%。",
    "pitfall": "拿今年餘額乘初始率作為固定提款規則，支出會隨市場浮動，無法用來檢驗原先的護欄。"
  },
  {
    "id": "freeze",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "負報酬後何時暫停通膨調整",
    "en": "Modified Withdrawal Rule",
    "related": [
      "currentwr",
      "guardraise"
    ],
    "def": "研究修正版規則要求前一年組合總報酬為負，且原擬當期提領率高於初始率，才暫停當年通膨加額。",
    "understand": "先算按物價調高後要領多少，再檢查兩個條件。單純凍結時沿用去年名目金額，日後不補回錯過的漲幅。",
    "formula": "原擬提款＝上年實領 ×（1＋通膨率）；凍結時先沿用上年實領",
    "example": "初始率 4%，去年領 40 萬，報酬負 8%，通膨 3%，今年餘 900 萬。41.2÷900≈4.58%，故本步維持 40 萬。",
    "pitfall": "另有減支護欄要檢查。2006 論文最後組合也移除了原先 6% 的通膨調幅上限。"
  },
  {
    "id": "guardcut",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "資本保全護欄與最後十五年",
    "en": "Capital Preservation Rule",
    "related": [
      "freeze",
      "pmr"
    ],
    "def": "當期提領率超過初始率的 120%，且距規劃終點還有超過 15 年時，資本保全規則將本年提領金額削減 10%。",
    "understand": "要先比較比率，再調整金額。減支後的金額成為下年度調整基礎。規劃到 95 歲時，這道護欄在 80 歲起停用。",
    "formula": "上界＝初始率 × 1.2；觸發後提款＝調整前金額 × 0.9",
    "example": "初始 4%，上界 4.8%。還有 22 年，預計從 1,000 萬提 50 萬，5% 超過上界，改提 45 萬。",
    "pitfall": "剛好等於上界不觸發。剩餘年限與初始率都會改變答案，家庭也要先檢查必要支出能否縮減。"
  },
  {
    "id": "guardraise",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "繁榮護欄與上調基準",
    "en": "Prosperity Rule",
    "related": [
      "guardcut",
      "purchase"
    ],
    "def": "當期率低於初始率的 80% 時，繁榮規則允許當年提款額增加 10%，分享資產成長。",
    "understand": "資產增加得比支出快時，分母變大、提領率會下降。增加後的金額是下一年調整基礎。",
    "formula": "下界＝初始率 × 0.8；觸發後提款＝原擬提款 × 1.1",
    "example": "初始率 5%，下界 4%。原擬 48 萬，資產 1,300 萬，當期約 3.69%，可增至 52.8 萬。",
    "pitfall": "增加的是支出金額，並非把提領率加十個百分點。剛好等於下界也不觸發。"
  },
  {
    "id": "pmr",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "提領來源與再平衡順序",
    "en": "Portfolio Management Rule",
    "related": [
      "port-rebalance",
      "purchase"
    ],
    "def": "投資組合管理規則決定從哪裡取錢。研究在正報酬使資產超過目標權重時，將超額轉為現金備用。",
    "understand": "先看上年底超配股票，再看超配固定收益、現金、其餘固定收益，最後才動其他股票。若現金與固定收益足夠，避免賣出上年下跌的股票。",
    "formula": "超配金額＝該資產市值－組合總值 × 目標權重，負值按零計",
    "example": "組合 1,000 萬，股票正報酬後達 640 萬，目標 60%。超配 40 萬，可先支應 50 萬預算中的 40 萬。",
    "pitfall": "已轉現金的超額不能再次列為可賣股票。交易費與稅會降低可用額。"
  },
  {
    "id": "purchase",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "模擬成功率與購買力維持率",
    "en": "Purchasing Power Maintained",
    "related": [
      "w-real-return",
      "sequence"
    ],
    "def": "資產能撐到期末與生活水準能否維持是兩個問題。Guyton 與 Klinger 用 40 年模擬，另比較成功路徑的實質提款。",
    "understand": "研究比較股票占 50%、65%、80% 等情境，觀察整段提款與最後一年提款的購買力。高成功率也可能來自多次被迫減支。",
    "formula": "成功率＝成功路徑數÷總路徑數；購買力維持率＝實質提款合計÷完整抗通膨的基準合計",
    "example": "1,000 條路徑有 970 條撐完，成功率 97%。若成功路徑的實質提款合計中位數 1,600 萬，基準 2,000 萬，維持率為 80%。",
    "pitfall": "成功路徑的中位數不描述失敗家庭的損失，還要檢查最差年份能否支付房租與醫療。"
  },
  {
    "id": "bootstrap",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "區塊重抽樣與跨市場依存",
    "en": "Block Bootstrap",
    "related": [
      "ev-oos",
      "glide"
    ],
    "def": "區塊重抽樣把連續多期報酬當成一段抽取，保留區段內漲跌群聚與跨資產的同期共變動。",
    "understand": "2025 年研究取 39 個已開發國家資料，整體涵蓋 1890 至 2023 年，各國期間不同。以隨機長度區段串接共同的股、債、短票與通膨情境。",
    "formula": "平均區段年數＝平均月數÷12；參考區段數約為模擬月數÷平均區段月數",
    "example": "區段長度取幾何分布，平均 120 個月即 10 年。60 年約六段的長度，實際抽到的段數會變動。",
    "pitfall": "區段交界仍會切斷關聯，歷史樣本也不包含所有可能的未來制度與危機。"
  },
  {
    "id": "glide",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "目標日期基金與年齡配置路徑",
    "en": "Target-Date Fund Glide Path",
    "related": [
      "port-classic-models",
      "world"
    ],
    "def": "目標日期基金依距退休的時間調整資產比重。不同基金即使標同一年份，退休時與退休後的股債比也可不同。",
    "understand": "論文把代表性目標日期基金、國內股六成債四成和依年齡最佳化的策略放入相同家庭模型比較。先弄清比較基準和支出假設。",
    "formula": "股票金額＝組合市值 × 該年股票權重",
    "example": "基金從 80% 股降到 60% 股，若資產固定 500 萬，股票目標自 400 萬變 300 萬，少 100 萬。",
    "pitfall": "基金標示的年份不代表保本到期。還要核對退休後是否持續降股、費用及匯率曝險。"
  },
  {
    "id": "world",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "國內外股票分散與固定權重",
    "en": "International Diversification",
    "related": [
      "glide",
      "equiv"
    ],
    "def": "論文在固定終身權重的模型中得到本國股票 33%、國際股票 67%，長債與短票權重皆為零。這是特定效用和歷史分布下的估計。",
    "understand": "對照組把資金集中本國股票。跨國分散可降低單一國家長期衰退的影響，但仍承擔全球股災與匯率風險。",
    "formula": "本國實際曝險＝直接本國部位＋全球基金權重 × 其中本國比重",
    "example": "若本國基金占 30%，全球基金占 70% 且內含本國 5%，合計本國 33.5%，海外 66.5%。",
    "pitfall": "本國由家庭所處市場界定。不可直接把這個模型比例當成個人台股處方，也別把全球基金當純海外。"
  },
  {
    "id": "bills",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "退休當下的短票緩衝",
    "en": "Tactical Bills",
    "related": [
      "sequence",
      "equiv"
    ],
    "def": "當退休首年的資產會決定往後固定實質提款額時，市場在退休前後的波動特別重要。短期國庫券能暫時降低變現風險。",
    "understand": "研究依年齡最佳化時，短票在 65 歲占 27%、68 歲占 7%、70 歲歸零。換成較彈性的提領假設後，模型結果也會改變。",
    "formula": "按當時組合計，短票金額＝總額 × 該年短票權重",
    "example": "若兩時點餘額都為 1,000 萬，27% 與 7% 分別為 270 萬及 70 萬，相差 200 萬。",
    "pitfall": "短票與長期債券利率敏感度不同。示例暫定資產不變，不能據此推斷實際提款金額。"
  },
  {
    "id": "equiv",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "等效儲蓄率與退休效用",
    "en": "Equivalent Savings Rate",
    "related": [
      "w-savings-rate",
      "tail"
    ],
    "def": "等效儲蓄率回答換成另一策略後，需存多少薪資才能在模型中達到相同的退休消費與遺產期望效用。",
    "understand": "以年齡最佳化策略儲蓄 10% 為基準，代表性目標日期基金需 16.27%，國內股六成債四成需 19.44%。此比較依賴家庭收入、偏好和提領方式。",
    "formula": "相對多存比例＝替代儲蓄率÷基準儲蓄率－1",
    "example": "16.27%－10%＝6.27 個百分點；16.27÷10－1＝62.7%。若年薪 100 萬，差額 62,700 元。",
    "pitfall": "63% 是相對儲蓄差距的約數，並非每年多賺 63%，也不能保證個別家庭達標。"
  },
  {
    "id": "tail",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "實質回撤的平均與尾端風險",
    "en": "Real Drawdown Distribution",
    "related": [
      "port-mdd",
      "bootstrap"
    ],
    "def": "每條路徑先找實質資產價值從高峰到後續低點的最大跌幅，再看這批最大跌幅的分布。",
    "understand": "論文表五退休期的平均最大回撤，年齡最佳化策略為 47%、目標日期基金為 40%；第 95 百分位卻分別是 73%、89%。用不同風險尺度，排序可能相反。",
    "formula": "回撤幅度＝1－低點實質價值÷先前實質高峰",
    "example": "購買力由 1,000 萬跌至 270 萬，回撤 73%。回到原高峰需上漲 1,000÷270－1≈270%。",
    "pitfall": "第 95 百分位不是最壞情形。若途中因生活費或恐慌而賣出，模型的長期優勢也可能無法實現。"
  },
  {
    "id": "overlap",
    "chapter": "port-products",
    "source": "R22",
    "title": "穿透持股與重疊曝險",
    "en": "Look-Through Exposure",
    "related": [
      "world",
      "nav"
    ],
    "def": "穿透計算把各基金拆回底層持股，辨認同一公司、國家或產業的合計曝險。",
    "understand": "同時持有大盤與科技基金，可能把同一家公司的比重加大。先取同日期持股，再乘各基金占整體資產比重。",
    "formula": "單一公司權重＝直接持股比重＋各基金權重乘該股在基金內比重的總和",
    "example": "甲占資產 60%，內含某股 10%；乙占 40%，內含同股 25%。合計 6%＋10%＝16%。",
    "pitfall": "基金檔數多不代表分散。衍生品與放空部位要另看實際風險曝險。"
  },
  {
    "id": "nav",
    "chapter": "port-products",
    "source": "R19",
    "title": "基金單位淨值與申購單位",
    "en": "Net Asset Value",
    "related": [
      "port-mutual-fund",
      "classes"
    ],
    "def": "基金資產扣負債後除以流通單位即為每單位淨值。一般開放式基金的申贖依規定評價日計價。",
    "understand": "同筆錢在低淨值基金能買較多單位，但是否便宜要看底層資產與未來現金流。",
    "formula": "單位淨值＝淨資產÷總單位數；取得單位＝實際投入本金÷適用淨值",
    "example": "資產 1.2 億減負債 200 萬，除 1,000 萬單位得 11.8。扣費後 11,800 元買到 1,000 單位。",
    "pitfall": "截止時間和海外假日可能改變適用淨值日，送單時看到的數字未必是成交價。"
  },
  {
    "id": "classes",
    "chapter": "port-products",
    "source": "R19",
    "title": "累積級別與配息級別",
    "en": "Fund Share Classes",
    "related": [
      "nav",
      "spreadcost"
    ],
    "def": "同一投資組合可發行不同級別，分別處理現金分配、費率、計價幣別和匯率避險。",
    "understand": "累積型的收益留在基金中，配息型則把部分資產交還持有人。用含息總報酬比較才有共同基準。",
    "formula": "單次期末配息的持有期報酬＝（期末淨值＋每單位分配－期初淨值）÷期初淨值",
    "example": "年初 10，年末除息後 9.7，領息 0.6。期末合計 10.3，總報酬 3%，低於表面配息率 6%。",
    "pitfall": "以美元計價未必有美元避險；若期中多次分配，要納入再投資時點。"
  },
  {
    "id": "load",
    "chapter": "port-products",
    "source": "R19",
    "title": "前收、後收與持有成本",
    "en": "Sales Loads",
    "related": [
      "classes",
      "breakeven"
    ],
    "def": "基金可能在申購、持有與贖回三階段收費。比較級別時要按相同預算和持有年期算淨回收。",
    "understand": "遞延銷售費常隨時間下降，但期間費用可能更高。先核對後收費以本金或贖回額為基礎。",
    "formula": "若費用內扣，淨回收＝預算 ×（1－前收率）×（1＋費後報酬率）－贖回費",
    "example": "預算 10 萬，前收 2% 從預算扣，投入 98,000。持有期費後增 5%，無贖回費，收回 102,900。",
    "pitfall": "若申購費外加，應以實際總支出作分母；淨值已扣的經常費不再扣。"
  },
  {
    "id": "spreadcost",
    "chapter": "port-products",
    "source": "R18",
    "title": "ETF 買賣價差與委託深度",
    "en": "Bid–Ask Spread",
    "related": [
      "port-tracking",
      "breakeven"
    ],
    "def": "買賣價差是最佳賣價與最佳買價之差。急著成交的人可能需要跨過這段差距。",
    "understand": "看報價同時看該價位可成交的數量。大單可能吃到下一檔，實際成交均價比首檔差。",
    "formula": "相對價差＝（最低賣價－最高買價）÷ 買賣中間價",
    "example": "報價 49.95 與 50.05，中間價 50，價差 0.10÷50＝0.2%。兩側量足、報價不變，立即買賣 1,000 股損失 100 元。",
    "pitfall": "與中間價比較單邊成本約半個價差。折溢價則是市價與淨值之差。"
  },
  {
    "id": "breakeven",
    "chapter": "port-products",
    "source": "R26",
    "title": "低費率 ETF 的成本交叉點",
    "en": "Fee Break-Even Horizon",
    "related": [
      "spreadcost",
      "transfer"
    ],
    "def": "若兩檔商品追蹤相同曝險，額外的一次性交易成本要靠每年省下的持有費抵銷。",
    "understand": "把買賣、換匯和匯款差額換成投入金額的比例，再與每年費率差比較。",
    "formula": "簡化回本年數＝額外一次成本率 ÷ 每年節省費率",
    "example": "甲進出多花 0.6%，每年省 0.15 個百分點。在資產不變且忽略複利時約 4 年抵銷。",
    "pitfall": "若比較的是已扣費的追蹤差異，不能又減一次總費用率。短期反覆進出也會重新發生成本。"
  },
  {
    "id": "minimum",
    "chapter": "port-products",
    "source": "R27",
    "title": "最低手續費的有效費率",
    "en": "Minimum Commission",
    "related": [
      "w-tw-fee",
      "transfer"
    ],
    "def": "每筆手續費有下限時，實付金額取比例費與低消中的較大者。",
    "understand": "先核對是逐筆、逐日合計還是定期定額專案。低消可能讓小額拆單的成本高於預期。",
    "formula": "低消臨界金額＝最低費用÷比例費率；實付費率＝實付費用÷成交額",
    "example": "假設每筆 0.1%、最低 15 元，臨界 15,000。買 3,000 元須付 15，實際費率 0.5%。",
    "pitfall": "合併下單可能降低費用，也可能延長現金等待時間。"
  },
  {
    "id": "transfer",
    "chapter": "port-products",
    "source": "R3",
    "title": "海外入金與固定成本攤提",
    "en": "Funding Costs",
    "related": [
      "w-swift-routing",
      "fxtotal"
    ],
    "def": "評估海外帳戶時要合併匯出、中轉、入帳、換匯和日後匯回的費用。",
    "understand": "固定費用靠金額攤薄，按比例的換匯成本則不會因單次金額放大而自然消失。",
    "formula": "入金成本率＝固定費÷入金本金＋換匯成本率，金額須同幣",
    "example": "匯出 10 萬，固定費 600，換匯價差成本 0.2%。合計 800，成本率 0.8%。",
    "pitfall": "零交易佣金不代表出入金、保管或轉倉完全免費。"
  },
  {
    "id": "fxtotal",
    "chapter": "port-products",
    "source": "R20",
    "title": "海外資產的本幣總報酬",
    "en": "Home Currency Return",
    "related": [
      "macro-fx",
      "taxdrag"
    ],
    "def": "海外資產換回本幣時，資產價格和每單位外幣換得的本幣金額會共同影響成果。",
    "understand": "先在外幣帳戶累積含息報酬，再按期末匯率換回。未避險的外幣弱勢可能抵銷資產上漲。",
    "formula": "本幣報酬＝（1＋外幣資產報酬）×（1＋外幣對本幣升貶率）－1",
    "example": "美元股票含息漲 10%，每美元從 32 元跌至 30 元。1.10×30÷32－1＝3.125%。",
    "pitfall": "兩個百分比直接相加會漏掉交乘項。幣別避險級別另有避險損益與成本。"
  },
  {
    "id": "yield",
    "chapter": "port-products",
    "source": "R21",
    "title": "票面利率、當期殖利率與到期殖利率",
    "en": "Yield to Maturity",
    "related": [
      "bondpv",
      "dirty"
    ],
    "def": "票息按面額計算，當期殖利率用市價衡量息收，到期殖利率則把本金償還和時間納入折現。",
    "understand": "折價買進且到期足額還本，除了領息還有價差。溢價購入則會承擔回到面額的損失。",
    "formula": "當期殖利率＝年票息÷價格；一年期到期殖利率＝（本金＋利息）÷價格－1",
    "example": "面額 100，年息 4，剩一年，價格 96。當期殖利率 4.17%，到期殖利率 104÷96－1≈8.33%。",
    "pitfall": "提前贖回、違約、稅費或再投資利率變動都可能讓實得收益不同。"
  },
  {
    "id": "dirty",
    "chapter": "port-products",
    "source": "R21",
    "title": "債券淨價、全價與應計息",
    "en": "Clean and Dirty Price",
    "related": [
      "yield",
      "bondpv"
    ],
    "def": "兩次付息之間交易附息債時，買方通常還要支付賣方已持有期間累積的利息。",
    "understand": "報價常用不含應計息的淨價。下一次領到整期票息時，要扣回買進時墊付的部分才知道真正息收。",
    "formula": "全價＝淨價＋本期票息 × 已經過計息天數÷本期計息天數",
    "example": "按每百元面額，淨價 98，本期息 3，已過 60 天、全期 180 天。應計息 1，全價 99。",
    "pitfall": "天數慣例與除息規則要看契約。報價若已含息，不能再加一次。"
  },
  {
    "id": "default",
    "chapter": "port-products",
    "source": "R21",
    "title": "違約機率與回收率",
    "en": "Expected Credit Loss",
    "related": [
      "macro-spread",
      "bondpv"
    ],
    "def": "信用風險同時取決於債務人違約的可能性與違約後能回收多少。",
    "understand": "同一發行人的擔保債與次順位債可能同時違約，清償順序卻會使損失不同。",
    "formula": "簡化單期預期損失＝曝險 × 違約機率 ×（1－回收率）",
    "example": "本金 100 萬，一年違約機率 2%，違約時估回收 40%。平均損失 100 萬×2%×60%＝12,000。",
    "pitfall": "預期損失不是單一債券最壞損失。市場利差還含流動性與風險補償。"
  },
  {
    "id": "notional",
    "chapter": "tx-payoff",
    "source": "R31",
    "title": "期貨名目曝險與有效槓桿",
    "en": "Notional Exposure",
    "related": [
      "tx-margin",
      "put"
    ],
    "def": "期貨保證金只代表履約擔保，價格每變動一個百分比，損益依整口合約價值計算。",
    "understand": "先換算部位對應多少標的資產，再除以帳戶可承擔損失的權益。",
    "formula": "單向名目曝險＝點數 × 每點金額 × 口數；有效槓桿＝曝險÷帳戶權益",
    "example": "指數 20,000，每點 50，兩口多單共 200 萬。權益 40 萬即 5 倍，指數跌 2% 約虧 4 萬。",
    "pitfall": "帳戶權益隨每日結算變動；保證金上調也可能迫使減倉。"
  },
  {
    "id": "put",
    "chapter": "tx-payoff",
    "source": "R32",
    "title": "保護性賣權與到期底線",
    "en": "Protective Put",
    "related": [
      "tx-opt-basic",
      "wratio"
    ],
    "def": "持有股票並買入對應數量的賣權，可在到期日為標的價值設定下限，成本是支付權利金。",
    "understand": "低於履約價時賣權補足差額，高於履約價時仍參與股票上漲，但須扣除保費。",
    "formula": "每股到期損益＝股價與履約價取高者－買股成本－權利金",
    "example": "股票成本 100，買入履約價 90 的賣權花 3。到期跌至 70，賣權值 20，合計虧 13；漲到 120 則賺 17。",
    "pitfall": "假設標的、數量與期限完全相符，忽略股息與費用。指數避險個股會有基差風險。"
  },
  {
    "id": "wratio",
    "chapter": "tx-payoff",
    "source": "R33",
    "title": "認購權證行使比例與損益兩平",
    "en": "Warrant Conversion Ratio",
    "related": [
      "tx-moneyness",
      "tx-strike"
    ],
    "def": "行使比例決定一單位權證對應多少標的股數，價格差要乘上比例才能換成權證價值。",
    "understand": "先把權證成本換算到每股標的，再求到期標的結算價必須超過履約價多少。",
    "formula": "一般認購權證到期兩平價＝履約價＋買進權證價格÷行使比例",
    "example": "履約價 100，比例 0.1，買價 1.5。結算價要達 115 才兩平。若只到 110，價值 1，仍虧 0.5。",
    "pitfall": "到期前還受時間價值、波動率和報價影響，應查實際結算方式及調整後條款。"
  },
  {
    "id": "benchmark",
    "chapter": "port-review",
    "source": "R10",
    "title": "投資目標與績效基準",
    "en": "Performance Benchmark",
    "related": [
      "w-learn-order",
      "churn"
    ],
    "def": "績效基準是策略執行前先選好的比較對象，應能反映同樣幣別、風險與投資範圍。",
    "understand": "若平時只能承受六成股票的風險，就用事前設定的股債組合評估執行成果。另用生活目標檢查資金夠不夠。",
    "formula": "一期基準報酬＝各資產期初權重乘各自含息報酬後加總",
    "example": "股票占六成漲 10%，債券占四成跌 5%，基準為 6%－2%＝4%。帳戶費後 3%，落後 1 個百分點。",
    "pitfall": "事後挑選最弱指數比較，容易讓普通的成果顯得出色。"
  },
  {
    "id": "churn",
    "chapter": "port-review",
    "source": "R14",
    "title": "頻繁換股的成本拖累",
    "en": "Turnover Drag",
    "related": [
      "w-overconfidence",
      "rights"
    ],
    "def": "換股需要賣出舊部位再買新部位。策略的額外報酬必須先抵銷雙向交易成本。",
    "understand": "把一年換掉的部位按組合規模換算成倍數，再乘每輪成本。先確認週轉率採單邊或雙邊口徑。",
    "formula": "近似拖累＝單邊換股倍數 × 每輪賣出加買入成本率",
    "example": "100 萬帳戶累計換股 250 萬，單邊 2.5 倍。每輪成本 0.4%，一年約花 1 萬，拖累 1%。",
    "pitfall": "若報酬已扣交易成本，不要再次扣除。成交量不足還可能增加市場衝擊。"
  },
  {
    "id": "rights",
    "chapter": "port-review",
    "source": "R17",
    "title": "現金增資與持股稀釋",
    "en": "Equity Dilution",
    "related": [
      "fin-buyback",
      "timeweight"
    ],
    "def": "公司發新股募集資金，原股東若未按比例認購，持股比例會下降。",
    "understand": "先看新增股數，再看新資金可創造多少收益。持股比例、每股盈餘與持股價值是三種不同的變化。",
    "formula": "增資後持股比＝（原持股＋認購股數）÷ 增資後總股數",
    "example": "原有 100 萬股，你持 1 萬股占 1%。新增 25 萬股且未認購，變成 0.8%。認購 2,500 股可維持 1%。",
    "pitfall": "公司收到新資金，不能只看比例下降就認定財富等幅縮水。"
  },
  {
    "id": "timeweight",
    "chapter": "port-review",
    "source": "R29",
    "title": "時間加權報酬與資金進出",
    "en": "Time-Weighted Return",
    "related": [
      "w-irr-xirr",
      "rolling"
    ],
    "def": "在外部存提款時切開期間，逐段計算投資表現再串接，可降低入金時點對策略評估的影響。",
    "understand": "用前一筆入金後資產到下一筆入金前資產計算各段報酬。想知道自己的資金實際經歷，則搭配金額加權報酬。",
    "formula": "時間加權報酬＝各子期間（1＋報酬率）連乘－1",
    "example": "100 漲至 110，入金 90 後有 200，期末剩 180。兩段為正 10%、負 10%，串接為負 1%。",
    "pitfall": "把最後餘額直接除以最初本金，會把後來存的錢當成投資獲利。"
  },
  {
    "id": "rolling",
    "chapter": "port-review",
    "source": "R40",
    "title": "滾動報酬與樣本重疊",
    "en": "Rolling Returns",
    "related": [
      "w-recency",
      "custody"
    ],
    "def": "固定持有長度，逐期向後移動起始日，可以觀察不同進場時點的結果。",
    "understand": "把每個窗口最差、中位及最好表現並排，比單選一段多頭行情更容易看見風險。",
    "formula": "有 N 期連續報酬，每次移一期，長度 k 的完整窗口有 N－k＋1 個",
    "example": "有 120 個月報酬，做 36 個月滾動報酬得到 85 個窗口。相鄰兩窗共享 35 個月。",
    "pitfall": "重疊窗口彼此相關，歷史正報酬比例不能直接當獨立試驗的未來勝率。"
  },
  {
    "id": "custody",
    "chapter": "port-review",
    "source": "R34",
    "title": "交易平台託管與集中風險",
    "en": "Custodial Risk",
    "related": [
      "port-crypto-base",
      "benchmark"
    ],
    "def": "資產價格沒有下跌，仍可能因平台暫停提款而無法變現。須分清交易場所、保管人與法律請求權。",
    "understand": "同一平台放多種幣仍共享提款風險。可逐一核對資產隔離方式、提款條件與出問題時的求償程序。",
    "formula": "單一平台凍結曝險＝該平台託管金額÷可投資資產",
    "example": "資產 80 萬，在同平台放兩種幣各 4 萬。若整個平台暫停提款，暫時無法動用 8 萬，占 10%。",
    "pitfall": "不能把凍結等同永久損失，也不能假設平台持有的資產全有存款保險。"
  },
  {
    "id": "reserve",
    "chapter": "wealth-cost",
    "source": "R12",
    "title": "專款準備與可投資餘額",
    "en": "Sinking Fund",
    "related": [
      "w-emergency",
      "cashback"
    ],
    "def": "已知日期與金額的支出應事先提存，緊急預備金留給突發狀況。",
    "understand": "列出學費、年度保費與稅款的到期月份，各自算每月要留多少，再看還有多少可長期投資。",
    "formula": "每月專款＝（目標－已備金額）÷ 剩餘存款次數，忽略利息",
    "example": "九個月後繳 45,000，已備 9,000，每月存 4,000。每月結餘 12,000，扣除後還有 8,000。",
    "pitfall": "不能讓同一筆現金同時支應買房、急難和投資計畫。"
  },
  {
    "id": "taxdrag",
    "chapter": "wealth-cost",
    "source": "R39",
    "title": "配息稅負與稅後報酬",
    "en": "Tax Drag",
    "related": [
      "classes",
      "nav"
    ],
    "def": "比較相似曝險時，應把配息與價差分開，按各自適用稅負與費用計算實得。",
    "understand": "先確認商品註冊地、分配來源和投資人稅務身分。假設只有現金分配需付稅，配得越多，當期稅負可能越高。",
    "formula": "簡化稅後報酬＝價差率＋配息率 ×（1－有效稅率）－其他未扣費率",
    "example": "價差 4%、配息 3%，假設分配稅率 20%、其餘免稅且無費用。當期稅負 0.6%，稅後得 6.4%。",
    "pitfall": "例中稅率只為練習。若績效已含預扣稅，先查清楚可抵扣或退稅項目，避免重扣。"
  },
  {
    "id": "cashback",
    "chapter": "wealth-cost",
    "source": "R44",
    "title": "基本回饋、加碼上限與排除項目",
    "en": "Capped Cashback",
    "related": [
      "w-cc-strategy",
      "foreigncard"
    ],
    "def": "信用卡基本回饋和活動加碼可能各有適用通路、計算期間與上限。",
    "understand": "先扣不合格消費，再分開算無上限基本額和有上限加碼，最後用整期消費檢查真正回饋率。",
    "formula": "總回饋＝合格消費 × 基本率＋加碼金額與上限兩者較小值",
    "example": "刷 20,000，其中 15,000 合格。基本 1% 得 150，加碼 3% 上限 300，合計 450，占全部 2.25%。",
    "pitfall": "若上限只限加碼，不可把基本額也一起截掉。分期、代繳和指定支付可能被排除。"
  },
  {
    "id": "foreigncard",
    "chapter": "wealth-cost",
    "source": "R45",
    "title": "海外刷卡淨回饋與轉換成本",
    "en": "Foreign Transaction Fee",
    "related": [
      "cashback",
      "promo"
    ],
    "def": "海外消費比較要把刷卡回饋扣除境外交易費用，並留意商店提供的即時換匯價格。",
    "understand": "先比較同一商品以當地幣結帳換算的成本和商店報出的台幣價，再套用各筆實際回饋條件。",
    "formula": "實付＝換算本金＋境外費用－可取得回饋",
    "example": "換算 10,000，費率 1.5%，回饋 3% 但上限 200。實付 10,000＋150－200＝9,950。",
    "pitfall": "以台幣顯示也可能被認定為跨境交易，回饋資格與手續費要分開查。"
  },
  {
    "id": "miles",
    "chapter": "wealth-cost",
    "source": "R46",
    "title": "哩程兌換的實際價值",
    "en": "Redemption Value",
    "related": [
      "cashback",
      "vip"
    ],
    "def": "一哩的價值取決於實際省下多少旅費。基準應採自己原本會買的可比機票。",
    "understand": "以相同日期、行李與退改條件的票價比較，扣除兌換需另付的稅費，再和現金回饋、年費一起評估。",
    "formula": "每哩價值＝（可比票價－另付費用）÷ 所需哩程",
    "example": "願付 12,000 的票，兌換需 20,000 哩並另付 2,000，每哩值 0.5 元。每刷 25 元一哩，等效回饋 2%。",
    "pitfall": "熱門日期無位、點數到期、轉點比例與年費都會降低可實現價值。"
  },
  {
    "id": "fxdeposit",
    "chapter": "wealth-cost",
    "source": "R48",
    "title": "外幣短期定存的損益兩平匯率",
    "en": "FX Deposit Break-Even",
    "related": [
      "fxtotal",
      "yield"
    ],
    "def": "外幣存款的優惠通常按年率表示。若要換回台幣，期末銀行買入外幣的價格也會影響本金能否收回。",
    "understand": "用起存時銀行賣出價買外幣，按天期計息，再找能把原台幣換回來的銀行買入價。",
    "formula": "兩平買入價＝起存賣出價÷（1＋年單利率 × 存期年數），忽略稅費",
    "example": "起存匯率 32，年息 6% 存三個月，期間只得 1.5%。兩平匯率 32÷1.015≈31.53。",
    "pitfall": "期滿續存未必有同樣優惠。若原本就需外幣付款，應改用外幣負債作比較。"
  },
  {
    "id": "promo",
    "chapter": "wealth-cost",
    "source": "R50",
    "title": "優惠活存的期間加權利率",
    "en": "Promotional Deposit Rate",
    "related": [
      "w-bank-digital",
      "vip"
    ],
    "def": "高利帳戶可能只適用部分月份或達成任務後的期間。比較時需要用整段實際存款天數加權。",
    "understand": "先按金額級距拆開，再按優惠起訖日期分段，以相同本金、相同一年比較。",
    "formula": "固定本金簡單年收益率＝各段年率乘各段占全年比例後加總",
    "example": "10 萬前 3 個月 4%，其餘 9 個月 1%。利息約 1,000＋750＝1,750，全年約 1.75%。",
    "pitfall": "按月估算忽略實際日數和複利。為達任務額外花的錢也要扣回。"
  },
  {
    "id": "vip",
    "chapter": "wealth-cost",
    "source": "R51",
    "title": "銀行財管門檻的機會成本",
    "en": "Relationship Banking",
    "related": [
      "opp",
      "fxdeposit"
    ],
    "def": "為保留會員資格而移動資金，可能犧牲其他同風險工具的利息或增加費用。",
    "understand": "將確實用得到的手續費折抵、接送和服務換算成自己願付的金額，扣掉新增成本。",
    "formula": "淨效益＝可用優惠價值－額外占用資金 × 同風險利差－新增費用",
    "example": "需額外放 100 萬，少賺年息 0.4 個百分點，成本 4,000。實際優惠值 2,500，全年淨少 1,500。",
    "pitfall": "原本就會持有的部位不一定產生額外成本，應先確認日均餘額和合格資產認定。"
  },
  {
    "id": "pension",
    "chapter": "wealth-cost",
    "source": "R61",
    "title": "勞保老年年金與勞退專戶的現金流",
    "en": "Pension Income Gap",
    "related": [
      "w-tw-retire",
      "voluntary"
    ],
    "def": "勞保老年年金屬社會保險給付，勞退新制則按個人專戶累積金額及請領方式給付。兩者資格與日期要分別確認。",
    "understand": "按年齡排出開始領取的時間。月領列入該期收入，一次領才加入可動用資產，避免把同一筆專戶算兩次。",
    "formula": "每月缺口＝生活費－當月已開始領取的穩定收入",
    "example": "每月需 45,000，前兩年只有 8,000 收入，需準備 37,000×24＝888,000。之後另有年金 20,000，月缺口降至 17,000。",
    "pitfall": "實際請領年齡、年資、減額或展延規則依個人資料及勞保局最新試算為準。"
  },
  {
    "id": "voluntary",
    "chapter": "wealth-cost",
    "source": "R69",
    "title": "勞退自提的可用現金與遞延課稅",
    "en": "Voluntary Pension Contribution",
    "related": [
      "pension",
      "currentwr"
    ],
    "def": "符合規定的自願提繳金額可自當年度薪資所得排除，但也會降低目前能自由運用的現金。",
    "understand": "以月提繳工資和自提率估算全年提繳，再比較有無自提的應納稅額。若跨級距，要把不同稅率分段試算。",
    "formula": "當年可支配現金減少額≈全年自提－當年度所得稅減少額",
    "example": "假設全年自提 30,000，全部落在 12% 邊際級距，少繳 3,600。稅後可用現金減少 26,400，專戶增加本金 30,000。",
    "pitfall": "節稅不是基金報酬。仍要看請領時課稅、資金使用限制、替代投資和家庭急用現金。"
  },
  {
    "id": "estate",
    "chapter": "wealth-tax",
    "source": "famt",
    "title": "遺產稅與課稅遺產淨額",
    "en": "Estate tax",
    "related": [
      "gift",
      "w-house-tax"
    ],
    "understand": "先核對法定估價與應加計的贈與，區分不計入總額、免稅額與各項扣除額，再算全案稅額。",
    "formula": "115 年免稅額 1,333 萬元，116 年 1,492 萬元。淨額 5,621 萬元以下按 10%，超過至 11,242 萬元按 15% 減 281.05 萬元，再往上按 20% 減 843.15 萬元。",
    "example": "課稅遺產淨額已達 6,000 萬元，累進稅額＝6,000×15%－281.05＝618.95 萬元。也可用 5,621×10%＋379×15% 驗算。",
    "pitfall": "免稅額按一件遺產計。不能用繼承人人數去乘免稅額，也不能把剩餘財產差額請求權直接當固定扣除額。",
    "def": "以死亡日決定適用年度。經常居住境內的中華民國國民死亡，原則上須盤點境內外財產。"
  },
  {
    "id": "gift",
    "chapter": "wealth-tax",
    "source": "gfr",
    "title": "贈與稅與年度累計",
    "en": "Gift tax",
    "related": [
      "estate",
      "w-house-tax"
    ],
    "understand": "從依法應列的年度累計金額減免稅額和可扣項目，算出累計稅額後再減同年以前各次應納及可抵稅額。",
    "formula": "115 年免稅額 244 萬，116 年 273 萬。淨額 2,811 萬元以下按 10%，超過至 5,621 萬元按 15% 減 140.55 萬元，更高按 20% 減 421.6 萬元。",
    "example": "全年課稅贈與淨額 3,000 萬元，累計稅額＝3,000×15%－140.55＝309.45 萬元。若前次應納 100 萬元，本次尚有 209.45 萬元，另查可扣抵額。",
    "pitfall": "超過免稅額原則須在造成超額的贈與行為發生後 30 日內申報。移轉登記可能另需完稅或免稅證明。",
    "def": "贈與人從每年 1 月 1 日至 12 月 31 日累計贈與。同一人給多名受贈人共用一份年度免稅額。"
  },
  {
    "id": "holding",
    "chapter": "wealth-tax",
    "source": "houselegal",
    "title": "房屋稅 2.0 與全國歸戶",
    "en": "House tax",
    "related": [
      "land",
      "w-house-tax"
    ],
    "understand": "自住須無出租或營業，供本人、配偶或直系親屬實際居住並辦妥戶籍登記，本人、配偶和未成年子女全國合計三戶以內。",
    "formula": "全年單一用途簡例＝房屋課稅現值×稅率。一般自住 1.2%，全國單一自住且現值在當地一定金額以下 1%。",
    "example": "全年課稅現值 120 萬元，若符合一般自住，稅額為 14,400 元。若同時符合單一低現值自住條件則為 12,000 元，差 2,400 元。",
    "pitfall": "房屋稅、地價稅和出售時的房地合一所得稅各有自住要件，應分別申請或核對。",
    "def": "地方政府對持有房屋課徵的稅。住家用房屋按用途、全國戶數及地方規定分類。"
  },
  {
    "id": "land",
    "chapter": "wealth-tax",
    "source": "rules",
    "title": "地價稅與自用住宅用地",
    "en": "Land value tax",
    "related": [
      "holding",
      "w-house-tax"
    ],
    "understand": "一般用地採累進稅率，自用住宅用地優惠須另行核對設籍、用途、面積與處數，並向地方稅務機關申請。",
    "formula": "一般用地 10‰ 至 55‰，符合規定的自用住宅用地按 2‰。",
    "example": "符合自用的課稅地價 300 萬元，300 萬×0.002＝6,000 元。若全部按一般第一級 10‰，則為 30,000 元。",
    "pitfall": "稅基要看申報地價等核定資料。賣出時的土地增值稅另看移轉漲價額。",
    "def": "按持有土地課徵，通常以同一土地所有權人在同一縣市的應稅地價總額計算。"
  },
  {
    "id": "rentded",
    "chapter": "wealth-tax",
    "source": "rent",
    "title": "房屋租金支出特別扣除額",
    "en": "Rent deduction",
    "related": [
      "w-tax-brackets",
      "w-tw-divtax"
    ],
    "understand": "檢查納稅義務人、配偶及受扶養直系親屬於租屋期間的房屋權利、實際用途及排富條款。另有視為非自有房屋的例外。",
    "formula": "每申報戶全年最多 18 萬元，按實付租金扣政府補助後的餘額認列。",
    "example": "符合資格，月租 19,000 元，每月補貼 5,000 元，全年可列 168,000 元。若全額落在 12% 且其他項目固定，稅差為 20,160 元。",
    "pitfall": "選擇股利按 28% 分開計稅會影響資格。請留存契約、付款與居住證明。",
    "def": "從 113 年度起，符合條件的境內自住租金改列特別扣除額，使用標準扣除額也能檢視資格。"
  },
  {
    "id": "savingded",
    "chapter": "wealth-tax",
    "source": "bank",
    "title": "儲蓄投資特別扣除額",
    "en": "Savings deduction",
    "related": [
      "w-tw-nhi",
      "w-deposit-modes"
    ],
    "understand": "先判斷所得種類，排除免稅及分離課稅等不適用項目，再合計同一申報戶的金額。",
    "formula": "扣除額＝合格金額與 270,000 元取小。列舉購屋借款利息還要減去這筆扣除額。",
    "example": "夫妻合格存款利息分別 17 萬與 14 萬，共 31 萬。可扣 27 萬，餘 4 萬進入後續計算。若有符合條件的自住宅借款利息 32 萬，扣除利息所得優惠後最多再列 5 萬。",
    "pitfall": "利息給付時的扣繳、補充保費和年度結算是三件事。",
    "def": "全戶符合規定的金融機構存款利息等，全年合計最高扣除 27 萬元。"
  },
  {
    "id": "budget-set",
    "chapter": "econ-choices",
    "source": "E1",
    "title": "預算集合與相對價格",
    "en": "Budget set",
    "related": [
      "opp",
      "marginal"
    ],
    "def": "給定所得與價格後，所有負擔得起的非負數量組合構成預算集合。",
    "understand": "邊界上的每一點都用完資源。當價格與所得同時同比例提高，實際可購買的組合不變。",
    "formula": "pₓx ＋ pᵧy ≤ M。以 x 為橫軸，預算線斜率為 −pₓ ÷ pᵧ。",
    "example": "M＝600，x 單價 60，y 單價 30。多買 3 單位 x 須在邊界上少買 6 單位 y。",
    "pitfall": "單價只改變一項時，另一軸截距不變。不能當作整條線平行移動。"
  },
  {
    "id": "testable",
    "chapter": "econ-choices",
    "source": "E1",
    "title": "實證命題與規範判斷",
    "en": "Positive and normative analysis",
    "related": [
      "experiment",
      "public"
    ],
    "def": "實證命題對事實或行為提出可以用觀察檢驗的主張。規範判斷要再引入對不同結果的價值排序。",
    "understand": "先描述政策會使誰增加多少收入、誰負擔成本，再說明衡量分配與效率時採用的標準。",
    "formula": "簡化社會評價變動＝甲的淨變動 × 權重甲 ＋ 乙的淨變動 × 權重乙",
    "example": "甲增加 80 元、乙減少 60 元。若每元同權則淨增 20 元，乙的權重為二時變成負 40 元。",
    "pitfall": "是否可以檢驗與命題是否為真是兩件事，錯誤的預測也可能是實證命題。"
  },
  {
    "id": "selection",
    "chapter": "econ-choices",
    "source": "E2",
    "title": "選擇偏誤與觀察差距",
    "en": "Selection bias",
    "related": [
      "experiment",
      "testable"
    ],
    "def": "當參與者與未參與者在未受處理時原本的結果就有系統差異，直接比較兩組可能偏離因果效果。",
    "understand": "以參與者為基準，先問同一群人若沒參與會有什麼結果。未參與者能否代理這個數字需要理由。",
    "formula": "觀察差距＝參與者平均處理效果＋兩組未受處理時的平均差異",
    "example": "假設兩組觀察差距為 15 分，可靠設計另估參與者原本就高 9 分，則效果估計為 6 分。",
    "pitfall": "僅從兩組觀察平均無法單獨識別右側的兩個未知數。"
  },
  {
    "id": "rate-diff",
    "chapter": "econ-choices",
    "source": "E2",
    "title": "比例差與相對增幅",
    "en": "Difference in proportions",
    "related": [
      "experiment",
      "selection"
    ],
    "def": "比例差直接相減，以百分點呈現。相對增幅再除以比較基準，衡量相對原有水準的變動。",
    "understand": "決策若涉及每人收益和每人費用，通常先看絕對比例差，再乘上適用人數。",
    "formula": "比例差＝p₁−p₀。相對增幅＝(p₁−p₀)÷p₀，其中 p₀ 不為零。",
    "example": "由 2% 升至 3%，增加 1 個百分點，相對增幅為 50%。每千人預期多 10 人。",
    "pitfall": "未交代基準比例時，只有相對增幅無法估算新增人數。"
  },
  {
    "id": "timecost",
    "chapter": "econ-choices",
    "source": "E3",
    "title": "時間成本與廣義成本",
    "en": "Generalized cost",
    "related": [
      "opp",
      "marginal"
    ],
    "def": "將時間的機會成本與現金支出以相同單位相加，可比較使用時間不同而服務品質相同的選項。",
    "understand": "把固定支出視為截距，所需時間視為斜率。時間價值愈高，耗時方案的成本增加愈快。",
    "formula": "每月廣義成本＝月租＋月交通費＋通勤時數×時間單價",
    "example": "月租 15,000、交通費 800、通勤 20 小時，每小時估 200 元，總計 19,800 元。",
    "pitfall": "若已納入通勤造成的實際工資損失，不可再把同一損失當成時間成本重複計算。"
  },
  {
    "id": "switchpoint",
    "chapter": "econ-choices",
    "source": "E3",
    "title": "臨界值與全域最適",
    "en": "Switching threshold",
    "related": [
      "timecost",
      "marginal"
    ],
    "def": "兩方案成本相等的參數值是候選轉換點。該點還要與其他可行方案比較，才能確定最適選擇是否改變。",
    "understand": "對每個參數值逐一選出最低總成本，可以排除被第三方案壓過的兩兩交點。",
    "formula": "若省時方案較貴，臨界時間價值＝額外現金成本÷節省時數",
    "example": "多付 900 元節省 6 小時，臨界值每小時 150 元。當時間價值 200 元時，淨省 300 元。",
    "pitfall": "若節省時數為零就不能相除，應直接比較現金成本和其他條件。"
  },
  {
    "id": "real-spend",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "實質提領與末年購買力",
    "en": "Real withdrawal",
    "related": [
      "purchase",
      "freeze"
    ],
    "def": "用累積物價變化將名目提款折回共同基期，才能評估實際消費能力。",
    "understand": "總購買力描述整段期間，末年購買力則揭示晚年是否長期承受先前減支的影響。",
    "formula": "末年購買力維持率＝末年名目提領÷累積物價倍數÷首年提領",
    "example": "首年 50 萬，末年 72 萬，物價指數由 100 升至 160。實質金額 45 萬，維持率 90%。",
    "pitfall": "名目提款增加，仍可能因物價漲幅更大而降低購買力。"
  },
  {
    "id": "joint-standard",
    "chapter": "wealth-guard",
    "source": "G",
    "title": "提領研究的雙重信心標準",
    "en": "Withdrawal confidence standard",
    "related": [
      "purchase",
      "guardcut"
    ],
    "def": "Guyton 與 Klinger 同時考慮資產存續機率與成功路徑的購買力中位數。",
    "understand": "讀取原文表 6 時，另查總購買力、末年購買力與減支次數。門檻名稱與實際成功比例可以不同。",
    "formula": "核對成功率與購買力指標是否各達設定門檻",
    "example": "若要求 95%，成功率 98% 但總購買力中位數僅 90%，就未達雙重標準。",
    "pitfall": "中位數達標不能解釋為同一比例的家庭每年都能維持相同生活水準。"
  },
  {
    "id": "variance-ratio",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "長期實質報酬的變異數比率",
    "en": "Variance ratio",
    "related": [
      "bootstrap",
      "tail"
    ],
    "def": "以多期累計對數報酬變異數除以單期變異數的相應倍數，檢驗風險隨期限增加的方式。",
    "understand": "各期變異數穩定且彼此不相關時，比率為一。正的跨期共變異數會推高比率。",
    "formula": "VR(h)＝Var(累計 h 期對數報酬)÷[h×單期對數報酬變異數]",
    "example": "單期變異數 0.01，十期累計變異數 0.15，VR＝1.5。",
    "pitfall": "比率高不必然表示絕對波動高，還需比較單期基準與期間。"
  },
  {
    "id": "equivalent-consumption",
    "chapter": "port-lifecycle",
    "source": "L",
    "title": "家庭等值消費與邊際效用",
    "en": "Equivalized consumption",
    "related": [
      "equiv",
      "glide"
    ],
    "def": "生命週期研究以實質消費除以家庭人數的平方根，表示考慮共同生活節省後的消費尺度。",
    "understand": "同樣的家庭支出若要支應更多人，每人的福利通常下降，但住房等項目可以共用。",
    "formula": "等值消費＝家庭實質消費÷√家庭人數",
    "example": "雙人家庭消費 84,000 元，等值消費約 59,397 元。",
    "pitfall": "平方根是一項模型假設。醫療或照護的個別需要可能使比例改變。"
  }
];

const STUDY_QUESTIONS = [
  {
    "id": "study-opp-1",
    "termId": "opp",
    "type": "計算題",
    "q": "晚間接案淨得 900 元，另可選家教 700 或值班 600。接案的經濟利潤？",
    "options": [
      "200 元",
      "負 400 元",
      "300 元",
      "900 元"
    ],
    "ans": 0,
    "explain": "最佳替代是家教，900－700＝200。值班與家教互斥。"
  },
  {
    "id": "study-experiment-1",
    "termId": "experiment",
    "type": "情境判讀",
    "q": "自願上理財課者存款較高，哪項改動最有助辨識課程效果？",
    "options": [
      "隨機抽籤給名額並依分派比較",
      "只看完成課程者",
      "只看課後滿意度",
      "刪掉低存款者"
    ],
    "ans": 0,
    "explain": "報名動機可能同時影響存款。抽籤可估計獲得名額的平均影響。"
  },
  {
    "id": "study-marginal-1",
    "termId": "marginal",
    "type": "計算題",
    "q": "前三份服務的邊際價值為 90、65、30，每份 50。最佳份數？",
    "options": [
      "0",
      "1",
      "2",
      "3"
    ],
    "ans": 2,
    "explain": "第三份會讓淨利益減少 20，前兩份合計增加 55。"
  },
  {
    "id": "study-eq-1",
    "termId": "eq",
    "type": "計算題",
    "q": "若 Qd＝80－2P、Qs＝20＋P，均衡成交量是多少？",
    "options": [
      "20",
      "40",
      "60",
      "80"
    ],
    "ans": 1,
    "explain": "80－2P＝20＋P 得價格 20，供給量 20＋20＝40。"
  },
  {
    "id": "study-elastic-1",
    "termId": "elastic",
    "type": "情境判讀",
    "q": "其他條件不變，需求彈性絕對值 0.4，微幅漲價 1% 對營收的近似影響？",
    "options": [
      "減少 0.4%",
      "增加 0.6%",
      "減少 1%",
      "增加 1.4%"
    ],
    "ans": 1,
    "explain": "需求量約跌 0.4%，一階近似下營收增幅為 1%－0.4%。"
  },
  {
    "id": "study-utility-1",
    "termId": "utility",
    "type": "計算題",
    "q": "預算 300，買兩份各 90 的餐後，最多還能買幾杯 40 元的茶？",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "ans": 0,
    "explain": "餘額 300－180＝120，可買 3 杯。"
  },
  {
    "id": "study-shutdown-1",
    "termId": "shutdown",
    "type": "情境判讀",
    "q": "價格 45，最低平均變動成本 50，最低平均總成本 62，固定成本短期無法避免。應怎麼做？",
    "options": [
      "只要有收入就生產",
      "增產到平均總成本最低",
      "照常生產以攤提固定成本",
      "短期停產"
    ],
    "ans": 3,
    "explain": "所有正產量的平均變動成本都高於售價，停產可減少損失。"
  },
  {
    "id": "study-surplus-1",
    "termId": "surplus",
    "type": "計算題",
    "q": "價格上限下願買 90 件、願賣 55 件，禁止其他交易，短缺幾件？",
    "options": [
      "90",
      "35",
      "145",
      "55"
    ],
    "ans": 1,
    "explain": "最多成交 55 件，仍有 90－55＝35 件需求未滿足。"
  },
  {
    "id": "study-trade-1",
    "termId": "trade",
    "type": "情境判讀",
    "q": "甲每噸米放棄 3 噸麥，乙放棄 5 噸。哪種交易雙方都有嚴格利益？",
    "options": [
      "甲用 1 米換乙 4 麥",
      "甲用 1 米換乙 5 麥",
      "甲用 1 米換乙 2 麥",
      "乙用 1 米換甲 4 麥"
    ],
    "ans": 0,
    "explain": "4 介於 3 與 5，甲取得超過成本的麥，乙也比自己種米省 1 噸麥。"
  },
  {
    "id": "study-external-1",
    "termId": "external",
    "type": "計算題",
    "q": "有效率產量下每單位邊際私人成本 60、社會成本 78，理想矯正稅是多少？",
    "options": [
      "18",
      "138",
      "60",
      "78"
    ],
    "ans": 0,
    "explain": "以 78－60＝18 補足私人未承擔的邊際損害。"
  },
  {
    "id": "study-public-1",
    "termId": "public",
    "type": "觀念題",
    "q": "哪個最符合純公共財特性？",
    "options": [
      "有限的公海魚群",
      "全城同步響起的防災警報",
      "有閘門的會員泳池",
      "一份免費便當"
    ],
    "ans": 1,
    "explain": "警報難排除未繳費居民，別人聽到也不減少你聽到的內容。"
  },
  {
    "id": "study-incidence-1",
    "termId": "incidence",
    "type": "計算題",
    "q": "原價 100，課稅後消費者付 103，商家淨收 95，商家負擔比例？",
    "options": [
      "8%",
      "62.5%",
      "5%",
      "37.5%"
    ],
    "ans": 1,
    "explain": "稅楔 8，商家少收 5，負擔 5÷8。"
  },
  {
    "id": "study-labor-1",
    "termId": "labor",
    "type": "計算題",
    "q": "多聘一人使日產量由 80 增到 86，單價固定 350，其他投入不變，新增日營收？",
    "options": [
      "28,000",
      "2,100",
      "30,100",
      "350"
    ],
    "ans": 1,
    "explain": "新增 6 件乘每件 350。平均每人產量並未用到。"
  },
  {
    "id": "study-monopoly-1",
    "termId": "monopoly",
    "type": "計算題",
    "q": "P＝90－Q，邊際成本固定 30，單一定價的最適售價？",
    "options": [
      "30",
      "45",
      "90",
      "60"
    ],
    "ans": 3,
    "explain": "90－2Q＝30 得 Q＝30，再代回 90－30＝60。"
  },
  {
    "id": "study-nash-1",
    "termId": "nash",
    "type": "情境判讀",
    "q": "雙方合作各得 6，單方背離得 9、另一人得 1，雙方背離各得 3。一次賽局的均衡？",
    "options": [
      "只有甲合作",
      "只有乙合作",
      "都背離",
      "都合作"
    ],
    "ans": 2,
    "explain": "對方合作時 9 大於 6，背離時 3 大於 1。背離是雙方的優勢策略。"
  },
  {
    "id": "study-oligopoly-1",
    "termId": "oligopoly",
    "type": "計算題",
    "q": "四家各占 25%，其中兩家合併，市占不流失，HHI 增加多少？",
    "options": [
      "625",
      "3,750",
      "2,500",
      "1,250"
    ],
    "ans": 3,
    "explain": "原為 4×625＝2,500，新為 50²＋25²＋25²＝3,750。"
  },
  {
    "id": "study-discount-1",
    "termId": "discount",
    "type": "計算題",
    "q": "一年後收 10,500，年折現率 5%，現值多少？",
    "options": [
      "10,000",
      "9,975",
      "11,025",
      "10,500"
    ],
    "ans": 0,
    "explain": "10,500÷1.05＝10,000，直接扣未來金額的 5% 會低估。"
  },
  {
    "id": "study-riskpremium-1",
    "termId": "riskpremium",
    "type": "計算題",
    "q": "抽獎有 25% 得 800，其餘零，確定等值 150，風險溢酬？",
    "options": [
      "150",
      "650",
      "50",
      "200"
    ],
    "ans": 2,
    "explain": "期望值 0.25×800＝200，減去 150 得 50。"
  },
  {
    "id": "study-adverse-1",
    "termId": "adverse",
    "type": "情境判讀",
    "q": "全額承保後，同一位車主開始省略防盜措施，最符合何者？",
    "options": [
      "價格歧視",
      "搭便車消費公共財",
      "逆選擇",
      "道德風險"
    ],
    "ans": 3,
    "explain": "契約改變了事後防範誘因。若本來容易出險者較願投保才是逆選擇。"
  },
  {
    "id": "study-auction-1",
    "termId": "auction",
    "type": "計算題",
    "q": "無底價第二價格拍賣，出價為 120、115、90，贏家付多少？",
    "options": [
      "115",
      "5",
      "120",
      "90"
    ],
    "ans": 0,
    "explain": "最高出價決定歸屬，第二高的 115 決定付款額。"
  },
  {
    "id": "study-social-1",
    "termId": "social",
    "type": "計算題",
    "q": "總額 200，給對方 60，接受率 80%，提議者期望所得？",
    "options": [
      "48",
      "112",
      "140",
      "160"
    ],
    "ans": 1,
    "explain": "接受才拿 140，乘 0.8 得 112。"
  },
  {
    "id": "study-valueadded-1",
    "termId": "valueadded",
    "type": "計算題",
    "q": "店家賣出 500，外購原料 180、支付薪資 120，無其他中間投入，附加價值？",
    "options": [
      "500",
      "320",
      "380",
      "200"
    ],
    "ans": 1,
    "explain": "500－180＝320，包含支付員工的報酬。"
  },
  {
    "id": "study-productivity-1",
    "termId": "productivity",
    "type": "計算題",
    "q": "每工時產值提高 10%，人均工時減少 10%，人均產出變動？",
    "options": [
      "持平",
      "增加 1%",
      "減少 1%",
      "減少 10%"
    ],
    "ans": 2,
    "explain": "兩項相乘 1.1×0.9＝0.99。"
  },
  {
    "id": "study-capital-1",
    "termId": "capital",
    "type": "計算題",
    "q": "資本 800，年折舊率 5%，毛投資 30，淨投資？",
    "options": [
      "40",
      "790",
      "30",
      "負 10"
    ],
    "ans": 3,
    "explain": "折舊 40 大於投資 30，存量縮減 10。"
  },
  {
    "id": "study-institutions-1",
    "termId": "institutions",
    "type": "情境判讀",
    "q": "合約執行改善而生產技術不變，投資仍可能增加的原因？",
    "options": [
      "人口一定增加",
      "每小時產能立即翻倍",
      "可收回貨款的機率提高",
      "物理折舊必然消失"
    ],
    "ans": 2,
    "explain": "收款風險下降提高預期淨收益，無須假設機器性能改變。"
  },
  {
    "id": "study-flows-1",
    "termId": "flows",
    "type": "計算題",
    "q": "月離職轉失業率 1%，月求職成功率 24%，穩態失業率？",
    "options": [
      "1%",
      "25%",
      "4%",
      "24%"
    ],
    "ans": 2,
    "explain": "0.01÷(0.01＋0.24)＝0.04。"
  },
  {
    "id": "study-bank-1",
    "termId": "bank",
    "type": "計算題",
    "q": "資產 500、負債 480，資產跌 5%，負債不變，新權益？",
    "options": [
      "負 25",
      "負 5",
      "5",
      "20"
    ],
    "ans": 1,
    "explain": "資產剩 475，扣 480 負債，權益負 5。"
  },
  {
    "id": "study-money-1",
    "termId": "money",
    "type": "計算題",
    "q": "M 增 10%，V 不變，實質 Y 增 5%，物價約增多少？",
    "options": [
      "15%",
      "4.76%",
      "10%",
      "5.50%"
    ],
    "ans": 1,
    "explain": "物價倍數為 1.10÷1.05≈1.0476。"
  },
  {
    "id": "study-gap-1",
    "termId": "gap",
    "type": "情境判讀",
    "q": "實際產出從 90 回到 95，潛在產出維持 100，如何解讀？",
    "options": [
      "缺口擴大",
      "成長為正但仍有負缺口",
      "實際產出衰退",
      "缺口已為正"
    ],
    "ans": 1,
    "explain": "實際增加 5，缺口從負 10% 縮至負 5%。"
  },
  {
    "id": "study-stabilizer-1",
    "termId": "stabilizer",
    "type": "觀念題",
    "q": "哪個例子屬於自動穩定機制？",
    "options": [
      "臨時通過振興券",
      "新建高速公路專案",
      "所得下降使既有稅制下的稅額減少",
      "央行宣布降息"
    ],
    "ans": 2,
    "explain": "稅額隨所得自動調整，其他選項需新增決策。"
  },
  {
    "id": "study-savings-1",
    "termId": "savings",
    "type": "計算題",
    "q": "民間儲蓄 250、政府儲蓄負 30、國內投資 180，經常帳？",
    "options": [
      "順差 100",
      "逆差 40",
      "順差 70",
      "順差 40"
    ],
    "ans": 3,
    "explain": "250－30－180＝40，代表整體儲蓄高於投資。"
  },
  {
    "id": "study-realfx-1",
    "termId": "realfx",
    "type": "計算題",
    "q": "匯率及外國價格不變，本國同籃子價格上升 25%，此處實質匯率變動多少？",
    "options": [
      "下降 20%",
      "下降 25%",
      "上升 25%",
      "不變"
    ],
    "ans": 0,
    "explain": "分母變 1.25 倍，比值乘 0.8，本幣實質升值。"
  },
  {
    "id": "study-links-1",
    "termId": "links",
    "type": "計算題",
    "q": "期初保留盈餘 120，期末 150，期間宣告股利 20，無其他變動，淨利多少？",
    "options": [
      "170",
      "50",
      "10",
      "30"
    ],
    "ans": 1,
    "explain": "倒推 150－120＋20＝50。"
  },
  {
    "id": "study-posting-1",
    "termId": "posting",
    "type": "情境判讀",
    "q": "付現買設備，誤借記存貨並貸記現金，試算表會如何？",
    "options": [
      "淨利必然立即低估",
      "貸方多",
      "借方多",
      "仍平衡但資產分類錯誤"
    ],
    "ans": 3,
    "explain": "借貸金額相同，需核對憑證和分類帳才能發現錯誤。"
  },
  {
    "id": "study-defer-1",
    "termId": "defer",
    "type": "計算題",
    "q": "7 月初收半年服務費 36,000，逐月等量履約，8 月底負債餘額？",
    "options": [
      "36,000",
      "24,000",
      "6,000",
      "12,000"
    ],
    "ans": 1,
    "explain": "每月轉收入 6,000，兩個月轉出 12,000，餘 24,000。"
  },
  {
    "id": "study-prepaid-1",
    "termId": "prepaid",
    "type": "情境判讀",
    "q": "已用掉 3,000 元預付租金卻沒調整，忽略所得稅，哪項正確？",
    "options": [
      "負債高估 3,000",
      "資產與淨利各高估 3,000",
      "現金少記 3,000",
      "淨利低估 3,000"
    ],
    "ans": 1,
    "explain": "費用少記使利潤多記，同額的預付資產也未沖減。"
  },
  {
    "id": "study-accrued-1",
    "termId": "accrued",
    "type": "計算題",
    "q": "上期已提應付 8,000，本期付 30,000 一次結清兩期薪資，未回轉，本期費用？",
    "options": [
      "30,000",
      "8,000",
      "38,000",
      "22,000"
    ],
    "ans": 3,
    "explain": "借應付 8,000、薪資費用 22,000，貸現金 30,000。"
  },
  {
    "id": "study-close-1",
    "termId": "close",
    "type": "觀念題",
    "q": "正常結帳後哪個科目仍可能有餘額？",
    "options": [
      "本期銷貨收入",
      "累計折舊",
      "損益彙總",
      "本期折舊費用"
    ],
    "ans": 1,
    "explain": "累計折舊追蹤資產截至目前的累積耗用，會跨期保留。"
  },
  {
    "id": "study-control-1",
    "termId": "control",
    "type": "情境判讀",
    "q": "收款員同時記錄收款、保管現金並編銀行調節表，哪個措施最能降低隱匿短收的風險？",
    "options": [
      "延長對帳週期",
      "讓獨立人員直接取銀行資料核對",
      "只比較年度營收",
      "由收款員自己多簽一次"
    ],
    "ans": 1,
    "explain": "獨立核對能比較外部證據與內部紀錄，減少同一人同時犯錯和掩蓋的機會。"
  },
  {
    "id": "study-recon-1",
    "termId": "recon",
    "type": "計算題",
    "q": "帳上 18,000，未登代收 2,000、手續費 80，還有已入帳未兌支票 500。公司端調整後多少？",
    "options": [
      "20,420",
      "19,420",
      "19,920",
      "17,920"
    ],
    "ans": 2,
    "explain": "18,000＋2,000－80＝19,920。未兌支票在銀行端調整。"
  },
  {
    "id": "study-discounts-1",
    "termId": "discounts",
    "type": "計算題",
    "q": "賒購 30,000，先退 5,000，剩餘全符合 2/10，n/30，第八天付多少？",
    "options": [
      "25,000",
      "24,400",
      "29,400",
      "24,500"
    ],
    "ans": 3,
    "explain": "折扣基礎為 25,000，乘 98% 得 24,500。"
  },
  {
    "id": "study-writeoff-1",
    "termId": "writeoff",
    "type": "計算題",
    "q": "備抵原貸餘 9，沖銷 4 後，評估期末應有貸餘 12，須增提多少？",
    "options": [
      "5",
      "7",
      "3",
      "12"
    ],
    "ans": 1,
    "explain": "沖銷後貸餘 5，距目標 12 還差 7。"
  },
  {
    "id": "study-cutoff-1",
    "termId": "cutoff",
    "type": "情境判讀",
    "q": "12 月 30 日出貨，約定送達才移轉控制，1 月 2 日送達。年底誰列存貨？",
    "options": [
      "雙方均不列",
      "買方",
      "雙方各半",
      "賣方"
    ],
    "ans": 3,
    "explain": "年底買方尚未取得控制，貨仍屬賣方在途存貨。"
  },
  {
    "id": "study-periodic-1",
    "termId": "periodic",
    "type": "計算題",
    "q": "期末存貨低估 8,000，其餘正確，當期毛利怎麼變？",
    "options": [
      "不變",
      "多 8,000",
      "少 8,000",
      "少 16,000"
    ],
    "ans": 2,
    "explain": "少扣 8,000 存貨會讓銷貨成本多 8,000，毛利同額減少。"
  },
  {
    "id": "study-moving-1",
    "termId": "moving",
    "type": "計算題",
    "q": "庫存 5 件每件 40，進貨 15 件每件 60，立刻賣出 4 件，銷貨成本？",
    "options": [
      "160",
      "220",
      "240",
      "200"
    ],
    "ans": 1,
    "explain": "總成本 1,100 除 20 件得每件 55，出貨 4 件共 220。"
  },
  {
    "id": "study-basket-1",
    "termId": "basket",
    "type": "計算題",
    "q": "土地與建物估值比 2 比 3，實付 800，建物入帳多少？",
    "options": [
      "800",
      "480",
      "320",
      "400"
    ],
    "ans": 1,
    "explain": "建物占五分之三，800×3÷5＝480。"
  },
  {
    "id": "study-dispose-1",
    "termId": "dispose",
    "type": "計算題",
    "q": "成本 90，累折已提至出售日共 65，無減損，售得 18，處分損益？",
    "options": [
      "損失 72",
      "損失 7",
      "利益 7",
      "利益 18"
    ],
    "ans": 1,
    "explain": "帳面 25 高於售款 18，差 7 列損失。"
  },
  {
    "id": "study-deplete-1",
    "termId": "deplete",
    "type": "計算題",
    "q": "每噸折耗 12，開採 500 噸賣 350 噸，無期初存貨，期末存貨含多少折耗？",
    "options": [
      "150",
      "4,200",
      "6,000",
      "1,800"
    ],
    "ans": 3,
    "explain": "未售 150 噸，各負擔 12。"
  },
  {
    "id": "study-warranty-1",
    "termId": "warranty",
    "type": "計算題",
    "q": "期初 40，本年新增 75，支付 60，無其他變動，期末保固準備？",
    "options": [
      "75",
      "15",
      "55",
      "115"
    ],
    "ans": 2,
    "explain": "40＋75－60＝55。維修時沖銷已估列的負債。"
  },
  {
    "id": "study-note-1",
    "termId": "note",
    "type": "計算題",
    "q": "本金 60,000，年利 8%，借 90 天，按一年 360 天單利，到期本息？",
    "options": [
      "64,800",
      "60,800",
      "1,200",
      "61,200"
    ],
    "ans": 3,
    "explain": "利息 60,000×8%×90÷360＝1,200，還要加本金。"
  },
  {
    "id": "study-bondpv-1",
    "termId": "bondpv",
    "type": "計算題",
    "q": "一年後還本 1,000 並付息 80，市場年利率 8%，發行價格？",
    "options": [
      "920",
      "1,080",
      "1,000",
      "1,008"
    ],
    "ans": 2,
    "explain": "到期合收 1,080，除以 1.08 即面額。"
  },
  {
    "id": "study-retirebond-1",
    "termId": "retirebond",
    "type": "計算題",
    "q": "發行人債券帳面 1,040，付息後以 1,010 買回，無其他成本，損益？",
    "options": [
      "損失 30",
      "利益 30",
      "利益 10",
      "損失 10"
    ],
    "ans": 1,
    "explain": "負債減少 1,040，現金只減 1,010，差 30 為利益。"
  },
  {
    "id": "study-treasury-1",
    "termId": "treasury",
    "type": "計算題",
    "q": "已發行 10,000 股，買回 800 股後再售 300 股，現有在外股數？",
    "options": [
      "10,000",
      "10,300",
      "9,200",
      "9,500"
    ],
    "ans": 3,
    "explain": "庫藏尚餘 500，從已發行股數扣除。"
  },
  {
    "id": "study-preferred-1",
    "termId": "preferred",
    "type": "計算題",
    "q": "累積非參加型特別股每年 8，積欠兩年，本年宣告 30，普通股分多少？",
    "options": [
      "0",
      "6",
      "14",
      "22"
    ],
    "ans": 1,
    "explain": "先付三年共 24，剩下 6。"
  },
  {
    "id": "study-collections-1",
    "termId": "collections",
    "type": "計算題",
    "q": "營收 900，應收由 160 降至 100，無其他變動，客戶收現？",
    "options": [
      "840",
      "1,060",
      "900",
      "960"
    ],
    "ans": 3,
    "explain": "應收減 60，代表多收回先前貨款，900＋60＝960。"
  },
  {
    "id": "study-suppliers-1",
    "termId": "suppliers",
    "type": "計算題",
    "q": "銷貨成本 700，存貨減 40，應付貨款減 20，無其他因素，支付多少？",
    "options": [
      "720",
      "680",
      "640",
      "760"
    ],
    "ans": 1,
    "explain": "進貨 660，另償還舊欠款淨額 20，合計 680。"
  },
  {
    "id": "study-commonsize-1",
    "termId": "commonsize",
    "type": "計算題",
    "q": "費用由 60 增到 72，營收由 300 增到 400，費用率如何改變？",
    "options": [
      "下降 2 個百分點",
      "不變",
      "增加 2 個百分點",
      "增加 20 個百分點"
    ],
    "ans": 0,
    "explain": "費用額雖增加，費用率由 20% 降至 18%。"
  },
  {
    "id": "study-turnover-1",
    "termId": "turnover",
    "type": "計算題",
    "q": "期初資產 200、期末 400，營收 600，採期初期末平均，週轉率？",
    "options": [
      "2 次",
      "3 次",
      "1.5 次",
      "0.5 次"
    ],
    "ans": 0,
    "explain": "平均資產 300，600÷300＝2。"
  },
  {
    "id": "study-sequence-1",
    "termId": "sequence",
    "type": "計算題",
    "q": "本金 200，連兩年年初各領 20，第一年跌 10%，第二年升 10%，期末多少？",
    "options": [
      "160",
      "162",
      "158",
      "156.2"
    ],
    "ans": 3,
    "explain": "先算 (200－20)×0.9＝162，再算 (162－20)×1.1＝156.2。"
  },
  {
    "id": "study-currentwr-1",
    "termId": "currentwr",
    "type": "計算題",
    "q": "年支出 84 萬，固定年金 24 萬，提款前資產 1,200 萬，組合當期提領率？",
    "options": [
      "4%",
      "7%",
      "5%",
      "2%"
    ],
    "ans": 2,
    "explain": "組合負擔 60 萬，除以 1,200 萬為 5%。"
  },
  {
    "id": "study-freeze-1",
    "termId": "freeze",
    "type": "情境判讀",
    "q": "初始率 5%，上年報酬負 3%，按通膨上調後提領率 4.7%，只看修正版凍結規則應怎麼做？",
    "options": [
      "一律凍結",
      "直接砍 10%",
      "補回過去所有凍結金額",
      "照物價調升"
    ],
    "ans": 3,
    "explain": "報酬為負只滿足第一個條件，4.7% 未高於初始 5%。"
  },
  {
    "id": "study-guardcut-1",
    "termId": "guardcut",
    "type": "計算題",
    "q": "初始率 5%，剩 25 年，其他規則處理後擬從 1,000 萬領 62 萬，依保全規則領多少？",
    "options": [
      "49.6 萬",
      "60 萬",
      "62 萬",
      "55.8 萬"
    ],
    "ans": 3,
    "explain": "上界 6%，當期 6.2% 超過上界，62×0.9＝55.8 萬。"
  },
  {
    "id": "study-guardcut-2",
    "termId": "guardcut",
    "type": "情境判讀",
    "q": "初始 4%，剩 20 年，當期恰好 4.8%，單看保全護欄會怎樣？",
    "options": [
      "維持原額",
      "增加 10%",
      "減少 10%",
      "減少 20%"
    ],
    "ans": 0,
    "explain": "論文採嚴格超過 4%×1.2 的門檻，相等不啟動。"
  },
  {
    "id": "study-guardcut-3",
    "termId": "guardcut",
    "type": "情境判讀",
    "q": "初始率 4%，當期 5.5%，距規劃終點只剩 12 年。原研究保全規則如何處理？",
    "options": [
      "每年減 20%",
      "本年減 10%",
      "改領餘額的 4%",
      "該規則已停用"
    ],
    "ans": 3,
    "explain": "最後十五年不再啟動這道減支規則，其他風險仍應另行檢視。"
  },
  {
    "id": "study-guardraise-1",
    "termId": "guardraise",
    "type": "計算題",
    "q": "初始率 4%，當期擬領 45 萬，提款前 1,500 萬，僅套繁榮規則後金額？",
    "options": [
      "49.5 萬",
      "45 萬",
      "48 萬",
      "54 萬"
    ],
    "ans": 0,
    "explain": "當期 3% 低於 3.2%，45×1.1＝49.5 萬。"
  },
  {
    "id": "study-pmr-1",
    "termId": "pmr",
    "type": "情境判讀",
    "q": "股票上年跌且低於目標，債券剛好達標，現金足夠今年開銷。按規則優先用什麼？",
    "options": [
      "現金",
      "下跌股票",
      "按比例賣光所有資產",
      "借款"
    ],
    "ans": 0,
    "explain": "沒有超配資產可用，先動現金，避免急售下跌股票。"
  },
  {
    "id": "study-purchase-1",
    "termId": "purchase",
    "type": "觀念題",
    "q": "甲乙兩法同樣有 95% 的路徑撐完，如何比較生活品質？",
    "options": [
      "只看起始股票比重",
      "只看名目提款有沒有增加",
      "比較各年實質提款與必要支出缺口",
      "只看成功路徑條數"
    ],
    "ans": 2,
    "explain": "通膨與減支都會侵蝕可購買的數量，存續率本身看不出程度。"
  },
  {
    "id": "study-bootstrap-1",
    "termId": "bootstrap",
    "type": "觀念題",
    "q": "為何不把同國同月股票和債券各自獨立打散抽樣？",
    "options": [
      "會自動放大通膨",
      "會破壞兩者同期關聯",
      "會讓所有區段等長",
      "會讓報酬必然為正"
    ],
    "ans": 1,
    "explain": "危機期間可能同跌或互補，獨立打散會扭曲共同風險。"
  },
  {
    "id": "study-glide-1",
    "termId": "glide",
    "type": "情境判讀",
    "q": "兩檔基金都標 2050，想知道退休後十年的風險差異，先看哪項？",
    "options": [
      "名稱字數",
      "退休前後逐年配置表",
      "成立年份",
      "上月配息金額"
    ],
    "ans": 1,
    "explain": "同一目標年份不保證相同的配置路徑，尤其退休後的風險可能不同。"
  },
  {
    "id": "study-world-1",
    "termId": "world",
    "type": "計算題",
    "q": "直接本國股票 20%，其餘全球基金中本國占 10%，組合實際本國比重？",
    "options": [
      "28%",
      "20%",
      "10%",
      "30%"
    ],
    "ans": 0,
    "explain": "直接 20% 加間接 80%×10%＝8%，合計 28%。"
  },
  {
    "id": "study-bills-1",
    "termId": "bills",
    "type": "觀念題",
    "q": "固定權重結果無短票，但依年齡調整的結果退休時持有短票，如何解讀？",
    "options": [
      "短票就是長債",
      "資料彼此矛盾",
      "所有家庭都要永久持有 27%",
      "可選的策略集合不同"
    ],
    "ans": 3,
    "explain": "固定策略一生用同一比重，年齡策略容許只在退休初期提高緩衝。"
  },
  {
    "id": "study-equiv-1",
    "termId": "equiv",
    "type": "計算題",
    "q": "模型基準存 10%，另一策略要存 19.44%，相對要多存多少？",
    "options": [
      "194.4%",
      "9.44%",
      "19.44%",
      "94.4%"
    ],
    "ans": 3,
    "explain": "多 9.44 個百分點，再除以基準 10%，得到 94.4%。"
  },
  {
    "id": "study-tail-1",
    "termId": "tail",
    "type": "情境判讀",
    "q": "甲的平均最大回撤較大，第 95 百分位回撤卻較小，能推論什麼？",
    "options": [
      "兩者排序取決於重視平均或尾端",
      "平均必須大於第 95 百分位",
      "乙必然耗盡",
      "甲在每條路徑都更安全"
    ],
    "ans": 0,
    "explain": "平均衡量整批路徑的平均損傷，尾端分位關心少數嚴重損失，兩者可以給出不同結果。"
  },
  {
    "id": "study-overlap-1",
    "termId": "overlap",
    "type": "計算題",
    "q": "股票甲直接持有 5%，另有占總資產 50% 的基金內含甲 8%，其餘無甲，合計多少？",
    "options": [
      "13%",
      "8%",
      "9%",
      "4%"
    ],
    "ans": 2,
    "explain": "間接比重 50%×8%＝4%，再加直接 5%。"
  },
  {
    "id": "study-nav-1",
    "termId": "nav",
    "type": "計算題",
    "q": "基金資產 5,100 萬，負債 100 萬，流通 250 萬單位，淨值多少？",
    "options": [
      "20",
      "50",
      "20.4",
      "19.6"
    ],
    "ans": 0,
    "explain": "淨資產 5,000 萬除以 250 萬單位等於 20。"
  },
  {
    "id": "study-classes-1",
    "termId": "classes",
    "type": "計算題",
    "q": "期初 20，期末除息後 18，期末領 1，忽略稅費，總報酬率？",
    "options": [
      "正 5%",
      "負 5%",
      "正 10%",
      "負 10%"
    ],
    "ans": 1,
    "explain": "合計 19，較 20 少 1，損失 5%。"
  },
  {
    "id": "study-load-1",
    "termId": "load",
    "type": "計算題",
    "q": "申購本金 10 萬，手續費外加 1,000，贖回實收 105,000，總報酬約多少？",
    "options": [
      "5%",
      "4.76%",
      "3.96%",
      "6%"
    ],
    "ans": 2,
    "explain": "淨賺 4,000，除實付 101,000 得 3.96%。"
  },
  {
    "id": "study-spreadcost-1",
    "termId": "spreadcost",
    "type": "計算題",
    "q": "買價 99.8、賣價 100.2，報價不動且深度充足，立刻買賣 500 股，忽略其他成本，價差損失？",
    "options": [
      "100 元",
      "50 元",
      "400 元",
      "200 元"
    ],
    "ans": 3,
    "explain": "買在 100.2，賣在 99.8，每股損失 0.4。"
  },
  {
    "id": "study-breakeven-1",
    "termId": "breakeven",
    "type": "計算題",
    "q": "同樣投入 20 萬，換標的要多花 1,200，每年費率少 0.2 個百分點，資產固定，約幾年抵銷？",
    "options": [
      "6 年",
      "12 年",
      "3 年",
      "0.6 年"
    ],
    "ans": 2,
    "explain": "每年省 200,000×0.002＝400，1,200÷400＝3。"
  },
  {
    "id": "study-minimum-1",
    "termId": "minimum",
    "type": "計算題",
    "q": "每筆 0.2%、最低 10 元，把 8,000 平分四筆，各自收費，比單筆多付多少？",
    "options": [
      "8 元",
      "40 元",
      "24 元",
      "16 元"
    ],
    "ans": 2,
    "explain": "四筆各 10，共 40。單筆 16，差額 24。"
  },
  {
    "id": "study-transfer-1",
    "termId": "transfer",
    "type": "計算題",
    "q": "只考慮每次固定費 500，要讓費用占本金不超過 0.25%，最少匯多少？",
    "options": [
      "50 萬",
      "20 萬",
      "12.5 萬",
      "2 萬"
    ],
    "ans": 1,
    "explain": "500÷0.0025＝200,000。"
  },
  {
    "id": "study-fxtotal-1",
    "termId": "fxtotal",
    "type": "計算題",
    "q": "外幣資產上漲 20%，外幣對台幣跌 10%，未避險台幣報酬？",
    "options": [
      "負 8%",
      "12%",
      "10%",
      "8%"
    ],
    "ans": 3,
    "explain": "1.2×0.9＝1.08，增加 8%。"
  },
  {
    "id": "study-yield-1",
    "termId": "yield",
    "type": "計算題",
    "q": "一年後收本金 100 與息 5，今天付 102，持有至到期且無違約，報酬約多少？",
    "options": [
      "7%",
      "4.90%",
      "5%",
      "2.94%"
    ],
    "ans": 3,
    "explain": "實賺 105－102＝3，除以 102。"
  },
  {
    "id": "study-dirty-1",
    "termId": "dirty",
    "type": "計算題",
    "q": "每百元淨價 101，半年付息 2，該期已過四分之三，全價多少？",
    "options": [
      "101.5",
      "103",
      "99.5",
      "102.5"
    ],
    "ans": 3,
    "explain": "應計息 2×0.75＝1.5，加到淨價。"
  },
  {
    "id": "study-default-1",
    "termId": "default",
    "type": "計算題",
    "q": "曝險 50 萬，單期違約機率 4%，回收率 25%，忽略折現，預期損失？",
    "options": [
      "375,000",
      "20,000",
      "5,000",
      "15,000"
    ],
    "ans": 3,
    "explain": "違約損失率 75%，500,000×0.04×0.75＝15,000。"
  },
  {
    "id": "study-notional-1",
    "termId": "notional",
    "type": "計算題",
    "q": "一口 18,000 點，每點 50，帳戶 30 萬，沒有其他部位，槓桿多少？",
    "options": [
      "6 倍",
      "0.6 倍",
      "9 倍",
      "3 倍"
    ],
    "ans": 3,
    "explain": "名目 90 萬除權益 30 萬。"
  },
  {
    "id": "study-put-1",
    "termId": "put",
    "type": "計算題",
    "q": "股票買價 80，配同股履約價 75 的賣權，權利金 2，到期股價 50，合計每股損益？",
    "options": [
      "負 30",
      "正 23",
      "負 7",
      "負 5"
    ],
    "ans": 2,
    "explain": "股票損失 30，賣權給付 25，再扣 2 的權利金。"
  },
  {
    "id": "study-wratio-1",
    "termId": "wratio",
    "type": "計算題",
    "q": "一般認購權證履約價 60，比例 0.2，買價 2，忽略費稅，到期兩平價？",
    "options": [
      "62",
      "60.4",
      "80",
      "70"
    ],
    "ans": 3,
    "explain": "每股標的分攤權證成本 2÷0.2＝10，故須達 70。"
  },
  {
    "id": "study-benchmark-1",
    "termId": "benchmark",
    "type": "計算題",
    "q": "基準七成股票、三成債券，分別漲 8% 與 2%，一期無再平衡，報酬？",
    "options": [
      "6.2%",
      "7.4%",
      "10%",
      "5%"
    ],
    "ans": 0,
    "explain": "0.7×8%＋0.3×2%＝6.2%。"
  },
  {
    "id": "study-churn-1",
    "termId": "churn",
    "type": "計算題",
    "q": "全年換掉 3 倍本金，賣出成本 0.3%、買入 0.1%，忽略複利，拖累多少？",
    "options": [
      "2.4%",
      "0.9%",
      "0.4%",
      "1.2%"
    ],
    "ans": 3,
    "explain": "每輪 0.4%，乘三輪。"
  },
  {
    "id": "study-rights-1",
    "termId": "rights",
    "type": "計算題",
    "q": "原持股 2%，公司增發 50,000 股，要維持比例需認購幾股？",
    "options": [
      "1,000",
      "10,000",
      "500",
      "2,500"
    ],
    "ans": 0,
    "explain": "新增股數也須持有 2%，即 1,000 股。"
  },
  {
    "id": "study-timeweight-1",
    "termId": "timeweight",
    "type": "計算題",
    "q": "上半年漲 25%，年中大額追加，下半年跌 20%，全年時間加權報酬？",
    "options": [
      "5%",
      "負 5%",
      "0%",
      "2.5%"
    ],
    "ans": 2,
    "explain": "1.25×0.8＝1，追加款不改變兩段報酬的串接。"
  },
  {
    "id": "study-rolling-1",
    "termId": "rolling",
    "type": "計算題",
    "q": "60 個月報酬做 12 個月滾動，每月起算，共幾個完整窗口？",
    "options": [
      "49",
      "5",
      "60",
      "48"
    ],
    "ans": 0,
    "explain": "從第 1 至第 49 個月都能開始，最後一窗到第 60 個月。"
  },
  {
    "id": "study-custody-1",
    "termId": "custody",
    "type": "情境判讀",
    "q": "分別買五種幣卻都留在同一平台，何種風險仍高度集中？",
    "options": [
      "平台限制提款",
      "單一幣種價格變動",
      "單一代幣專案失敗",
      "單一幣種供給改變"
    ],
    "ans": 0,
    "explain": "五種幣的提領入口相同，資產種類分散無法消除共同保管風險。"
  },
  {
    "id": "study-reserve-1",
    "termId": "reserve",
    "type": "計算題",
    "q": "六個月後需 48,000，已備 12,000，每月可結餘 9,000，預留專款後每月剩多少？",
    "options": [
      "1,000",
      "6,000",
      "7,000",
      "3,000"
    ],
    "ans": 3,
    "explain": "缺口 36,000，分六次存 6,000，每月還有 3,000。"
  },
  {
    "id": "study-taxdrag-1",
    "termId": "taxdrag",
    "type": "計算題",
    "q": "價差 2%、配息 5%，假設只有分配課 10%，無其他成本，稅後報酬？",
    "options": [
      "6.3%",
      "4.5%",
      "7%",
      "6.5%"
    ],
    "ans": 3,
    "explain": "配息實收 4.5%，加價差 2%。"
  },
  {
    "id": "study-cashback-1",
    "termId": "cashback",
    "type": "計算題",
    "q": "刷 12,000 全合格，基本 1% 無上限，加碼 4% 最多 200，回饋多少？",
    "options": [
      "200",
      "600",
      "320",
      "480"
    ],
    "ans": 2,
    "explain": "基本 120 加封頂的 200，合計 320。"
  },
  {
    "id": "study-foreigncard-1",
    "termId": "foreigncard",
    "type": "計算題",
    "q": "海外換算本金 20,000，交易費 1.5%，活動總回饋封頂 250 且已達上限，實付？",
    "options": [
      "20,300",
      "19,950",
      "20,050",
      "19,750"
    ],
    "ans": 2,
    "explain": "費用 300 減回饋 250，多付 50。"
  },
  {
    "id": "study-miles-1",
    "termId": "miles",
    "type": "計算題",
    "q": "現金票 9,000，換票需 15,000 哩另付 3,000，每哩省多少元？",
    "options": [
      "0.4",
      "0.6",
      "0.8",
      "0.2"
    ],
    "ans": 0,
    "explain": "可省 6,000，除以 15,000 哩。"
  },
  {
    "id": "study-fxdeposit-1",
    "termId": "fxdeposit",
    "type": "計算題",
    "q": "以 30.3 元買入美元，年單利 4% 存三個月，無稅費，期末兩平匯率？",
    "options": [
      "29.1",
      "30.3",
      "30.603",
      "30"
    ],
    "ans": 3,
    "explain": "三個月賺 1%，起存匯率除以 1.01 得 30。"
  },
  {
    "id": "study-promo-1",
    "termId": "promo",
    "type": "計算題",
    "q": "同一本金，半年年率 3%、半年年率 0.8%，單利全年收益率？",
    "options": [
      "3.8%",
      "1.9%",
      "2.2%",
      "1.5%"
    ],
    "ans": 1,
    "explain": "兩段時間相同，(3%＋0.8%)÷2＝1.9%。"
  },
  {
    "id": "study-vip-1",
    "termId": "vip",
    "type": "計算題",
    "q": "需額外留 60 萬，利差 0.5 個百分點，年優惠值 4,000，無其他費用，淨效益？",
    "options": [
      "4,000",
      "1,000",
      "3,000",
      "負 1,000"
    ],
    "ans": 1,
    "explain": "機會成本 600,000×0.005＝3,000，扣除後剩 1,000。"
  },
  {
    "id": "study-pension-1",
    "termId": "pension",
    "type": "計算題",
    "q": "退休後每月需 4 萬，只有每月 1 萬固定收入，18 個月後才有另一筆年金。忽略通膨，過渡期缺口？",
    "options": [
      "36 萬",
      "18 萬",
      "72 萬",
      "54 萬"
    ],
    "ans": 3,
    "explain": "先用現有收入計算，每月缺 3 萬，18 個月共 54 萬。"
  },
  {
    "id": "study-voluntary-1",
    "termId": "voluntary",
    "type": "計算題",
    "q": "自提 36,000，其中 10,000 適用 12%，其餘 26,000 適用 5%，其他條件不變，當年省稅多少？",
    "options": [
      "1,800",
      "4,320",
      "2,500",
      "6,120"
    ],
    "ans": 2,
    "explain": "10,000×12%＋26,000×5%＝1,200＋1,300＝2,500。"
  },
  {
    "id": "study-ev-score-1",
    "termId": "ev-score",
    "type": "情境判讀",
    "q": "回測使用收盤後才產生的 post_day 分數，卻假設當天中午已據此成交，有什麼問題？",
    "options": [
      "樣本數過多",
      "使用當時尚未知的資訊",
      "佣金必然高估",
      "已充分做樣本外檢驗"
    ],
    "ans": 1,
    "explain": "分數須等資料齊備才可用，交易時間應晚於訊號可得時間。"
  },
  {
    "id": "study-tx-atr-1",
    "termId": "tx-atr",
    "type": "計算題",
    "q": "前收 100，今日最高 108、最低 105，今日真實波幅 TR 是多少？",
    "options": [
      "8",
      "5",
      "13",
      "3"
    ],
    "ans": 0,
    "explain": "取日內高低差 3、高與前收差 8、低與前收差 5 三者最大值。ATR 是多期 TR 的平均或平滑值。"
  },
  {
    "id": "study-tx-breadth-1",
    "termId": "tx-breadth",
    "type": "情境判讀",
    "q": "加權指數漲 1%，但 800 家下跌、200 家上漲，最合理的觀察？",
    "options": [
      "漲勢可能集中在高權重股票",
      "上漲家數占八成",
      "所有產業同步上漲",
      "等權指數必漲 1%"
    ],
    "ans": 0,
    "explain": "權重大的股票可以推升指數，家數顯示多數個股並未同步上漲。"
  },
  {
    "id": "study-tx-residual-1",
    "termId": "tx-residual",
    "type": "計算題",
    "q": "模型預估指數上漲 120 點，實際上漲 75 點，以實際減預測定義殘差，殘差是多少？",
    "options": [
      "正 45 點",
      "負 45 點",
      "負 75 點",
      "195 點"
    ],
    "ans": 1,
    "explain": "75－120＝負 45，負值表示弱於模型估計。"
  },
  {
    "id": "study-tx-binance-1",
    "termId": "tx-binance",
    "type": "觀念題",
    "q": "一般永續合約在資金費率為正的結算時點，費用通常如何移轉？",
    "options": [
      "雙方都領取",
      "僅平倉者支付",
      "多方付空方",
      "空方付多方"
    ],
    "ans": 2,
    "explain": "正費率通常由持倉多方支付給空方，實際計算以交易所規則為準。"
  },
  {
    "id": "study-tx-strike-1",
    "termId": "tx-strike",
    "type": "計算題",
    "q": "履約價 105 的賣權，標的到期結算價 97，忽略權利金，每單位到期價值多少？",
    "options": [
      "負 8",
      "8",
      "97",
      "0"
    ],
    "ans": 1,
    "explain": "賣權給付取履約價減結算價與零的較大值。"
  },
  {
    "id": "study-tx-weekly-opt-1",
    "termId": "tx-weekly-opt",
    "type": "情境判讀",
    "q": "同履約價的兩檔週選擇權，一檔今日到期，一檔下週到期。比較權利金先核對什麼？",
    "options": [
      "只看代號長度",
      "剩餘交易時間及結算方式",
      "只看昨日成交量",
      "只看前月均價"
    ],
    "ans": 1,
    "explain": "可等候行情發生的時間不同，權利金差異不能直接解讀為錯價。"
  },
  {
    "id": "study-tx-vix-1",
    "termId": "tx-vix",
    "type": "觀念題",
    "q": "從選擇權價格估出的波動率指數上升，最直接代表什麼？",
    "options": [
      "市場隱含的預期波動升高",
      "已實現報酬必為負",
      "明天一定下跌",
      "股價目標上調"
    ],
    "ans": 0,
    "explain": "隱含波動反映定價中的波幅與風險補償，無法單獨決定方向。"
  },
  {
    "id": "study-tx-gammaflip-1",
    "termId": "tx-gammaflip",
    "type": "觀念題",
    "q": "估計的 Gamma Flip 指什麼？",
    "options": [
      "市場最大成交量時刻",
      "模型淨 Gamma 改變正負的價位",
      "買方必獲利的履約價",
      "結算必到的價位"
    ],
    "ans": 1,
    "explain": "結果依賴部位方向與波動率等假設，穿越時也不保證行情反轉。"
  },
  {
    "id": "study-tx-orderflow-1",
    "termId": "tx-orderflow",
    "type": "計算題",
    "q": "同一時段主動買入 820 口、主動賣出 970 口，主動買減賣是多少？",
    "options": [
      "1,790 口",
      "正 150 口",
      "負 970 口",
      "負 150 口"
    ],
    "ans": 3,
    "explain": "820－970＝負 150，描述主動成交方向，無法單憑此數推論未平倉量。"
  },
  {
    "id": "study-tx-aetf-1",
    "termId": "tx-aetf",
    "type": "觀念題",
    "q": "想確認一檔 ETF 是否主動管理，應優先查什麼？",
    "options": [
      "是否在交易所掛牌",
      "單位價格高低",
      "公開說明書的投資目標與策略",
      "每月是否配息"
    ],
    "ans": 2,
    "explain": "被動產品也能掛牌、配息。關鍵在是否以追蹤指數為目標及經理人的裁量範圍。"
  },
  {
    "id": "study-macro-fed-1",
    "termId": "macro-fed",
    "type": "觀念題",
    "q": "美國聯邦基金利率目標區間主要由哪個機構決議？",
    "options": [
      "美國財政部",
      "美國勞工統計局",
      "聯邦公開市場委員會",
      "紐約證券交易所"
    ],
    "ans": 2,
    "explain": "FOMC 討論貨幣政策並決定目標區間，實際市場成交利率仍會波動。"
  },
  {
    "id": "study-macro-bs-1",
    "termId": "macro-bs",
    "type": "情境判讀",
    "q": "央行買進銀行持有的公債並以新增準備金付款，央行資產負債表如何變化？",
    "options": [
      "準備金負債減少",
      "公債資產減少",
      "公債資產與準備金負債同增",
      "權益同額增加"
    ],
    "ans": 2,
    "explain": "銀行在央行的存款是央行負債，買入債券增加央行資產。"
  },
  {
    "id": "study-macro-ca-1",
    "termId": "macro-ca",
    "type": "計算題",
    "q": "商品順差 60，服務逆差 20，初次所得淨流入 10，二次所得淨流出 5，經常帳餘額？",
    "options": [
      "順差 45",
      "逆差 45",
      "順差 60",
      "順差 55"
    ],
    "ans": 0,
    "explain": "60－20＋10－5＝45，經常帳比商品貿易範圍更廣。"
  },
  {
    "id": "study-macro-reserves-1",
    "termId": "macro-reserves",
    "type": "情境判讀",
    "q": "央行以外匯存底賣出美元買回本幣，忽略其他操作和估值，何者成立？",
    "options": [
      "外匯存底增加",
      "政府稅收增加",
      "外匯存底下降",
      "外債自動清零"
    ],
    "ans": 2,
    "explain": "央行動用了外幣資產，實際存底公布值還可能受匯率及投資收益影響。"
  },
  {
    "id": "study-macro-oil-1",
    "termId": "macro-oil",
    "type": "情境判讀",
    "q": "原油進口國面臨供應中斷、油價上升，短期最直接的影響？",
    "options": [
      "所有企業毛利擴張",
      "進口量立刻歸零",
      "物價必然下跌",
      "運輸與能源投入成本上升"
    ],
    "ans": 3,
    "explain": "成本能否轉嫁取決於競爭、替代能源與需求強弱。"
  },
  {
    "id": "study-macro-globalidx-1",
    "termId": "macro-globalidx",
    "type": "觀念題",
    "q": "以下哪一個是追蹤 Nasdaq-100 指數的交易所交易基金？",
    "options": [
      "S&P 500",
      "QQQ",
      "Nasdaq-100 指數本身",
      "SOX"
    ],
    "ans": 1,
    "explain": "QQQ 是可交易的基金，其餘選項是指數。基金報酬還受費用與追蹤差異影響。"
  },
  {
    "id": "study-fin-rev-1",
    "termId": "fin-rev",
    "type": "計算題",
    "q": "交貨並完成履約 500 件，每件 80，無退折，僅收款一半。權責制營收多少？",
    "options": [
      "0",
      "20,000",
      "80,000",
      "40,000"
    ],
    "ans": 3,
    "explain": "500×80＝40,000。未收的一半列應收款。"
  },
  {
    "id": "study-fin-opex-1",
    "termId": "fin-opex",
    "type": "觀念題",
    "q": "一般製造商用來推廣當季產品的廣告已刊出，通常列在哪裡？",
    "options": [
      "原料存貨",
      "應付股利",
      "推銷費用",
      "利息費用"
    ],
    "ans": 2,
    "explain": "已取得的廣告服務通常列本期營業費用，不直接計入製造成本。"
  },
  {
    "id": "study-fin-ebit-1",
    "termId": "fin-ebit",
    "type": "計算題",
    "q": "銷貨收入 800、銷貨成本 500、營業費用 180、利息 20，無其他項目，營業利益多少？",
    "options": [
      "100",
      "300",
      "120",
      "140"
    ],
    "ans": 2,
    "explain": "先得毛利 300，扣營業費用 180 得 120，利息屬融資成本。"
  },
  {
    "id": "study-fin-nonop-1",
    "termId": "fin-nonop",
    "type": "情境判讀",
    "q": "製造廠因出售閒置土地獲利，分析明年本業獲利時如何處理？",
    "options": [
      "把處分利益單列再估核心獲利",
      "全額列為明年銷貨成長",
      "直接加到每年毛利",
      "視為固定訂單"
    ],
    "ans": 0,
    "explain": "一次性處分無法直接外推，應與生產銷售活動分開評估。"
  },
  {
    "id": "study-fin-netinc-1",
    "termId": "fin-netinc",
    "type": "計算題",
    "q": "營業利益 160、業外淨損 10、所得稅費用 30，無其他項目，稅後淨利？",
    "options": [
      "120",
      "150",
      "140",
      "180"
    ],
    "ans": 0,
    "explain": "先扣業外淨損，稅前 150 再扣 30。"
  },
  {
    "id": "study-fin-curr-1",
    "termId": "fin-curr",
    "type": "觀念題",
    "q": "正常營業週期十八個月，預計在本週期第十五個月售出的正常存貨如何分類？",
    "options": [
      "長期負債",
      "非流動金融資產",
      "其他綜合損益",
      "流動資產"
    ],
    "ans": 3,
    "explain": "預計在正常營業週期內實現的存貨即使超過十二個月仍可列流動。"
  },
  {
    "id": "study-fin-bvps-1",
    "termId": "fin-bvps",
    "type": "計算題",
    "q": "權益 900 萬，歸屬特別股 100 萬，在外普通股 200 萬股，普通股每股淨值多少元？",
    "options": [
      "0.25",
      "4",
      "5",
      "4.5"
    ],
    "ans": 1,
    "explain": "普通股權益 800 萬除在外普通股 200 萬股。"
  },
  {
    "id": "study-fin-ocf-1",
    "termId": "fin-ocf",
    "type": "計算題",
    "q": "淨利 100，折舊 20，應收增加 30，無其他調整，間接法營業現金流？",
    "options": [
      "90",
      "50",
      "150",
      "110"
    ],
    "ans": 0,
    "explain": "折舊加回，應收增加扣掉，100＋20－30＝90。"
  },
  {
    "id": "study-fin-capex-1",
    "termId": "fin-capex",
    "type": "情境判讀",
    "q": "以現金購入預計使用八年的生產設備，當下現金流量表通常列在哪裡？",
    "options": [
      "投資活動流出",
      "完全沒有現金流",
      "營業活動流入",
      "籌資活動流出"
    ],
    "ans": 0,
    "explain": "購置長期生產資產為資本支出，後續折舊才逐期分攤成本。"
  },
  {
    "id": "study-fin-roe-1",
    "termId": "fin-roe",
    "type": "計算題",
    "q": "歸屬普通股淨利 60，期初、期末普通股權益分別 400、600，平均權益法 ROE 多少？",
    "options": [
      "12%",
      "6%",
      "10%",
      "15%"
    ],
    "ans": 0,
    "explain": "平均權益 500，60÷500＝12%。"
  },
  {
    "id": "study-port-sector-types-1",
    "termId": "port-sector-types",
    "type": "情境判讀",
    "q": "企業獲利高度依賴原物料供需，景氣好時大幅擴產，衰退時虧損，最符合哪一類？",
    "options": [
      "貨幣市場工具",
      "景氣循環股",
      "防禦型股票",
      "固定利率債券"
    ],
    "ans": 1,
    "explain": "售價與產能利用率隨循環起伏，不能只以高峰獲利估值。"
  },
  {
    "id": "study-port-sell-rules-1",
    "termId": "port-sell-rules",
    "type": "情境判讀",
    "q": "當初買進依據是某項獨家授權，現在授權永久終止。最先該做什麼？",
    "options": [
      "僅依昨日成交量加碼",
      "等股價回到成本才檢查",
      "重估原投資論點與未來現金流",
      "只看歷史殖利率"
    ],
    "ans": 2,
    "explain": "核心假設失效需要重新估值，成本價無法補回失去的收益。"
  },
  {
    "id": "study-w-savings-rate-1",
    "termId": "w-savings-rate",
    "type": "計算題",
    "q": "每月稅後收入 60,000，消費 42,000，無其他支出，稅後儲蓄率？",
    "options": [
      "18%",
      "30%",
      "70%",
      "42.86%"
    ],
    "ans": 1,
    "explain": "每月留下 18,000，除稅後收入 60,000。"
  },
  {
    "id": "study-w-tw-exdiv-1",
    "termId": "w-tw-exdiv",
    "type": "計算題",
    "q": "除息前收 80，每股現金股利 3，無其他調整，除息參考價多少？",
    "options": [
      "77",
      "83",
      "3",
      "80"
    ],
    "ans": 0,
    "explain": "80－3＝77，實際開盤價仍由市場決定。"
  },
  {
    "id": "study-w-subbroker-vs-us-1",
    "termId": "w-subbroker-vs-us",
    "type": "情境判讀",
    "q": "比較複委託與海外券商，小額分批投入時，哪一項最能反映真實成本？",
    "options": [
      "只看股票面額",
      "同樣交易計畫的換匯、匯款與逐筆實付費總和",
      "只看廣告佣金",
      "只看券商成立年份"
    ],
    "ans": 1,
    "explain": "相同金額和頻率下比較，才能看出低消與匯費的影響。"
  },
  {
    "id": "study-w-overconfidence-1",
    "termId": "w-overconfidence",
    "type": "情境判讀",
    "q": "短期連贏三次後，自認能預測每次轉折而把交易量翻十倍，最直接的偏誤？",
    "options": [
      "沉沒成本",
      "損失趨避",
      "稟賦效果",
      "過度自信"
    ],
    "ans": 3,
    "explain": "少數成功不足以證明穩定預測能力，放大交易也會增加成本與風險。"
  },
  {
    "id": "study-w-recency-1",
    "termId": "w-recency",
    "type": "情境判讀",
    "q": "只因最近兩個月股市漲，就把三十年退休規劃的預期年報酬調成 30%，最直接的問題？",
    "options": [
      "充分分散",
      "近因偏誤",
      "保守估計",
      "現值折現"
    ],
    "ans": 1,
    "explain": "最近的資料被賦予過高權重，應檢查更長期間和不利情境。"
  },
  {
    "id": "study-w-biz-loan-1",
    "termId": "w-biz-loan",
    "type": "計算題",
    "q": "企業每年可供還債的現金流 180 萬，應還本金 100 萬、利息 20 萬，DSCR 多少？",
    "options": [
      "9 倍",
      "1.8 倍",
      "1.5 倍",
      "0.67 倍"
    ],
    "ans": 2,
    "explain": "用可用現金流除應付本息，180÷120＝1.5。"
  },
  {
    "id": "study-w-learn-order-1",
    "termId": "w-learn-order",
    "type": "情境判讀",
    "q": "下月學費還沒備齊，想把這筆錢拿去學高槓桿交易。合理的第一步？",
    "options": [
      "借錢擴大本金",
      "把學費全當風險預算",
      "只比較預期獲利",
      "先隔離已知必要支出，再安排學習資金"
    ],
    "ans": 3,
    "explain": "短期確定支出沒有等待市場回復的空間，應先辨認可承受損失的金額。"
  },
  {
    "id": "study-guardcut-4",
    "termId": "guardcut",
    "type": "情境判讀",
    "q": "雅芬首年領 60 萬，初始率 4%。去年報酬為負，今年物價升 3%，提款前餘 1,100 萬，規劃還有 29 年。依修正版凍結及保全規則，今年領多少？",
    "options": [
      "44 萬",
      "54 萬",
      "55.62 萬",
      "61.8 萬"
    ],
    "ans": 1,
    "explain": "擬提 61.8 萬會高於初始率，先凍結為 60 萬。60÷1,100 仍高於 4.8%，再減一成為 54 萬。"
  },
  {
    "id": "study-tail-2",
    "termId": "tail",
    "type": "情境判讀",
    "q": "甲策略退休期平均最大回撤 47%、第 95 百分位 73%，乙分別為 40%、89%。若只希望第 95 百分位損失較小，應如何比較？",
    "options": [
      "甲較小，相差 16 個百分點",
      "甲較小，相差 7 個百分點",
      "乙較小，相差 7 個百分點",
      "乙較小，相差 16 個百分點"
    ],
    "ans": 0,
    "explain": "本題指定看尾端，89－73＝16。比較平均才會得出乙較小的結果。"
  },
  {
    "id": "study-marginal-2",
    "termId": "marginal",
    "type": "計算題",
    "q": "咖啡原價 100、日售 100 杯，每杯變動成本 50。降價到 90 後，只要超過 120 杯就要另付整筆 400 元加班費。至少賣幾杯才能保住原來的貢獻？",
    "options": [
      "135 杯",
      "125 杯",
      "120 杯",
      "130 杯"
    ],
    "ans": 0,
    "explain": "原貢獻 5,000。超過 120 杯後每杯留 40，須補足 5,400，故至少 135 杯。"
  },
  {
    "id": "study-external-2",
    "termId": "external",
    "type": "情境判讀",
    "q": "烤爐每批淨賺 100，噪音損害 150。若每批花 60 就能完全消音，生產並消音相對停產的社會淨效益？",
    "options": [
      "正 100",
      "正 40",
      "負 110",
      "負 50"
    ],
    "ans": 1,
    "explain": "消音後損害消失，只須從 100 扣掉消音成本 60。未消音才是負 50。"
  },
  {
    "id": "study-riskpremium-2",
    "termId": "riskpremium",
    "type": "計算題",
    "q": "二手車有一成機率花 8 萬元修理，其餘情況免修。若願付 11,000 元完全移轉這個風險，比平均損失多付多少？",
    "options": [
      "3,000 元",
      "1,100 元",
      "11,000 元",
      "8,000 元"
    ],
    "ans": 0,
    "explain": "平均損失 80,000×10%＝8,000，多付的 3,000 反映對消除不確定性的價值。"
  },
  {
    "id": "study-valueadded-2",
    "termId": "valueadded",
    "type": "情境判讀",
    "q": "工廠出口額由 100 增至 110 萬，唯一中間投入的進口零件從 70 增至 80 萬，兩期名目附加價值如何變化？",
    "options": [
      "都為 30 萬",
      "增加 10 萬",
      "減少 10 萬",
      "增加 20 萬"
    ],
    "ans": 0,
    "explain": "兩期各自扣除購入的中間投入，價值增量剛好被成本增量抵銷。"
  },
  {
    "id": "study-links-2",
    "termId": "links",
    "type": "計算題",
    "q": "教室本月收到全年均勻履約學費 24,000，已上完一個月。付全年保費 6,000，已耗一個月，另欠本月薪資 900，無其他項目。本月淨利多少？",
    "options": [
      "18,000 元",
      "600 元",
      "1,500 元",
      "17,100 元"
    ],
    "ans": 1,
    "explain": "本期收入 2,000，減保險費 500 和應計薪資 900，淨利為 600。"
  },
  {
    "id": "study-cutoff-2",
    "termId": "cutoff",
    "type": "計算題",
    "q": "盤到教材 90 箱含代銷 5 箱，另有 12 箱已取得控制的在途貨、3 箱寄放他處的自有教材，應列幾箱？",
    "options": [
      "90 箱",
      "105 箱",
      "100 箱",
      "88 箱"
    ],
    "ans": 2,
    "explain": "90－5＋12＋3＝100，先看控制權再看存放地點。"
  },
  {
    "id": "study-dispose-2",
    "termId": "dispose",
    "type": "計算題",
    "q": "建物成本 360 萬，殘值 60 萬，使用年限 30 年。直線折舊滿 5 年後以 330 萬出售，無減損，處分損益？",
    "options": [
      "損失 30 萬",
      "利益 30 萬",
      "利益 50 萬",
      "利益 20 萬"
    ],
    "ans": 3,
    "explain": "每年折舊 10 萬，五年後帳面 310 萬，價差 20 萬為利益。"
  },
  {
    "id": "study-suppliers-2",
    "termId": "suppliers",
    "type": "計算題",
    "q": "教材商淨利 50 萬，應收增加 45 萬、存貨增加 50 萬、應付貨款增加 30 萬，無其他調整。營業現金流？",
    "options": [
      "負 75 萬",
      "正 85 萬",
      "正 15 萬",
      "負 15 萬"
    ],
    "ans": 3,
    "explain": "50－45－50＋30＝負 15，應付增加延後了部分現金支出。"
  },
  {
    "id": "study-minimum-2",
    "termId": "minimum",
    "type": "計算題",
    "q": "小禾每月買 5,000 元，費率 0.1%、每筆最低 15 元，三筆改成一筆 15,000 元，不計等待成本，省多少？",
    "options": [
      "0 元",
      "15 元",
      "30 元",
      "45 元"
    ],
    "ans": 2,
    "explain": "三筆各 15 共 45，一筆 15，差額 30。"
  },
  {
    "id": "study-fxtotal-2",
    "termId": "fxtotal",
    "type": "計算題",
    "q": "買債付 102 美元，當時匯率 32。到期共收 105 美元，以匯率 30 換回台幣，忽略稅費，台幣損益？",
    "options": [
      "負 114 元",
      "正 96 元",
      "負 204 元",
      "正 90 元"
    ],
    "ans": 0,
    "explain": "投入 102×32＝3,264，收回 105×30＝3,150，少 114 元。"
  },
  {
    "id": "study-wratio-2",
    "termId": "wratio",
    "type": "計算題",
    "q": "認購權證買價 1.5、行使比例 0.1、履約價 100，標的到期結算價 110。忽略費稅，每單位損益？",
    "options": [
      "負 0.5",
      "負 1.5",
      "正 8.5",
      "正 1"
    ],
    "ans": 0,
    "explain": "到期給付為 (110－100)×0.1＝1，再扣成本 1.5，仍損失 0.5。"
  },
  {
    "id": "study-benchmark-2",
    "termId": "benchmark",
    "type": "計算題",
    "q": "策略全年跌 1%，同期基準六成股、四成債，股票跌 5%、債券漲 2%，期中不再平衡。策略相對表現如何？",
    "options": [
      "落後 3.2 個百分點",
      "落後 1.2 個百分點",
      "領先 1.2 個百分點",
      "領先 3.2 個百分點"
    ],
    "ans": 2,
    "explain": "基準為負 3%＋0.8%＝負 2.2%，策略負 1% 減去基準得正 1.2 個百分點。"
  },
  {
    "id": "study-cashback-2",
    "termId": "cashback",
    "type": "計算題",
    "q": "新卡每月回饋 320，舊卡 240，消費固定。若新卡每年另收 1,200 元，舊卡免年費，換卡一年淨差多少？",
    "options": [
      "少 240 元",
      "多 960 元",
      "多 240 元",
      "少 1,200 元"
    ],
    "ans": 0,
    "explain": "每月多 80，全年多 960，扣除年費後反而少 240。"
  },
  {
    "id": "study-pension-2",
    "termId": "pension",
    "type": "計算題",
    "q": "每月需 4 萬，前 18 個月收入每月 1 萬，此後每月另領年金 2 萬。忽略通膨與報酬，前 24 個月共缺多少？",
    "options": [
      "60 萬",
      "54 萬",
      "72 萬",
      "24 萬"
    ],
    "ans": 0,
    "explain": "先缺 18×3＝54 萬，後六個月缺 6×1＝6 萬，共 60 萬。"
  },
  {
    "id": "case-income",
    "termId": "w-tax-brackets",
    "type": "計算題",
    "q": "淨額 136 萬元，另增加 5 萬元應稅所得，115 年度增加多少稅？",
    "options": [
      "6,000 元",
      "10,000 元",
      "2,400 元",
      "8,400 元"
    ],
    "ans": 3,
    "explain": "到 138 萬前的 2 萬按 12%，其餘 3 萬按 20%，合計 8,400 元。",
    "reading": "income"
  },
  {
    "id": "case-familytax",
    "termId": "w-tax-brackets",
    "type": "計算題",
    "q": "115 年度，符合扶養的 10 歲子女一人，免稅額為多少？",
    "options": [
      "101,000 元",
      "150,000 元",
      "227,000 元",
      "151,500 元"
    ],
    "ans": 3,
    "explain": "一般免稅額 101,000 元提高五成。10 歲已超過幼兒學前扣除適用年齡。",
    "reading": "familytax"
  },
  {
    "id": "case-dividend",
    "termId": "w-tw-divtax",
    "type": "計算題",
    "q": "全戶股利 120 萬元，合併計稅可抵減多少？",
    "options": [
      "10.2 萬元",
      "8 萬元",
      "33.6 萬元",
      "每人各 8 萬元"
    ],
    "ans": 1,
    "explain": "120 萬乘 8.5% 得 10.2 萬，超出每戶上限的部分無法再抵。",
    "reading": "dividend"
  },
  {
    "id": "case-nhi",
    "termId": "w-tw-nhi",
    "type": "計算題",
    "q": "投保金額 4 萬元，先前獎金 15 萬元，這次獎金 4 萬元，一般應扣多少補充保費？",
    "options": [
      "844 元",
      "422 元",
      "633 元",
      "0 元"
    ],
    "ans": 2,
    "explain": "四倍門檻為 16 萬，累計 19 萬，這次以超過的 3 萬乘 2.11%。",
    "reading": "nhi"
  },
  {
    "id": "case-rent",
    "termId": "rentded",
    "type": "計算題",
    "q": "每月租金 2 萬、政府補助 3 千，住滿一年且資格符合，可列租金扣除多少？",
    "options": [
      "20.4 萬元",
      "18 萬元",
      "24 萬元",
      "每人 18 萬元"
    ],
    "ans": 1,
    "explain": "每年淨支出 20.4 萬元，以全戶 18 萬為上限。",
    "reading": "rent"
  },
  {
    "id": "case-estate",
    "termId": "estate",
    "type": "計算題",
    "q": "115 年底死亡，116 年才申報。一般免稅額採多少？",
    "options": [
      "1,492 萬元",
      "244 萬元",
      "1,333 萬元",
      "每名繼承人各 1,333 萬元"
    ],
    "ans": 2,
    "explain": "繼承案件按死亡日決定年度，整件遺產共用免稅額。",
    "reading": "estate"
  },
  {
    "id": "case-gift",
    "termId": "gift",
    "type": "計算題",
    "q": "116 年同一人贈與兩名子女各 150 萬元，均屬一般贈與，無其他項目。稅額為何？",
    "options": [
      "0 元",
      "56,000 元",
      "300,000 元",
      "27,000 元"
    ],
    "ans": 3,
    "explain": "300 萬減 273 萬後有 27 萬元，第一級按 10%。",
    "reading": "gift"
  },
  {
    "id": "case-holding",
    "termId": "holding",
    "type": "計算題",
    "q": "夫妻合計兩間，全數符一般自住且無其他優惠，第一間現值低於當地標準，通常適用何稅率？",
    "options": [
      "1%",
      "1.2%",
      "2‰",
      "4.8%"
    ],
    "ans": 1,
    "explain": "兩戶已不符合全國單一自住，仍可逐戶核對一般自住條件。",
    "reading": "holding"
  },
  {
    "id": "case-land",
    "termId": "land",
    "type": "計算題",
    "q": "課稅地價 250 萬元，全數核定自用住宅用地，全年地價稅多少？",
    "options": [
      "5,000 元",
      "50,000 元",
      "25,000 元",
      "30,000 元"
    ],
    "ans": 0,
    "explain": "250 萬乘千分之二。把千分號看成百分號會多算十倍。",
    "reading": "land"
  },
  {
    "id": "case-sale",
    "termId": "w-house-tax",
    "type": "計算題",
    "q": "持有剛好十年，適用 2.0 的居住者一般交易，無其他優惠，稅率多少？",
    "options": [
      "15%",
      "20%",
      "35%",
      "10%"
    ],
    "ans": 1,
    "explain": "十年仍屬超過五年至十年，超過十年才進到 15%。",
    "reading": "sale"
  },
  {
    "id": "case-buy",
    "termId": "w-real-estate",
    "type": "計算題",
    "q": "房地總價 2,000 萬元，核定房屋契價 120 萬元，單純買賣契稅多少？",
    "options": [
      "120 萬元",
      "72,000 元",
      "24,000 元",
      "0 元"
    ],
    "ans": 1,
    "explain": "核定契價 120 萬元乘 6%，不按房地總價。",
    "reading": "buy"
  },
  {
    "id": "case-interest",
    "termId": "savingded",
    "type": "計算題",
    "q": "合格房貸利息 36 萬、儲蓄投資特別扣除額 9 萬，房貸可列多少？",
    "options": [
      "30 萬元",
      "27 萬元",
      "36 萬元",
      "21 萬元"
    ],
    "ans": 1,
    "explain": "先減 9 萬再看 30 萬上限，先套上限再扣會少算。",
    "reading": "interest"
  },
  {
    "id": "case-overseas",
    "termId": "w-overseas-tax",
    "type": "計算題",
    "q": "基本所得額 850 萬，一般所得稅額 24 萬，無其他調整，要補多少基本稅額差額？",
    "options": [
      "20 萬元",
      "4 萬元",
      "170 萬元",
      "0 元"
    ],
    "ans": 3,
    "explain": "基本稅額為 20 萬，低於一般所得稅額 24 萬。",
    "reading": "overseas"
  },
  {
    "id": "case-legacy",
    "termId": "w-us-wht",
    "type": "計算題",
    "q": "兩家券商各持 4 萬美元美國公司股票，無美國國籍或在美住所，應如何初查申報義務？",
    "options": [
      "合併 8 萬美元並查 706-NA",
      "每戶都低於門檻",
      "只看交易幣別",
      "先扣掉原始買價"
    ],
    "ans": 0,
    "explain": "美國公司股票通常屬美國境內資產，初核按死亡日價值合併評估。",
    "reading": "legacy"
  },
  {
    "id": "case-trust",
    "termId": "reserve",
    "type": "計算題",
    "q": "扣除預備款後為 360 萬，每月生活與管理費合計 4.5 萬，無報酬，能付多久？",
    "options": [
      "80 個月",
      "90 個月",
      "75 個月",
      "120 個月"
    ],
    "ans": 0,
    "explain": "可用本金除以每月總流出，360÷4.5＝80。",
    "reading": "trust"
  },
  {
    "id": "case-job",
    "termId": "w-subsidy-safety",
    "type": "情境判讀",
    "q": "一般失業給付以哪個數字為計算起點？",
    "options": [
      "退保前六個月平均月投保薪資",
      "最後一筆實領薪資",
      "上一年度所得總額",
      "目前銀行餘額"
    ],
    "ans": 0,
    "explain": "原則以退保前六個月平均月投保薪資乘 60%，另查法定加給。",
    "reading": "job"
  },
  {
    "id": "case-refinance",
    "termId": "w-mortgage-eq",
    "type": "計算題",
    "q": "轉貸後兩年少繳 8 萬元，剩餘本金多 5 萬、費用 4 萬，不計折現，提前結清會如何？",
    "options": [
      "節省 8 萬元",
      "節省 3 萬元",
      "多花 9 萬元",
      "多花 1 萬元"
    ],
    "ans": 3,
    "explain": "少付的 8 萬元須減去額外本金 5 萬及手續費 4 萬。",
    "reading": "refinance"
  },
  {
    "id": "case-credit",
    "termId": "w-loan-apr",
    "type": "計算題",
    "q": "核貸三十萬、開辦費九千直接扣除，XIRR 的期初現金流為何？",
    "options": [
      "正 291,000 元",
      "正 300,000 元",
      "負 9,000 元",
      "負 300,000 元"
    ],
    "ans": 0,
    "explain": "站在借款人角度，第一天實拿核貸金額減掉當日費用。",
    "reading": "credit"
  },
  {
    "id": "case-cover",
    "termId": "w-insurance-base",
    "type": "情境判讀",
    "q": "房貸已在一次清償欄全額計入，估算往後扶養費時要怎麼做？",
    "options": [
      "再加完整房貸",
      "把房屋市價全當存款",
      "只看主要收入者年薪",
      "移除已清償的房貸月付額"
    ],
    "ans": 3,
    "explain": "同一筆債務在兩欄都計入，會使所需保障被高估。",
    "reading": "cover"
  },
  {
    "id": "case-policycash",
    "termId": "w-irr-xirr",
    "type": "情境判讀",
    "q": "評估從今天起續持保單，今天可領的解約金應如何處理？",
    "options": [
      "完全忽略",
      "作為放棄的期初現金流",
      "用歷史保費取代",
      "加計兩次"
    ],
    "ans": 1,
    "explain": "續持代表放棄當下可得現金，過去已支付且無法收回的保費不再重列。",
    "reading": "policycash"
  },
  {
    "id": "case-travel",
    "termId": "w-ins-6pillars",
    "type": "計算題",
    "q": "依上述實支條款，合格費用八千、航空公司付一千、限額六千，最多可申請多少？",
    "options": [
      "6,000 元",
      "7,000 元",
      "8,000 元",
      "1,000 元"
    ],
    "ans": 0,
    "explain": "未補償金額七千仍受六千限額限制。",
    "reading": "travel"
  },
  {
    "id": "case-rebalance",
    "termId": "port-rebalance",
    "type": "計算題",
    "q": "股票 42 萬、債券 38 萬，新投入 10 萬，目標股票六成，還要賣多少債券轉入股票？",
    "options": [
      "6 萬元",
      "2 萬元",
      "12 萬元",
      "不用調整"
    ],
    "ans": 1,
    "explain": "新總額 90 萬，股票目標 54 萬，新錢投入後有 52 萬，差 2 萬。",
    "reading": "rebalance"
  },
  {
    "id": "case-riskbudget",
    "termId": "port-mdd",
    "type": "計算題",
    "q": "從前高下跌 40% 後，需要約多少報酬才回到前高？",
    "options": [
      "66.7%",
      "40%",
      "50%",
      "80%"
    ],
    "ans": 0,
    "explain": "剩下 60，要增加 40，40÷60 約 66.7%。",
    "reading": "riskbudget"
  },
  {
    "id": "case-daily",
    "termId": "port-lev-inv-etf",
    "type": "計算題",
    "q": "指數連兩日各跌 10%，忽略費用的每日兩倍多頭累計跌多少？",
    "options": [
      "40%",
      "38%",
      "36%",
      "20%"
    ],
    "ans": 2,
    "explain": "100×0.8×0.8＝64，損失 36。",
    "reading": "daily"
  },
  {
    "id": "case-liquidity",
    "termId": "spreadcost",
    "type": "計算題",
    "q": "賣一 20 元有一千股，賣二 20.30 元有兩千股，依此買滿三千股，均價為何？",
    "options": [
      "20.15 元",
      "20.20 元",
      "20.30 元",
      "20 元"
    ],
    "ans": 1,
    "explain": "兩千股成交在較高價，均價按數量加權。",
    "reading": "liquidity"
  },
  {
    "id": "case-duration",
    "termId": "port-duration",
    "type": "計算題",
    "q": "修正存續期間 6 年，殖利率平行下降 25 基點，價格一階估計如何變化？",
    "options": [
      "下跌 1.5%",
      "上漲 15%",
      "上漲 0.25%",
      "上漲 1.5%"
    ],
    "ans": 3,
    "explain": "負 6 乘負 0.0025 得正 0.015。",
    "reading": "duration"
  },
  {
    "id": "case-ladder",
    "termId": "port-ladder",
    "type": "計算題",
    "q": "每年到期二十萬，今年全部拿去繳學費，這一層還能用多少本金續買新債？",
    "options": [
      "20 萬元",
      "40 萬元",
      "0 元",
      "只看配息率"
    ],
    "ans": 2,
    "explain": "本金已用於支出，若要維持梯形規模，須另有資金補足。",
    "reading": "ladder"
  },
  {
    "id": "case-currency",
    "termId": "fxtotal",
    "type": "計算題",
    "q": "美元資產漲 10%，美元兌台幣跌 10%，未避險的台幣報酬多少？",
    "options": [
      "0%",
      "正 1%",
      "負 10%",
      "負 1%"
    ],
    "ans": 3,
    "explain": "1.1×0.9＝0.99，資產剩原本的 99%。",
    "reading": "currency"
  },
  {
    "id": "case-follow",
    "termId": "port-tracking",
    "type": "計算題",
    "q": "基金每月固定落後指數 0.04 個百分點，這組主動報酬的標準差是多少？",
    "options": [
      "0.04%",
      "0.48%",
      "無法因為平均負值計算",
      "0"
    ],
    "ans": 3,
    "explain": "每一筆都等於平均值，偏差為零。",
    "reading": "follow"
  },
  {
    "id": "case-backtest",
    "termId": "port-quant-algo",
    "type": "情境判讀",
    "q": "年報於三月二十日收盤後第一次公開，哪個交易假設較合理？",
    "options": [
      "下個可成交時點再交易",
      "去年十二月三十一日成交",
      "三月一日就提前用",
      "三月二十日開盤成交"
    ],
    "ans": 0,
    "explain": "只能用當時已公開的訊息，還要留出下單及成交時間。",
    "reading": "backtest"
  },
  {
    "id": "case-cashquality",
    "termId": "fin-quality",
    "type": "計算題",
    "q": "淨利 900 萬、營業現金流 600 萬、平均資產 6,000 萬，用文中簡式估算為多少？",
    "options": [
      "5%",
      "15%",
      "10%",
      "50%"
    ],
    "ans": 0,
    "explain": "差額 300 萬除以 6,000 萬為 5%。",
    "reading": "cashquality"
  },
  {
    "id": "case-valuation",
    "termId": "fin-pe",
    "type": "計算題",
    "q": "股價 72 元，景氣正常化後每股獲利估 4 元，對應倍數多少？",
    "options": [
      "4 倍",
      "18 倍",
      "72 倍",
      "0.056 倍"
    ],
    "ans": 1,
    "explain": "股價除以同一股本基礎的每股獲利，72÷4＝18。",
    "reading": "valuation"
  },
  {
    "id": "case-goodwill",
    "termId": "fin-goodwill",
    "type": "計算題",
    "q": "全資收購價 15 億，可辨認資產 14 億、負債 4 億，無其他調整，商譽多少？",
    "options": [
      "1 億",
      "3 億",
      "5 億",
      "11 億"
    ],
    "ans": 2,
    "explain": "先算淨資產 10 億，再以對價 15 億減去 10 億。",
    "reading": "goodwill"
  },
  {
    "id": "case-prices",
    "termId": "valueadded",
    "type": "計算題",
    "q": "單份原料 12 元，漲幅 15%，其他成本不變，每份需多收多少維持原毛利金額？",
    "options": [
      "12 元",
      "15 元",
      "1.8 元",
      "0.8 元"
    ],
    "ans": 2,
    "explain": "變動部分為 12×15%，維持毛利金額與維持毛利率的調價不同。",
    "reading": "prices"
  },
  {
    "id": "case-sell",
    "termId": "w-disposition",
    "type": "計算題",
    "q": "五筆浮盈中賣出一筆、十筆浮虧中賣出三筆，已實現虧損比例多少？",
    "options": [
      "30%",
      "75%",
      "20%",
      "10%"
    ],
    "ans": 0,
    "explain": "分母是十筆虧損機會，三筆實現即 30%。",
    "reading": "sell"
  },
  {
    "id": "case-autobuy",
    "termId": "port-dca-lump",
    "type": "計算題",
    "q": "同額各投 6,000 元，兩次價格 120 和 80 元，忽略費用，平均成本多少？",
    "options": [
      "96 元",
      "100 元",
      "90 元",
      "105 元"
    ],
    "ans": 0,
    "explain": "共買 50 加 75 單位，12,000 除 125 得 96。",
    "reading": "autobuy"
  },
  {
    "id": "case-guardrails",
    "termId": "sequence",
    "type": "計算題",
    "q": "今年規則提款 54 萬，另從同一組合一次提款 12 萬繳醫療費，帳上應如何記？",
    "options": [
      "只記 54 萬",
      "日後固定領 66 萬",
      "總流出 66 萬並分列一次支出",
      "把醫療費當市場虧損"
    ],
    "ans": 2,
    "explain": "一次性支出確實降低餘額，但未必每年發生。",
    "reading": "guardrails"
  },
  {
    "id": "case-lifecycle",
    "termId": "bootstrap",
    "type": "計算題",
    "q": "24 萬元學費若事先保留，股票下跌 30% 時少承受多少損失？",
    "options": [
      "24 萬元",
      "16.8 萬元",
      "7.2 萬元",
      "30 萬元"
    ],
    "ans": 2,
    "explain": "24 萬乘 30% 得 7.2 萬，假設現金報酬為零。",
    "reading": "lifecycle"
  },
  {
    "id": "case-pricing",
    "termId": "opp",
    "type": "計算題",
    "q": "每杯貢獻 40 元，想保留原本 5,000 元並多付工資 600 元，至少需幾杯？",
    "options": [
      "125 杯",
      "135 杯",
      "150 杯",
      "140 杯"
    ],
    "ans": 3,
    "explain": "所需總貢獻 5,600 元除以每杯 40 元。",
    "reading": "pricing"
  },
  {
    "id": "case-policy",
    "termId": "trade",
    "type": "計算題",
    "q": "夜間多生產的私人淨收益 300 元，鄰里損害 360 元，無其他影響，社會淨收益多少？",
    "options": [
      "正 300 元",
      "負 60 元",
      "正 60 元",
      "正 660 元"
    ],
    "ans": 1,
    "explain": "將未在交易價格中反映的損害扣回，300－360＝負 60。",
    "reading": "policy"
  },
  {
    "id": "case-risk",
    "termId": "discount",
    "type": "計算題",
    "q": "缺陷機率一成、損失十萬元，檢查可避免一半損失，未扣檢查費的預期效益多少？",
    "options": [
      "10,000 元",
      "5,000 元",
      "50,000 元",
      "100,000 元"
    ],
    "ans": 1,
    "explain": "0.1×100,000×0.5＝5,000 元。",
    "reading": "risk"
  },
  {
    "id": "case-growth",
    "termId": "valueadded",
    "type": "計算題",
    "q": "薪資上升 2%、家庭物價上升 3%，實質購買力約改變多少？",
    "options": [
      "上升 1%",
      "下降 3%",
      "上升 5%",
      "下降 0.97%"
    ],
    "ans": 3,
    "explain": "1.02÷1.03－1 約為負 0.97%。",
    "reading": "growth"
  },
  {
    "id": "case-closing",
    "termId": "links",
    "type": "計算題",
    "q": "預收 24,000 元，已完成兩個月、每月 2,000 元，剩餘全退時借記何科目？",
    "options": [
      "學費收入 24,000 元",
      "現金 20,000 元",
      "薪資費用 4,000 元",
      "預收學費 20,000 元"
    ],
    "ans": 3,
    "explain": "尚未履約部分列為負債，退款時借記負債並貸記現金。",
    "reading": "closing"
  },
  {
    "id": "case-inventory",
    "termId": "control",
    "type": "計算題",
    "q": "帳實短少十箱中六箱有異地保管證明，其餘尚未解釋，每箱 800 元，待查多少？",
    "options": [
      "8,000 元",
      "4,800 元",
      "0 元",
      "3,200 元"
    ],
    "ans": 3,
    "explain": "只有四箱仍未找到，四乘八百為三千二百元。",
    "reading": "inventory"
  },
  {
    "id": "case-financing",
    "termId": "basket",
    "type": "計算題",
    "q": "借 300 萬，首年按期初本金付息 4% 並還本 60 萬，首年債務現金支出多少？",
    "options": [
      "12 萬元",
      "60 萬元",
      "72 萬元",
      "312 萬元"
    ],
    "ans": 2,
    "explain": "利息 12 萬和本金 60 萬都是現金支出，只有利息列入當期費用的討論。",
    "reading": "financing"
  },
  {
    "id": "case-cashflow",
    "termId": "collections",
    "type": "計算題",
    "q": "應收一百萬元，為提前收現給 1% 折扣，當下可動用多少？",
    "options": [
      "100 萬元",
      "99 萬元",
      "1 萬元",
      "101 萬元"
    ],
    "ans": 1,
    "explain": "折扣一萬元，銀行實際入帳九十九萬元。",
    "reading": "cashflow"
  },
  {
    "id": "case-etf",
    "termId": "overlap",
    "type": "計算題",
    "q": "每次固定匯費 300 元，每月改成每半年一次，一年少付多少固定匯費？",
    "options": [
      "600 元",
      "3,600 元",
      "3,000 元",
      "1,800 元"
    ],
    "ans": 2,
    "explain": "從十二次減到兩次，少十次，每次三百元。",
    "reading": "etf"
  },
  {
    "id": "case-bond",
    "termId": "yield",
    "type": "計算題",
    "q": "淨價 99 元，應計利息 1.8 元，不計費用，每百元面額交割價為何？",
    "options": [
      "99 元",
      "100.8 元",
      "97.2 元",
      "101.8 元"
    ],
    "ans": 1,
    "explain": "全價等於淨價加應計利息。",
    "reading": "bond"
  },
  {
    "id": "case-contracts",
    "termId": "notional",
    "type": "計算題",
    "q": "履約價 100 元、買權權利金 6 元，標的到期 104 元，買方每股淨損益多少？",
    "options": [
      "賺 4 元",
      "虧 2 元",
      "賺 2 元",
      "虧 6 元"
    ],
    "ans": 1,
    "explain": "內含價值 4 元扣已付權利金 6 元，為負 2 元。",
    "reading": "contracts"
  },
  {
    "id": "case-results",
    "termId": "benchmark",
    "type": "計算題",
    "q": "期初 100 萬，追加 90 萬，期末 180 萬，無其他提領，投資金額損益多少？",
    "options": [
      "負 10 萬元",
      "正 80 萬元",
      "負 1 萬元",
      "正 10 萬元"
    ],
    "ans": 0,
    "explain": "180－100－90＝負 10 萬，金額損益與時間加權報酬回答不同問題。",
    "reading": "results"
  },
  {
    "id": "case-household",
    "termId": "reserve",
    "type": "計算題",
    "q": "四萬八元保費，轉帳折 2% 與刷卡回饋 720 元相比差多少？",
    "options": [
      "轉帳多省 240 元",
      "刷卡多省 240 元",
      "兩者相同",
      "轉帳多省 960 元"
    ],
    "ans": 0,
    "explain": "轉帳折 960 元，減掉刷卡的 720 元後多省 240 元。",
    "reading": "household"
  },
  {
    "id": "case-taiwan",
    "termId": "pension",
    "type": "計算題",
    "q": "每月必要支出四萬、穩定收入一萬五，五年空窗期不計物價共需多少？",
    "options": [
      "240 萬元",
      "90 萬元",
      "30 萬元",
      "150 萬元"
    ],
    "ans": 3,
    "explain": "每月缺口 25,000 元，乘六十個月為 150 萬元。",
    "reading": "taiwan"
  },
  {
    "id": "lecture-budget-set-1",
    "termId": "budget-set",
    "type": "計算題",
    "q": "預算 900 元，X 單價 90 元，Y 單價 30 元，在預算邊界多買兩個 X 須放棄幾個 Y？",
    "options": [
      "2 個",
      "6 個",
      "3 個",
      "9 個"
    ],
    "ans": 1,
    "explain": "兩個 X 耗用 180 元，相當於六個 Y。",
    "reading": "choice"
  },
  {
    "id": "lecture-budget-set-2",
    "termId": "budget-set",
    "type": "觀念題",
    "q": "兩種價格與預算同時上升 20%，可行集合如何變化？",
    "options": [
      "平行外移",
      "維持不變",
      "只增加 X 截距",
      "斜率絕對值增加 20%"
    ],
    "ans": 1,
    "explain": "限制式兩側除以 1.2，即可還原原來的限制。",
    "reading": "choice"
  },
  {
    "id": "lecture-testable-1",
    "termId": "testable",
    "type": "觀念題",
    "q": "哪一句在明定對象和期間後，能由觀察結果直接檢驗？",
    "options": [
      "補貼應優先照顧高齡者",
      "均等分配最公正",
      "補貼使參與率增加兩個百分點",
      "政府理應擴大支出"
    ],
    "ans": 2,
    "explain": "參與率是可測量的結果，是否應當採用還涉及價值判斷。",
    "reading": "choice"
  },
  {
    "id": "lecture-testable-2",
    "termId": "testable",
    "type": "觀念題",
    "q": "兩人各自出資須付 4，每次出資讓兩人各得 3。無補貼且只互動一次，均衡為何？",
    "options": [
      "雙方都出資",
      "雙方都不出資",
      "甲一定出資而乙不出資",
      "所有組合都是均衡"
    ],
    "ans": 1,
    "explain": "不論對方怎麼做，自己出資都少一單位，雖然兩人同時出資可以使雙方受益。",
    "reading": "choice"
  },
  {
    "id": "lecture-selection-1",
    "termId": "selection",
    "type": "計算題",
    "q": "觀察到受訓者薪資高 8,000 元。假設受訓者未參訓時原本就會高 5,000 元，受訓者平均效果多少？",
    "options": [
      "8,000 元",
      "13,000 元",
      "3,000 元",
      "負 3,000 元"
    ],
    "ans": 2,
    "explain": "觀察差距扣除原本差異得到 3,000 元。",
    "reading": "evidence"
  },
  {
    "id": "lecture-selection-2",
    "termId": "selection",
    "type": "觀念題",
    "q": "邀請信隨機分派，收到信的人有半數未開信。估計邀請的效果要如何分組？",
    "options": [
      "只留開信者",
      "把沒開信者改到對照組",
      "保留原分派組別",
      "刪除沒回應的人"
    ],
    "ans": 2,
    "explain": "開信屬於分派後自行選擇的行為，依原分派比較才能保留隨機化設計。",
    "reading": "evidence"
  },
  {
    "id": "lecture-rate-diff-1",
    "termId": "rate-diff",
    "type": "計算題",
    "q": "一項措施讓參與率從 4% 升到 6%，相對增幅和百分點差依序為何？",
    "options": [
      "2% 和 50 個百分點",
      "50% 和 2 個百分點",
      "150% 和 2 個百分點",
      "50% 和 6 個百分點"
    ],
    "ans": 1,
    "explain": "差為 0.02，除以原值 0.04 為 50%。",
    "reading": "evidence"
  },
  {
    "id": "lecture-rate-diff-2",
    "termId": "rate-diff",
    "type": "計算題",
    "q": "單人邀請成本 18 元，每增加一個成功結果值 600 元，損益兩平的絕對效果為何？",
    "options": [
      "6 個百分點",
      "18 個百分點",
      "0.3 個百分點",
      "3 個百分點"
    ],
    "ans": 3,
    "explain": "18÷600＝0.03，這是機率增加的絕對值。",
    "reading": "evidence"
  },
  {
    "id": "lecture-timecost-1",
    "termId": "timecost",
    "type": "計算題",
    "q": "每月交通費增加 600 元但節省 8 小時，時間價值每小時 150 元，總成本如何改變？",
    "options": [
      "減少 600 元",
      "增加 600 元",
      "減少 1,200 元",
      "增加 1,800 元"
    ],
    "ans": 0,
    "explain": "時間節省折合 1,200 元，扣除增加的車費後淨省 600 元。",
    "reading": "optimize"
  },
  {
    "id": "lecture-timecost-2",
    "termId": "timecost",
    "type": "觀念題",
    "q": "以每小時可賺的加班費估計通勤時間成本，主要須確認什麼？",
    "options": [
      "所有選項月租相同",
      "通勤一定發生在週末",
      "每小時現金收入都等於休閒價值",
      "省下的時段確實能用於有薪加班"
    ],
    "ans": 3,
    "explain": "若無法加班，應考慮真正被替代的活動。",
    "reading": "optimize"
  },
  {
    "id": "lecture-switchpoint-1",
    "termId": "switchpoint",
    "type": "觀念題",
    "q": "甲乙成本同為 2,000 元，丙成本 1,900 元且三者皆可行，該點的最低成本選擇為何？",
    "options": [
      "甲乙任選",
      "三者相同",
      "只看甲乙交點即可",
      "只有丙"
    ],
    "ans": 3,
    "explain": "兩案相等尚未與第三案比較，丙嚴格較低。",
    "reading": "optimize"
  },
  {
    "id": "lecture-switchpoint-2",
    "termId": "switchpoint",
    "type": "計算題",
    "q": "啟動成本 140 元，每單位扣變動成本後貢獻 40 元，最多五單位。做幾單位淨利益最高？",
    "options": [
      "5 單位",
      "0 單位",
      "1 單位",
      "3 單位"
    ],
    "ans": 0,
    "explain": "五單位淨收益 60 元，高於不啟動的零元。不能只看到第一單位虧損就停止。",
    "reading": "optimize"
  },
  {
    "id": "lecture-real-spend-1",
    "termId": "real-spend",
    "type": "計算題",
    "q": "首年領 48 萬元，末年領 54 萬，物價指數從 100 升到 125，末年購買力維持率為何？",
    "options": [
      "112.5%",
      "80%",
      "125%",
      "90%"
    ],
    "ans": 3,
    "explain": "54÷1.25＝43.2，43.2÷48＝90%。",
    "reading": "guardrails"
  },
  {
    "id": "lecture-real-spend-2",
    "termId": "real-spend",
    "type": "計算題",
    "q": "每年年初提 5，先漲 25% 後跌 20%，相對於相反順序，第二年底多多少資產？",
    "options": [
      "0",
      "2.25",
      "1.25",
      "5"
    ],
    "ans": 1,
    "explain": "年初固定提領的兩年差為 5×[0.25−(−0.2)]＝2.25。",
    "reading": "guardrails"
  },
  {
    "id": "lecture-joint-standard-1",
    "termId": "joint-standard",
    "type": "觀念題",
    "q": "成功率為 98%、總購買力中位數 91%、末年 94%，是否符合文中 95% 標準？",
    "options": [
      "符合，成功率已達標",
      "沒有，購買力不足",
      "符合，三者相加超過兩百",
      "無法知道成功率"
    ],
    "ans": 1,
    "explain": "資產存續與購買力都須檢查，不能只看成功率。",
    "reading": "guardrails"
  },
  {
    "id": "lecture-joint-standard-2",
    "termId": "joint-standard",
    "type": "觀念題",
    "q": "表 6 單一股票指數 65／25／10、95% 標準那一列，5.7% 指什麼？",
    "options": [
      "逐年承諾報酬率",
      "每年固定乘當下餘額的比例",
      "配合該組規則的首年提領率",
      "四十年失敗機率"
    ],
    "ans": 2,
    "explain": "該列的 5.7% 是起始政策參數，模擬成功率為 97%，提款會按規則調整。",
    "reading": "guardrails"
  },
  {
    "id": "lecture-variance-ratio-1",
    "termId": "variance-ratio",
    "type": "計算題",
    "q": "單期變異數 0.02，五期累計對數報酬變異數 0.08，五期變異數比率多少？",
    "options": [
      "4",
      "0.8",
      "1.25",
      "0.4"
    ],
    "ans": 1,
    "explain": "分母為五乘 0.02，0.08÷0.10＝0.8。",
    "reading": "lifecycle"
  },
  {
    "id": "lecture-variance-ratio-2",
    "termId": "variance-ratio",
    "type": "觀念題",
    "q": "比較兩個資產的三十年變異數比率，哪個解讀成立？",
    "options": [
      "比率小的一定不虧",
      "還要比較各自的單期變異數才能判斷絕對風險",
      "兩者都是年化報酬率",
      "大於一表示平均收益為負"
    ],
    "ans": 1,
    "explain": "比率表示相對於各自線性外推基準的多期變異程度。",
    "reading": "lifecycle"
  },
  {
    "id": "lecture-equivalent-consumption-1",
    "termId": "equivalent-consumption",
    "type": "計算題",
    "q": "家庭人數從一人變四人，按平方根尺度要維持等值消費，家庭總消費需為原來幾倍？",
    "options": [
      "4 倍",
      "1 倍",
      "2 倍",
      "16 倍"
    ],
    "ans": 2,
    "explain": "四人的尺度為 √4＝2，總消費需加倍。",
    "reading": "lifecycle"
  },
  {
    "id": "lecture-equivalent-consumption-2",
    "termId": "equivalent-consumption",
    "type": "計算題",
    "q": "若 u′(x)＝x^(−γ)，γ 大於零，消費水準減半時邊際效用會如何？",
    "options": [
      "降低為一半",
      "完全不變",
      "變為原來的 2^γ 倍",
      "固定增加兩元"
    ],
    "ans": 2,
    "explain": "把 x／2 代入，(x／2)^(−γ)＝2^γ × x^(−γ)。",
    "reading": "lifecycle"
  }
];

const READINGS = [
  {
    "id": "choice",
    "terms": [
      "opp",
      "eq",
      "public",
      "budget-set",
      "testable"
    ],
    "refs": [
      "E"
    ],
    "tag": "經濟學講義",
    "title": "經濟學一　稀缺、選擇與均衡",
    "scope": "《Economics》全球第 3 版，第 1 章，PDF 第 37–54 頁。預算線、支付矩陣與投資情境為教學推演。",
    "body": [
      "經濟學研究在資源有限、用途互相競爭，而且行動會影響他人的條件下，個人與群體如何選擇。第一章的三個基本原則各自解答一個問題。最適化研究行動者如何從可行方案中選擇。均衡研究各方的選擇能否相互成立。實證研究現實中的觀察能否支持這套解釋。",
      "#一、區分稀缺、短缺與選擇",
      "稀缺是指資源不足以同時完成所有想做的事。時間有限，即使資訊服務免費，閱讀一小時仍會排擠其他活動。市場短缺則有明確的價格條件，指在某一價格下，想買的數量超過願意供應的數量。市場供需相等時，資源依然可能稀缺。",
      "經濟行動者可以是個人、家庭、廠商或政府。建立模型前，先指定決策者、控制變數、給定條件與目標。例如家庭可以選擇每月儲蓄額，通常無法單獨決定市場利率。利率在家庭模型中可以視為外生，在分析全體儲蓄與借款的模型中則可能由市場內部決定。",
      "#二、用預算限制描述可行集合",
      "假設只有兩種用途，數量分別為 x 與 y，單價為 pₓ 與 pᵧ，當期可支配資源為 M。不借款，兩種用途皆不可為負，則所有滿足以下限制的組合形成可行集合。",
      "=pₓx ＋ pᵧy ≤ M　　x ≥ 0，y ≥ 0",
      "當資源全部用完時，把 y 移到等號左邊，得到 y ＝ M ÷ pᵧ − (pₓ ÷ pᵧ)x。縱軸截距是全部資源投入 y 的數量，斜率的絕對值是再取得一單位 x 需要少取得多少 y。這個交換比率由相對價格決定，單位是「每單位 x 對應的 y 數量」。",
      "令 M＝1,200，pₓ＝150，pᵧ＝100。兩個截距為 8 和 12。在邊界上多取得兩單位 x，就要放棄三單位 y。若收入增加到 1,500 而價格不變，邊界平行外移。若只有 x 漲到 200，縱軸截距仍為 12，橫軸截距降至 6。前者改變購買能力，後者還改變替代代價。",
      "資源已用完的條件需要理由。只要兩項用途都能增加效益、沒有儲蓄價值且可連續調整，內部剩餘通常可以改善。若現金保留到下期有價值，應加入第三種用途「儲蓄」。若商品只能整件買，則可行點可能散落在邊界內。",
      "#三、機會成本如何決定經濟利潤",
      "一項行動的機會成本是為採取這個行動而放棄的最佳可行替代方案的價值。這裡有兩個關鍵。替代方案本身必須可行，且要以扣除相關成本後的淨利益比較。若兩個替代工作時段重疊，不能把兩份薪資都列為代價。",
      "假設持有一處可出租的工作室，決定是否自行經營。自營收入 12 萬，付現成本 8 萬。若停止自營，場地可取得淨租金 2 萬，業主可以另受僱取得 3 萬。出租和受僱能同時發生，所以替代方案淨收益為 5 萬。",
      "|項目|金額|處理理由",
      "|營收扣付現成本|4 萬|簡化帳面盈餘",
      "|業主時間的替代收益|3 萬|自營將放棄受僱所得",
      "|自有場地替代收益|2 萬|自營將放棄淨租金",
      "|經濟利潤|負 1 萬|自營相對最佳可行替代方案的差額",
      "若受僱必須使用同一間工作室而不能出租，兩筆隱含收益就無法同時實現。計算結果取決於替代方案的組合方式。這項限制也適用於資金，將同一筆錢存款和全額買債是互斥選擇，兩者利息不能重複列入。",
      "#四、個別最適與相互均衡",
      "最適化必須指定資訊及限制。選擇當下的資訊可能不足，所以事後碰到壞結果，不能單憑結果認定原先決策錯誤。若行動者有不同的風險偏好、時間成本或資金限制，即使價格相同，也可能合理地選出不同方案。",
      "當個人結果取決於別人如何行動，就要進一步分析均衡。以下是公共財搭便車問題的簡化支付矩陣。兩人各可出資或不出資。每多一人出資，雙方各得到 3 單位效益，出資者自己付 4。括號先列甲的淨收益，再列乙的淨收益。",
      "|甲的行動|乙出資|乙不出資",
      "|甲出資|(2，2)|(−1，3)",
      "|甲不出資|(3，−1)|(0，0)",
      "固定乙的行動，甲若出資，自己的收益都比不出資少一。乙面對完全相同的誘因。兩人都不出資時，沒有任何一方能靠單獨改變決策獲益，因而構成均衡。然而兩人都出資時，各自收益為二，雙方都比原均衡好。能否透過契約、補貼或共同規則達成這個結果，取決於資訊、執行與協調成本。",
      "#五、從實證命題走向規範判斷",
      "實證命題描述現象或預測可觀察的結果，可能被資料推翻。規範命題涉及應當如何做，需要公平、效率或權利等價值判準。例如「提供補貼會增加出資人數」可用實驗估計。「應該由誰負擔補貼」則還需比較受益者、財源與分配效果。",
      "若每次出資補貼 2 單位，出資者自己的邊際淨收益從 −1 變成 ＋1。假設補貼資金來自與本人選擇無關的固定財源，模型預測兩人都有出資誘因。若改成誰加入就向誰收 2 單位費用，淨誘因又消失。政策評估須把財源規則一併放進模型。",
      "#六、把分析層次接起來",
      "個體經濟學研究個人或市場的選擇，總體經濟學則處理整體產出、物價與失業等變數。個人少消費一千元且收入不變，儲蓄增加一千元。全體同時減少消費時，企業收入和雇用可能調整，原先「收入固定」的條件就需要重新檢驗。",
      "解題時先列誰可以改變哪些選項，再算每個選項的淨收益。若其他人的行動會改變收益，就把相互回應寫出來。最後指出哪些條件可由資料衡量、哪個結果會推翻原先推論。下一講將處理最後一個步驟。"
    ]
  },
  {
    "id": "evidence",
    "terms": [
      "experiment",
      "selection",
      "rate-diff"
    ],
    "refs": [
      "E"
    ],
    "tag": "經濟學講義",
    "title": "經濟學二　模型、資料與因果推論",
    "scope": "《Economics》第 2 章與圖表附錄，PDF 第 55–78 頁。潛在結果記號、標準誤與區間為延伸推導，採自訂樣本。",
    "body": [
      "經濟模型把複雜現象簡化成可以推理的關係。資料讓我們估計關係的大小，並檢查它在何種條件下成立。從觀察到的差異進一步推論政策效果，還需要解決一個核心困難，同一對象在同一時點只能經歷一種處理狀態。",
      "#一、模型必須提出可被推翻的預測",
      "以教育和收入為例，可先假設多一年教育會提高生產力，進而增加未來收入。另一套模型認為學歷主要傳達原有能力的資訊。兩套模型都能預測高學歷群體的所得較高。只觀察兩群薪資不同，還不能區分是哪一種機制。",
      "研究設計應說明觀察單位、樣本來源、比較期間、結果變數及判斷標準。年收入同時受時薪、工作時數與就業月份影響。若課程使受訓者延後就業，第一年收入可能下降，五年後卻上升。選擇不同結果與時間尺度，回答的是不同的問題。",
      "#二、描述資料前，先決定分母",
      "樣本為五筆月收入，單位萬元，分別為 3、3、4、5、25。算術平均數等於總和除以觀察數，為 8。中位數等於排序後中央的觀察值，為 4。若最高值變成 75，平均數升至 18，中位數仍為 4。平均數適合反推群體總量，中位數有助描述分布中央的位置。兩者都不提供低收入戶的完整資訊。",
      "若甲組 20 人平均 8 萬，乙組 80 人平均 4 萬，把兩個平均再平均會得到 6 萬。這是每組權重相同的結果。若研究的是每個人的平均收入，應以人數加權。",
      "=合併平均 ＝ (20 × 8 ＋ 80 × 4) ÷ (20 ＋ 80) ＝ 4.8 萬元",
      "同一原理也適用於報酬率。兩個帳戶分別有一萬與九萬元，期間無資金進出，報酬分別為 20% 與 0%。個別帳戶報酬的平均是 10%，整體資產增加 2,000 元，組合報酬只有 2%。",
      "#三、相關性與因果效果的分解",
      "令 D＝1 表示參與，D＝0 表示未參與。Y(1) 是一個人參與後會得到的結果，Y(0) 是同一個人未參與時會得到的結果。個人因果效果定義為 Y(1) − Y(0)。未觀察到的另一種情況稱為反事實。",
      "觀察資料只能比較參與者與未參與者。把「參與者若沒有參與的平均成果」同時加回再扣掉，可以看清觀察差距的兩個來源。下列 E 表示期望值，直線右側指定比較群體。",
      "=觀察差距 ＝ E[Y(1) ∣ D＝1] − E[Y(0) ∣ D＝0]",
      "=參與者平均效果 ＝ E[Y(1) − Y(0) ∣ D＝1]",
      "=選擇差異 ＝ E[Y(0) ∣ D＝1] − E[Y(0) ∣ D＝0]",
      "第一式等於後兩式相加。若願意參與財務教育者原本就較有儲蓄習慣，選擇差異可能為正。即使課程完全無效，參與者的平均儲蓄仍可能較高。反向因果也可能發生，原本財務壓力大的人更積極尋求協助，使有效課程看起來反而與低儲蓄相關。",
      "#四、隨機分派能解決什麼",
      "先定義合格的觀察對象，再隨機分派是否提供課程邀請。只要分派過程沒有被操弄，潛在結果與分派在設計上獨立，兩組原有差異在重複分派下平均為零。單次試驗仍可能不平衡，尤其是樣本較小時。",
      "|分派|觀察人數|按時完成儲蓄人數|比例",
      "|收到邀請|500|60|12%",
      "|未收到邀請|500|40|8%",
      "兩組差距是 4 個百分點，若以控制組 8% 為基準，相對增幅為 50%。每邀請一千人約多四十人完成，是在相同條件可重現下的點估計。若有人沒有開信，仍保留在原分派組，得出的量是提供邀請的平均效果。改成只看實際開信者，自我選擇就再次進入比較。",
      "#五、估計值還有多大不確定性",
      "在兩組個體相互獨立、結果為二元且樣本足夠的簡化設定下，單組比例的估計變異數約為 p(1−p) ÷ n。兩組獨立，差值的變異數相加，再開平方根得到標準誤。",
      "=SE ≈ √[0.12 × 0.88 ÷ 500 ＋ 0.08 × 0.92 ÷ 500] ≈ 0.0189",
      "=近似 95% 信賴區間 ＝ 0.04 ± 1.96 × 0.0189 ≈ [0.0029，0.0771]",
      "區間約為增加 0.29 至 7.71 個百分點。重複執行同樣抽樣設計時，按此方法建立的區間約有 95% 涵蓋真值。若以班級分派，同班學生結果彼此相關，直接把每名學生當成獨立樣本可能把標準誤算得太小。抽樣誤差也涵蓋不了差別流失或錯誤紀錄造成的偏誤。",
      "#六、自然實驗與圖表的判讀",
      "自然實驗利用制度、門檻或外部事件所造成的近似隨機變化。若補助只給某一日期後出生者，可以比較門檻兩側接近的人。但必須查出生日期是否可被安排、是否另有政策同時生效，以及兩側原有結果趨勢是否可比。可信的局部效果仍須另作論證才能推廣到其他年齡。",
      "讀散布圖時，先確認橫縱軸及單位。若橫軸為教育年數、縱軸為月所得萬元，兩點由 (12，4) 到 (16，5.2)，連線斜率為 0.3 萬元／年。這是兩點間平均變化，尚未識別每多讀一年書所造成的薪資效果。時間序列另要分辨名目與實質、總量與人均，以及縱軸是否從零開始。",
      "#七、把實證結果帶回決策",
      "延續邀請試驗，若每份邀請成本 12 元，完成一次儲蓄的估計社會效益為 400 元，每位受邀者的預期增量效益為 0.04 × 400 ＝ 16 元，扣成本後為 4 元。損益兩平效果為 12 ÷ 400 ＝ 3 個百分點。",
      "估計區間跨過三個百分點，表示即使對效果方向已有一定證據，是否值得大規模推行仍有不確定性。判斷時應分列估計誤差、行為機制、執行成本、推廣對象以及可能的外溢效果。這些條件會決定下一步是追加試驗、調整設計或正式採用。"
    ]
  },
  {
    "id": "optimize",
    "terms": [
      "marginal",
      "opp",
      "timecost",
      "switchpoint"
    ],
    "refs": [
      "E"
    ],
    "tag": "經濟學講義",
    "title": "經濟學三　最適化、時間價值與邊際分析",
    "scope": "《Economics》第 3 章開頭至第 3.2 節，PDF 第 79–84 頁。檔案止於書頁 83。下文的交點、邊際條件與非凸反例是獨立補充，未取得第 3.3 節正文。",
    "body": [
      "最適化的第一步是確定哪些方案在限制下做得到，再用一致的評價標準對它們排序。總量法比較每個方案的完整淨利益。邊際法研究由一個可行方案移到另一個方案所造成的變化。兩者可以得到同一答案，但在離散選項、固定成本與不連續折扣下，必須特別檢查局部比較是否足夠。",
      "#一、把選擇寫成目標函數",
      "令 F 為可行方案集合，B(x) 表示方案 x 帶來的總利益，C(x) 代表其全部相關成本。若能以同一單位衡量，淨利益為 B(x) − C(x)。最佳方案可以有多個，若兩個方案具有相同最高淨利益，單靠目前的目標函數無法替兩者排出先後。",
      "=x* 屬於使 B(x) − C(x) 最大的可行方案",
      "若所有方案的利益相同，最大化淨利益就等於最小化成本。住宅選擇常利用這項簡化，把面積、品質與居住服務固定，只讓租金與通勤時間改變。若品質明顯不同，就需要為品質差異估值，或先訂出不可妥協的最低條件。",
      "#二、時間何時是一筆成本",
      "把每月房租記作 P，每月通勤時間為 T，小時時間價值為 v，其他交通支出為 K。月成本為 P ＋ vT ＋ K。v 的單位是元／小時，T 的單位是小時／月，兩者乘積才可與月租相加。若已在 vT 中計算損失的工資，不能再把同一筆未領薪資加一次。",
      "時薪可以作為時間價值的參考，但需要有把節省的時間轉成受薪工作的機會。若工作時數固定，真正放棄的可能是照顧、睡眠或休閒。此時可用為節省一小時願意支付的金額估計，並用區間檢查結果是否容易翻轉。",
      "#三、總量法與敏感度分析",
      "以下重新設計三個等品質方案。交通直接支出假設相同，故從比較式省略。時間採每月合計，金額均為新台幣。",
      "|方案|月租|通勤小時|v＝100 的總成本|v＝250 的總成本",
      "|甲|18,000|10|19,000|20,500",
      "|乙|15,000|25|17,500|21,250",
      "|丙|13,000|45|17,500|24,250",
      "當 v＝100 時，乙與丙並列。當 v＝250 時，甲最低。若只說「離得越近越好」，等於忽略多付的租金。若只按租金排序，就把通勤時間的價值設成零。兩種選擇都是對模型參數做了額外假設。",
      "#四、直接求出改變選擇的臨界值",
      "比較乙與丙。住乙每月多付兩千元，換得二十小時。令兩者成本相等，15,000 ＋ 25v ＝ 13,000 ＋ 45v，整理得 v＝100。比較甲與乙，每月多付三千元換十五小時，交點為每小時兩百元。",
      "=每節省一小時的代價 ＝ 額外月租 ÷ 每月減少的通勤時數",
      "因此在 v 非負且低於 100 時選丙，介於 100 與 200 時選乙，高於 200 時選甲，端點各有兩個最適解。若直接比較甲與丙，交點是 5,000 ÷ 35 ≈ 142.86。此時兩者成本約 19,429 元，乙只有約 18,571 元。兩條線相交只能證明它們彼此相同，第三條線可能更低。",
      "在圖形上，每個方案是一條截距為租金、斜率為通勤時間的直線。對每個 v 取三條線的最低點就得到最低可行成本。只有落在這條下方包絡線上的交點，才會改變最佳選擇。",
      "#五、邊際條件的由來",
      "對可以逐單位增加的決策 q，定義第 q 單位的邊際利益為 B(q) − B(q−1)，邊際成本為 C(q) − C(q−1)。把兩者相減，恰好得到總淨利益增加多少。這個等式本身不需要連續性或微積分假設。",
      "=Δ淨利益(q) ＝ [B(q) − B(q−1)] − [C(q) − C(q−1)]",
      "若各單位邊際淨利益依序為 200、100、−50、−90，從零單位起累積的淨利益為 0、200、300、250、160。第二單位後開始下降，所以取兩單位。由於邊際淨利益持續下降，首次轉負以後可以停止搜尋。若剛好為零，接受或放棄該單位可能同樣好。",
      "對可微且具有內部解的連續問題，最適點必須使 B′(q)＝C′(q)。若總淨利益為凹函數，這項條件足以辨認全域最大值。若可行範圍有上下限，仍須比較端點。例如預算只允許一單位，即使第二單位邊際淨利益為正，也不能把它列為可行答案。",
      "#六、固定成本與不連續折扣的反例",
      "假設每完成一單位可得到 80 元利益，啟動服務要先付 100 元，每單位另付 30 元，最多能做四單位。選擇零時不付啟動費，正數量時淨利益為 50q − 100。依序得到 0、−50、0、50、100。第一單位虧損，但四單位是最好的選項。",
      "原因在於從零走到一時要付整筆啟動成本，從一到二就不必再付。邊際淨利益由負轉正，破壞先前的單調條件。若啟動費已付且無法退回，現在決定是否多做一單位時，它成為沉沒成本。原來的事前參與問題與事後增量決策必須分開。",
      "#七、檢查限制改變後的代價",
      "回到住宅例，v＝250 時甲成本最低。但若現金月租上限是 16,000 元，甲就不可行，剩下乙與丙應選乙。限制使最低總成本從 20,500 升到 21,250，差 750 元。這是該組離散選項下解除整項限制的最大直接價值。",
      "若上限僅從 16,000 提高到 17,000 元，甲仍然不可行，選擇完全不變。由此可見，放寬限制的效果未必線性。閱讀任何最適化結論，都應能說出目標函數、可行集合、計價單位、參數範圍，以及導致原答案失效的條件。"
    ]
  },
  {
    "id": "guardrails",
    "tag": "退休研究",
    "title": "退休提領的動態決策與報酬順序風險",
    "terms": [
      "sequence",
      "currentwr",
      "freeze",
      "guardcut",
      "guardraise",
      "pmr",
      "purchase",
      "real-spend",
      "joint-standard"
    ],
    "refs": [
      "G",
      "rich-33",
      "rich-34",
      "rich-131"
    ],
    "body": [
      "退休提領的核心問題是如何在不確定的報酬與物價下，選擇一套可以持續執行的消費政策。初始提領率只決定第一年的金額。要判斷這個比率能否維持，還必須指明日後如何調整支出、賣出哪些資產、退休期多長，以及何種生活水準才算成功。",
      "#一、建立時間軸與預算限制",
      "令 Bₜ 代表第 t 年年初、提款前的投資組合市值，Wₜ 為當年從組合提領的金額，Rₜ 為提款後到年底的組合總報酬率，πₜ 為同一年的通膨率。所有金額先用名目值，報酬包括股息與利息。假設在年初一次提款、期間沒有其他資金流入，便有下式。",
      "=Bₜ₊₁ ＝ (Bₜ − Wₜ) × (1 ＋ Rₜ)",
      "本金先減去支出，剩下的部分才參與整年投資。如果試算表先把整筆本金乘上報酬，再於年末扣款，兩種結果會相差 Wₜ × Rₜ。正報酬年會高估年初提款後的餘額，負報酬年則相反。這也是重做研究時首先要對齊的條件。",
      "支出需求與組合提款要分開。若全年必要開銷 80 萬元，另有實收年金 24 萬元，沒有其他收支，組合需支應 56 萬元。以 1,400 萬元期初資產計，初始提領率為 4%。把 80 萬元直接除以 1,400 萬元，等於漏算年金的作用。",
      "#二、為什麼報酬的先後次序會改變結果",
      "考慮兩年，每年年初固定提 W，先後報酬分別為 a 和 b。將上一節的遞迴式展開，第一筆扣除後的本金經歷兩年報酬，第二筆提款只少賺第二年的報酬。",
      "=B₃(a,b) ＝ (B₁ − W)(1＋a)(1＋b) − W(1＋b)",
      "=B₃(a,b) − B₃(b,a) ＝ W(a − b)",
      "沒有提款時，交換兩個報酬的順序不影響乘積。有固定提款時，若先跌後漲，第二筆支出會在本金偏低時消耗較大比例的持有單位，復甦時可參與上漲的部位較少。",
      "|年初資產 100，每年提 5|第一年底|第二年底",
      "|先跌 20%，後漲 25%|95 × 0.8 ＝ 76|71 × 1.25 ＝ 88.75",
      "|先漲 25%，後跌 20%|95 × 1.25 ＝ 118.75|113.75 × 0.8 ＝ 91",
      "兩條路徑在無提款時累積報酬都是零。表中差距為 2.25，也等於 5 × (0.25 ＋ 0.20)。這項推導固定了支出，若改為每年按當時餘額的 5% 領取，期末餘額會包含共同因子 0.95²，兩條路徑的期末資產相同，但第二年的生活費分別變成 3.8 與 5.9375。風險轉移到當期消費。",
      "#三、區分三種提領政策",
      "固定實質金額法先設定首年提款，以後按物價指數調整，目標是讓每年能買到同樣的商品。固定比例法每年重新以 Bₜ 乘上固定比例，資產下跌時金額自動縮小。動態護欄則以上一年實際支出為基準，在特定條件成立時調整。",
      "=w₀ ＝ W₁ ÷ B₁　　候選提款 Aₜ ＝ Wₜ₋₁ × (1＋πₜ₋₁)　　候選率 qₜ ＝ Aₜ ÷ Bₜ",
      "w₀ 是整段規劃的參考值。qₜ 反映今天要從現有資產領出多大比例。分母下降或分子隨通膨提高，都會使 qₜ 上升。若每年先把提款重設為 w₀ × Bₜ，就把用來偵測壓力的訊號消掉了。",
      "#四、從早期規則推導到 2006 年的組合",
      "原始通膨規則 IR 將年度通膨調增限制在 6%，少調的部分以後不補。早期提款規則 WR 在組合負報酬後凍結調升。論文第 5 頁把凍結改為兩條件同時成立，前一年組合總報酬為負，且今年若調升，候選率會高過初始率。這能避免資產充裕時仍因單年虧損而一律凍結。",
      "第 8 頁再說明，加入資本保全規則後，作者在後續組合取消原先的通膨調幅上限。常態仍依通膨調整，並保留修正後的凍結判斷。把原始 6% 上限、逢跌凍結和後期護欄全部疊加，會得到不同的消費政策。",
      "|規則|觸發條件|當年處理",
      "|修正提款 WR|上年總報酬為負且調升後的率高於 w₀|不增加，沿用上年名目金額",
      "|資本保全 CPR|檢查時的率高於 1.2 × w₀，且尚未進入最後 15 年|該筆金額減少 10%",
      "|繁榮 PR|檢查時的率低於 0.8 × w₀|該筆金額增加 10%",
      "上、下界相對於初始率變動兩成。若初始率為 4%，界線分別是 4.8% 與 3.2%，恰等於界線不觸發。觸發時改的是當年的提款金額，調整後金額成為下一年的基礎。最後十五年停用的是資本保全減支規則，不能把這項期限套到所有規則。",
      "#五、逐步驗算相鄰年度",
      "以下用正通膨情境示範一種明確的年度檢查順序。先算候選額，檢查是否凍結，再以凍結後或原候選金額檢查護欄，每項一年處理一次。這是便於核算的課堂實作。論文提供條件與比較表，沒有公開完整模擬程式，臨界情形應標明採用的順序。",
      "第一年年初有 1,500 萬元，提取 60 萬元，w₀ 為 4%。第二年年初剩 1,100 萬元，上年總報酬為負、通膨為 3%，尚餘 39 年。原候選金額為 61.8 萬元，候選率 5.62%，因符合修正凍結條件，先回到 60 萬元。",
      "再以 60 ÷ 1,100 得 5.45%，高於 4.8%，資本保全規則將金額調為 54 萬元。調整後仍有 4.91%，並不在同年反覆下調。若第二年報酬 20%，第三年初餘額為 (1,100 − 54) × 1.20 ＝ 1,255.2 萬元。",
      "若第二年通膨 2%，第三年候選提款為 54 × 1.02 ＝ 55.08 萬元。對應 4.39%，上年報酬為正，落在護欄內，故維持 55.08 萬元。先前凍結與刪減的金額沒有自動補回。若同樣的候選額面對 1,800 萬元資產，候選率 3.06%，才會觸發增加到 60.588 萬元。",
      "#六、資產管理規則決定提款的來源",
      "資產管理規則 PMR 處理的是要賣出哪一類資產。正報酬使某類資產超過目標權重時，超配部位可先轉入現金，供未來提款。原文依序考慮前一年底超配的股票、超配的固定收益、現金、剩餘固定收益，最後才依上年績效處理其餘股票。若現金與固定收益足以支應，對前一年報酬為負的股票部位避免提款。",
      "例如總值 1,000 萬元，某股票類別目標 30%，目前 340 萬且上年上漲，可辨認超配 40 萬元。若此部位已賣出轉為現金，帳面股票就剩 300 萬元。同一筆 40 萬元若又列為待售超配，將高估流動性。實際應用還需列示帳戶限制、交易稅費與交割時間。",
      "#七、如何解讀模擬的成功率與購買力",
      "作者用 1973–2004 年及 1928–2004 年等歷史資料設定不同試驗的報酬與風險參數，以共變異數處理相關性，在對數常態分配假設下產生報酬與通膨。每個情境模擬 14,000 條生命歷程，主要規劃期為 40 年，另比較 30 年。固定年限使每條路徑都面對同樣長的支出責任。",
      "成功率 POS 計算期末至少剩 1 美元的路徑比例。這個定義容許中間多次減支。若只追求 POS，把生活費削減很多也能改善數字，因此還需比較累計實質提款與最後一年實質提款。",
      "=第 t 年實質提款 ＝ Wₜ ÷ (物價指數ₜ ÷ 首年物價指數)",
      "=總購買力維持率 ＝ 各年實質提款合計 ÷ (年數 × 首年提款)",
      "若首年 5 萬、連續四十年完整保值，基準為 200 萬。某成功路徑累計實質提款 160 萬，維持率為 80%。即使最後一年恢復到首年購買力，先前少消費的部分仍存在。研究以成功路徑的中位數摘要購買力，不能讀成每戶的最低保障。",
      "#八、讀表 6，辨識結果成立的條件",
      "下表選取 PDF 第 12 頁的四十年試驗。資產配置依序為股票、固定收益與現金。前兩列使用單一股票指數，後兩列採多類別股票，均使用後期四項規則。",
      "|股票模型與配置|研究標準|初始率|成功率|總購買力／末年購買力",
      "|單一 65／25／10|99%|5.2%|99%|102%／114%",
      "|單一 65／25／10|95%|5.7%|97%|95%／98%",
      "|多類 65／25／10|95%|5.5%|99%|96%／98%",
      "|多類 80／10／10|95%|6.2%|95%|96%／96%",
      "第二列清楚說明標準與觀測值的差異。標準定在 95%，實際模擬成功率 97%，總購買力中位數 95%。表中該列還有平均四次減支、九次凍結、八次加支。它沒有承諾每年保有首年購買力的 95%，也沒有表示把 5.7% 當固定實質提款就能得到同樣結果。",
      "#九、模型限制與政策選擇",
      "模擬次數增加能降低抽樣誤差，卻無法消除報酬分配、相關性與未來制度改變造成的模型風險。對支出缺乏彈性的家庭，應另算每年最低支出不足額、連續減支年數與最長現金缺口。若必要支出每年 58 萬，沒有其他收入，第五節第二年雖仍有大量資產，生活預算已短缺 4 萬。",
      "最後區分政策和預測。提高初始金額，代表接受某些路徑日後必須少領。是否願意承擔這種調整，是偏好與負債結構的問題。評估一個提領率時，至少同時報告提款時點、期間、資產配置、凍結條件、減支範圍及成功指標，數字才有比較意義。"
    ],
    "scope": "Guyton 與 Klinger（2006）｜PDF 第 2–5 頁的模型與修正規則、第 7–8 頁的護欄、第 11–13 頁的表 5–7。下文算例另設，表 6 僅摘錄指定列。"
  },
  {
    "id": "lifecycle",
    "tag": "退休研究",
    "title": "生命週期資產配置、家庭效用與長期風險",
    "terms": [
      "bootstrap",
      "glide",
      "world",
      "bills",
      "equiv",
      "tail",
      "variance-ratio",
      "equivalent-consumption"
    ],
    "refs": [
      "L",
      "rich-359",
      "rich-32"
    ],
    "body": [
      "生命週期投資研究關心一個跨期選擇問題。工作期間不斷投入的儲蓄，在退休後轉成消費，最後可能留下遺產。比較配置政策時，必須同時衡量退休時的財富、退休期間的支出、資產提前耗盡的機率，以及承受損失的能力。這些指標可能對同一策略給出不同排名。",
      "#一、定義可選的投資政策",
      "研究以美國退休制度下的家庭作為決策單位。代表性目標日期基金 TDF 依年齡調整股債比重，通常接近退休時降低股票權重。對照組還有全短票、全本國股票，以及 60% 本國股票加 40% 債券的平衡組合。最後一組的股票部位不含國際股票，解讀比較時必須保留這項差異。",
      "四類資產依序為本國股票、國際股票、本國政府債券及政府短票。令 wᵢ 為第 i 類的權重，Rᵢ 為同月以本國購買力衡量的實質報酬率。基準模型不放空、不舉債，不能把一筆本金同時投入兩次。",
      "=Rₚ ＝ Σᵢ wᵢRᵢ　　Σᵢ wᵢ ＝ 1　　每個 wᵢ ≥ 0",
      "固定權重問題要找一組各年齡都用的比例。年齡條件問題允許每個年齡有自己的權重，形成一條配置路徑。這是兩個不同的可行集合。即使兩者的股票占比都很高，也不能把前者的比例填入後者的退休年度。",
      "#二、工作期儲蓄與退休期提款的預算式",
      "基準家庭由兩位同齡成人組成，從 25 歲開始，65 歲退休，工作期共 480 個月。初始退休資產為零。符合條件的勞動所得按 10% 儲蓄，非就業期間不投入。個人年度收入低於以 2022 年美元計的 15,000 元時，模型也假設該年度不提撥。收入與工作中斷會影響可投資的本金。",
      "以實質金額表示，Wₜ 是本月餘額，S 是工作期儲蓄，D 是退休提款，Wᵣ 是退休當下的財富。將原文式 (7) 與 (8) 用兩段時間軸表示，可看出一個常被忽略的現金流時點差異。",
      "=工作期　Wₜ₊₁ ＝ Wₜ × (1＋Rₚ) ＋ Sₜ₊₁",
      "=退休期　Dₜ₊₁ ＝ min(Wₜ，0.04 × Wᵣ ÷ 12)　　Wₜ₊₁ ＝ (Wₜ − Dₜ₊₁) × (1＋Rₚ)",
      "工作期新增儲蓄在本期報酬之後加入。退休期則先提取，再讓餘額參與報酬。提款基準是退休時的財富，金額已用實質單位表示。若帳本使用名目金額，才需要另外依物價指數調整。再對實質金額加一次通膨會重複補償。",
      "以退休財富 1,200 萬元示範，每月目標為 4 萬元。若資產下跌到 900 萬元，仍每月領 4 萬元，對應現有本金的年化提領率為 5.33%。若改為每月提取當期餘額的 4% 除以十二，當下只領 3 萬元。後者少賣資產，代價是當月消費來源減少一萬元。",
      "#三、用效用函數比較不同規模的家庭與不同風險",
      "研究把退休消費與遺產放進同一個目標。依式 (9)，每月消費以提款加美國社會安全給付為基礎，並與模型設定的補充保障水準取高。因此金融資產歸零後，家庭仍可能有消費。退休前消費沒有納入基準目標函數，這點在比較儲蓄率時很重要。",
      "令 H 為當月仍在世的家庭人數，C 為家庭實質消費。用 C ÷ √H 代表等值消費，反映兩人可以合用住房等支出。若雙人戶每月花 6 萬元，等值約為 42,426 元。單人戶要維持相同的模型生活水準，約需 42,426 元，不能直接把六萬元除以二。",
      "=u(x) ＝ x^(1−γ) ÷ (1−γ)　　u′(x) ＝ x^(−γ)",
      "式中 γ 是相對風險趨避係數，基準取 3.84。對正消費而言，邊際效用為正且遞減。若消費從 x 降到 x 的一半，邊際效用放大為 2^3.84，約 14.3 倍。因此低消費狀態增加一元的價值，可能遠高於富裕狀態再多一元。這也是直接比較平均期末資產會漏掉的偏好。",
      "=家庭目標 ＝ E［Σ退休各月 u(Cₜ ÷ √Hₜ) ＋ θ × u(B＋k)］",
      "上式採基準折現因子 1。B 為最後一人死亡時的實質遺產，θ 控制遺產的相對重要性，k 使零遺產附近的邊際效用有限。原文使用 θ＝2,360、k＝49 萬美元。改變是否重視遺產、是否需要終身穩定消費，評估結果就可能改變。",
      "#四、如何把歷史報酬轉成模擬生命歷程",
      "資料涵蓋 1890–2023 年間 39 個已開發國家的可得月份，各國起訖不同。國際股票以本國以外市場按市值加權，先轉成本國貨幣，再依本國通膨換為實質報酬。對本國投資人而言，國際股票的結果同時反映外國股價與匯率變化。",
      "逐月獨立抽樣會把連續數年的高通膨與復甦拆散。研究採平穩區塊自助法，隨機抽到一個國家及起始月後，沿同一國家往後取連續月份。區塊長度服從幾何分配，平均 120 個月，並非每段恰好十年。區塊內每月一次取出四類資產的整組報酬，保留同時期的共同波動。",
      "例如同一月份本國股票、海外股票、債券與短票實質報酬為 −12%、−8%、−4%、−1%。若各自獨立抽月份，可能錯配到另一年月的債券大漲，誇大原本並不存在的避險效果。區塊法仍會在接合處切斷部分關聯，也無法自動生成歷史上從未出現的制度。",
      "模擬再結合勞動收入、非就業與兩人各自的壽命。每一條路徑都先累積、再提款，直到最後一人死亡。作者以網格搜尋反覆更新各年齡權重，評估某個年齡時暫時固定其他年齡的配置。這是給定數值搜尋範圍的近似解。表 III 的比較使用一百萬條模擬路徑。",
      "#五、為何長天期債券的短期低波動不保證長期購買力",
      "令 r 為一期實質對數報酬，h 為相同單位的期數。變異數比率比較多期累計報酬的變異數與「各期不相關」時的基準。若各期分配穩定，累計變異數等於各期變異數加上各期間共變異數的兩倍總和。",
      "=VR(h) ＝ Var(r₁＋…＋rₕ) ÷ [h × Var(r₁)]",
      "若相鄰各期報酬常同方向偏離平均，正共變異數會把比率推高。若有均值回歸，負共變異數可能使比率低於一。此比率衡量相對於線性外推的變化，不能單靠它判斷兩種資產的絕對風險大小。",
      "|表 I 的衡量方式|政府債券|國際股票",
      "|年化實質報酬標準差|9.51%|23.26%",
      "|30 年變異數比率|2.30|0.75",
      "|與本國股票的月報酬相關|0.21|0.33",
      "|與本國股票的 30 年報酬相關|0.45|0.34",
      "|與 30 年累計通膨的相關|−0.78|−0.01",
      "表 I 的長期統計採重抽樣估計，該表排除德國 1923 年資料。債券短期標準差較低，但長期實質報酬與通膨呈明顯負相關。名目債券的固定現金流在物價意外持續上漲時購買力下降。這個結果不能直接外推到所有抗通膨債券，或用來否定以短債配合下一期確定負債的做法。",
      "#六、固定權重與年齡路徑的解",
      "表 VII 的固定權重基準解為本國股 33%、國際股 67%。圖 3 的年齡條件解在 65 歲時為本國股 26%、國際股 47%、政府債券 0%、短票 27%。到 68 歲，股票又超過九成。短票集中在固定實質提款剛開始的階段，這段配置對應前文推導的報酬順序風險。",
      "圖 4 改採隨當時餘額變動的提款。在該設定下，年齡策略不再配置固定收益。其經濟含義是，當消費本身能隨市場調整，預先保留流動資產以維持固定提款的需求下降。若有無法縮減的長照或租金支出，這項彈性就不能直接假設存在。",
      "#七、等效儲蓄率的反推",
      "令 V(策略，儲蓄率) 為模擬得到的期望效用。先固定年齡最適策略儲蓄率 10%，再調整替代策略的儲蓄率 s，尋找使下式成立的值。這是一個反推投入需求的問題。",
      "=V(替代策略，s) ＝ V(年齡最適策略，10%)",
      "|表 III 的替代策略|等效儲蓄率|較 10% 多出的百分點",
      "|全短票|56.71%|46.71",
      "|全本國股|16.42%|6.42",
      "|六成國內股、四成債|19.44%|9.44",
      "|代表性目標日期基金|16.27%|6.27",
      "因此目標日期基金的相對儲蓄增幅為 (16.27 − 10) ÷ 10 ＝ 62.7%。若合格年所得一百萬元，對應每年多存 62,700 元。這是把未來效用拉到一樣時需要增加的投入，不能解讀為年化超額報酬。模型沒有把多存錢造成的退休前消費犧牲納入同一效用比較。",
      "#八、平均、分位數與耗盡機率回答不同問題",
      "|表 IV、表 V 與圖 5|年齡最適策略|代表性 TDF",
      "|退休財富中位數，2022 年美元|74 萬|55 萬",
      "|所得替代率中位數|1.05|0.90",
      "|最後一人死亡前資產耗盡機率|6.7%|19.7%",
      "|退休期最大實質回撤的平均|47%|40%",
      "|退休期最大實質回撤的第 95 百分位|73%|89%",
      "所得替代率以退休期平均每月消費除以 25–64 歲平均每月家庭所得。研究的 TDF 平均替代率為 1.03，但約 62% 家庭低於一，右側少數高值足以拉高平均。耗盡機率則計算最後一人死亡前退休金融資產降至零的比例。兩者的分子、分母與時間範圍都不同。",
      "回撤以實質累積報酬相對先前高點的最大下跌衡量，退休期的前高可以出現在工作期。先在每條路徑找最深跌幅，再跨路徑取平均或分位數。年齡策略平均跌得較深，但第 95 百分位跌幅較小。若一千萬元購買力減少 73%，只剩二百七十萬元，回到原高點要上漲約 270%。較有利的相對排名仍可能伴隨很難承受的絕對金額。",
      "#九、穩健性、可移植性與結論邊界",
      "表 VII 將平均區塊改為 60 或 240 個月，固定權重解仍為 33／67。排除美國樣本後則改為 45／55。作者也指出，在相同固定權重比較下，本國股票占 11% 至 55%、其餘全為國際股票的方案，等效儲蓄率都低於 10.5%。這表示最適點附近有相當寬的近似選擇。",
      "套用到台灣前，應重建勞保與勞退的現金流、台幣負債、房屋占家庭資產比重、工作與本地產業的相關性、跨境稅費及遇到深跌能否照計畫生活。若全球基金已含本國股票，還要穿透持股計算實際曝險。模型支持進一步檢驗國際分散及長期實質風險，無法單憑表 VII 指定每個人應持有多少台股。"
    ],
    "scope": "Anarkulova、Cederburg 與 O’Doherty，2025 年 7 月 10 日稿｜PDF 第 9–12 頁資料、第 13–19 頁模型與式 (1)–(9)、第 20–33 頁結果、第 43–50 頁表 I–VII。數值摘自該版本，推導與換算為課堂說明。"
  },
  {
    "id": "pricing",
    "tag": "個體經濟",
    "title": "需求價格彈性、邊際貢獻與定價決策",
    "terms": [
      "opp",
      "experiment",
      "marginal",
      "eq",
      "elastic",
      "utility",
      "shutdown",
      "surplus"
    ],
    "refs": [
      "X"
    ],
    "body": [
      "需求價格彈性衡量在所得、偏好與替代品價格等條件固定時，價格改變 1% 所引起的需求量百分比變化。沿同一條需求曲線降價，若彈性絕對值大於一，數量增幅足以推升營收。利潤還要扣除新增產量帶來的成本。",
      "#彈性與利潤的連結",
      "=總利潤 Π ＝ (單價 P − 單位變動成本 c) × 銷量 Q − 固定成本 F",
      "比較兩種價格時，若單位變動成本與固定成本不變，令兩邊利潤相等，即得新銷量至少要達舊銷量的 (P舊−c) ÷ (P新−c) 倍。若新單價已低於單位變動成本，增加銷量只會擴大損失。",
      "#算例條件",
      "設單價由 100 元降到 90 元，日銷量從 100 杯變成 120 杯。以下分開估計彈性、檢查利潤，最後處理價格變動是否為銷量變動的原因。",
      "#先看客人怎麼變，再看每杯留下多少",
      "以兩端平均為基準，銷量增加 20 ÷ 110，約 18.2%；價格下降 10 ÷ 95，約 10.5%。需求弧彈性絕對值約 1.73。若變化全來自價格，降價後營收增加很合理。",
      "但每杯豆子、鮮奶和杯子共花 50 元。原先一天可留下 50 × 100＝5,000 元付房租和薪水，促銷後只剩 40 × 120＝4,800 元。要打平原先的貢獻，至少得賣出 125 杯。若第 121 杯起就要多請一名工讀生，門檻還會提高。",
      "#那二十杯真的是降價換來的嗎？",
      "促銷週剛好有展覽，附近另一家店也在整修。需要辨識的反事實是同樣有展覽、競爭對手也沒開門時，維持原價能賣多少。這個沒發生的情境就是反事實。",
      "若有會員系統，可以在同一天隨機發送優惠券給一半合格會員，比較兩組每位會員帶來的平均貢獻，沒來的人也算進去。只比較拿券來買的人，會選到原本就比較常喝咖啡的那群人。",
      "#最後才問要不要繼續開店",
      "假設每日還得支付 4,900 元短期無法退掉的租金。促銷當天虧 100 元，關門卻要虧 4,900 元。短期繼續營業仍有理由，續租時則要把可避免的租金、老闆自己可賺的薪資與店面的其他用途一起算回來。促銷、今天開不開門、明年續不續租，是三個不同期限的問題。",
      "#要多賣幾杯才能讓降價成立",
      "原本每杯留下 50 元，每天一百杯共五千元。降價後每杯只剩 40 元，因此至少得賣 125 杯才能回到原來的五千元。若為了趕尖峰要另外請人，每天多付 400 元，門檻升到 135 杯。這個最低銷量可以先寫進促銷計畫。",
      "再到吧檯計時。假設現有設備一天最多做 130 杯，即使門口排滿人，新增人手的方案仍可能無法達標。可改在離峰發優惠券，並分開觀察原價客是否跟著改到便宜時段。若只是原本的客人換時段消費，促銷時段的漂亮數字就會高估整天增加的利潤。"
    ]
  },
  {
    "id": "policy",
    "tag": "市場制度",
    "title": "比較利益、外部性與公共財供給",
    "terms": [
      "trade",
      "external",
      "public",
      "incidence",
      "labor",
      "monopoly",
      "nash",
      "oligopoly"
    ],
    "refs": [
      "X"
    ],
    "body": [
      "交換的利益取決於相對機會成本。市場價格要能引導資源有效配置，還需要讓決策者面對行動造成的完整成本與利益。若交易的影響落在契約以外的人身上，個別最適的產量就可能偏離社會最適。",
      "#由生產可能邊界導出交換比率",
      "=增加一單位甲的機會成本 ＝ 為此減少的乙數量 ÷ 增加的甲數量",
      "若兩地的邊界是直線，兩地生產甲的機會成本固定且不同。交換比率落在兩個成本之間時，各方都能以低於自行生產的代價取得對方商品。加入運費或污染成本後，應以扣除這些成本的交換比率再判斷。",
      "#算例條件",
      "假設麵包店每日可製造 60 個麵包或 20 盒餅乾，工坊可製造 24 個麵包或 12 盒餅乾，兩者都能線性調整產量。",
      "#比一比各自要放棄什麼",
      "麵包店做一盒餅乾要放棄三個麵包，工坊只要放棄兩個。若工坊拿兩盒餅乾換五個麵包，它少做四個麵包卻換到五個；麵包店原本得少做六個，現在只要交出五個。省下的這兩個麵包就是分工的好處。若運送途中剛好損耗兩個，利益也會消失。",
      "#把沒坐上談判桌的人算進來",
      "夜間加開烤爐，每批能多收 900 元，原料和人力多花 800 元，居民卻因噪音負擔相當於 150 元的損害。店家多賺 100 元，整條街反而少了 50 元的淨利益。若能花 60 元消除噪音，這筆改善就值得談。",
      "街區消防警報則有相反問題。住戶都能聽見，很難只讓付費的人受益。若每戶都等別人出錢，總價值高於成本的設備也可能裝不起來。此時要加總住戶對同一套設備的願付金額。",
      "#規則改變後，店家會怎麼做？",
      "假設政府改收每批污染費。實際由誰負擔，要看消費者能否輕易改買別家，也要看店家能否轉做其他生意。即使收據由店家開立，價格仍可能上升。",
      "若市場只剩兩家店，先把對方維持原價與降價兩種情況分開，問自己各自會怎麼定價。當雙方都沒有單獨改變決策的誘因時，就找到一個均衡。兩店同時打折仍可能都比以前少賺，這也說明為什麼觀察到的均衡未必讓所有人最滿意。",
      "#夜間生產的成本由誰回報",
      "居民說烤爐很吵，店家則說晚班能增加收入。假設多烤一批的私人淨收益為 300 元，附近六戶各願意出 60 元換一晚安靜，合計損害估值 360 元。若這些估值可靠，最後一批讓街區整體少了 60 元價值。若裝隔音設備每晚攤提成本 150 元就能消除影響，店家與居民反而有機會一起受益。",
      "實際協商還有成本。誰確認噪音來自哪間店、房客搬走後協議是否繼續、哪個時段量測才公平？試行一個月可同時記錄訂單、量測值與住戶回報，並保留沒有開爐的相近夜晚當比較。若只看抱怨件數，還得考慮住戶是否知道如何申訴。"
    ]
  },
  {
    "id": "risk",
    "tag": "風險與資訊",
    "title": "折現、風險溢酬與資訊不對稱",
    "terms": [
      "discount",
      "riskpremium",
      "adverse",
      "auction",
      "social"
    ],
    "refs": [
      "X"
    ],
    "body": [
      "不確定的交易要回答三個問題。何時付款決定折現，可能結果及其機率決定期望值，風險由誰承擔及誰掌握資訊則影響成交與契約形式。將三者混在同一個折扣率裡，容易把同一風險扣掉兩次。",
      "#確定等值與風險溢酬",
      "=確定等值 CE 滿足 u(CE) ＝ Σ pᵢu(xᵢ)　　風險溢酬 ＝ E[X] − CE",
      "xᵢ 是各狀態的最終財富，pᵢ 是其機率。效用函數遞增且凹時，確定等值通常小於期望財富。願意為消除損失風險支付的保費因此可以高於平均損失。",
      "#算例條件",
      "設立即付款 30 萬，或一年後付 31.5 萬。折現率為 5% 時，31.5 ÷ 1.05＝30 萬，兩項付款現值相同。以下再加入車況與維修風險。",
      "#車況也有一個價格",
      "假設維修費有一成機率為 8 萬元，其餘情況為零。忽略折現，期望損失為 0.1 × 80,000 ＝ 8,000 元。若買方對完整保固的最高願付價格為 11,000 元，將其減去期望損失，得到風險溢酬 3,000 元。",
      "保固公司還要多想一步。最清楚車況的車主若更容易買保固，實際客群的故障率可能高於一成。這是逆選擇。簽約後若車主因為有保固就不再保養，則是道德風險。檢查車況和要求保養紀錄分別處理不同問題。",
      "#得標時，別忘了問其他人為何沒有出更高",
      "若車子只買來自用，每個人知道自己願付多少，在標準密封第二價格拍賣中，得標者支付次高價。當對手最高出價低於自己的價值時，壓低出價可能錯失有利交易。反過來，報價高於自己的價值，可能在對手出價也超過自己價值時得標而虧損。因此按自己的價值出價是弱優勢策略。但若大家都準備轉賣，車子的未來成交價對所有人相同，大家卻只能各自估計。最高估價的人最容易得標，也最可能過度樂觀。",
      "私下議價時，賣方還能拒絕自認不公平的分配。即使買方精確算出了維修現值，也要估對方願意接受的機率。把時間、風險、資訊與談判拆開，才看得出價差究竟來自哪裡。",
      "#一張檢驗報告值得多少",
      "假設同款車有兩成機會藏著需花八萬元修理的問題，其他狀況都一樣。沒有檢驗前，平均可能損失 16,000 元。若檢驗能抓出四分之三的問題，且抓到就可無成本改買同價好車，平均可避開 12,000 元損失。檢驗費三千元時，這個簡化模型的淨效益為九千元。",
      "再鬆開一個假設。如果鑑定後訂金不能退，或檢驗只告訴你有異常卻不說維修範圍，資訊的用途就縮小了。簽約前先確認能否帶去第三方檢驗、何種結果可退訂、里程與泡水紀錄是否列為書面保證。資訊價值取決於知道後還能改變什麼。"
    ]
  },
  {
    "id": "growth",
    "tag": "總體經濟",
    "title": "附加價值、實質所得與物價衡量",
    "terms": [
      "valueadded",
      "productivity",
      "capital",
      "institutions",
      "flows",
      "bank",
      "money",
      "gap",
      "stabilizer",
      "savings",
      "realfx"
    ],
    "refs": [
      "X"
    ],
    "body": [
      "國內生產毛額衡量一段期間內境內生產的最終商品與服務價值。生產面用附加價值避免中間投入重複計算，支出面從最終需求扣除進口。兩種方法對同一經濟活動應得到一致的結果。",
      "#名目與實質的分解",
      "=名目產值 ＝ 價格指數 × 實質產量　　實質成長率 ＝ (1＋名目成長率) ÷ (1＋價格漲幅) − 1",
      "價格指數在基期設為一。若實質總產出成長 3%、人口增加 2%，人均實質產出只成長約 0.98%。人均值仍未交代所得分配、家庭消費結構和閒暇時間。以下由出口生產追到家庭購買力。",
      "#訂單金額裡有多少是在本地創造？",
      "工廠用 70 萬元的進口零件做出一批賣 100 萬元的成品，若沒有其他中間投入，本地附加價值只有 30 萬元。下一批出口額變成 110 萬元，進口零件也變成 80 萬元，本地新增價值仍是 30 萬元。若物價還上漲，這筆錢能買到的東西甚至更少。",
      "再把本地產出除以總工時。工廠換機器後，即使員工工時下降也可能維持產量。對企業是效率提升，對靠加班費付房租的家庭卻是收入減少。新機器還要先抵銷舊設備的折耗，才會真正增加生產能力。",
      "#看得到產出，也要看得到誰在找工作",
      "假設每月有 20 人離職、20 人找到工作，失業人數不變。若換成每月只有兩人離職、兩人找到工作，表面失業率一樣，正在失業的人卻可能等更久。所得稅減少和既有失業給付能緩衝收入下降，但很難完整補上原薪資。",
      "#匯率和物價怎麼走進家裡？",
      "本幣貶值會提高進口原料的本幣成本，零售商可能漲價，也可能先犧牲毛利。比較國內外購買力還要把兩地物價放進同一個算式。若銀行同時收緊授信，想借錢撐過淡季的公司又面臨額外壓力。",
      "因此讀到出口創高，先問是價格漲還是數量增，再看本地增加多少價值、每小時產出與實領工資各怎麼動。最後才回到自己的帳本，把收入與經常購買的那一籃商品一起比較。",
      "#用家庭自己的權重重算物價",
      "假設家庭月支出五萬元，其中房租兩萬、食物一萬五、交通五千、其餘一萬。若四類價格依序上漲 5%、4%、下降 2% 和持平，維持同樣數量要多付 1,000＋600－100＝1,500 元，家庭物價漲幅為 3%。若薪資只增加 2%，即使名目收入增加，能買的東西仍略少。",
      "再分清調價和換了商品。若今年改住離公司更近的大房子，租金提高包含住宅品質變化，不能全部歸因於通膨。實作時先挑三項規格容易固定的經常性支出，記錄單位、數量和單價，再把購買更多與單價上漲各自加總。這能解釋個人感受為何不同於全國平均。"
    ]
  },
  {
    "id": "closing",
    "tag": "初級會計",
    "title": "權責發生制、調整分錄與期末結帳",
    "terms": [
      "links",
      "posting",
      "defer",
      "prepaid",
      "accrued",
      "close"
    ],
    "refs": [
      "A"
    ],
    "body": [
      "收入認列依履約進度，費用認列依資源耗用或義務發生的期間。現金收到或支付的時間可能提前或落後，因此資產負債表需要保存尚未履約、尚未耗用或尚未收付的餘額。",
      "#從資產負債表推回當期收入",
      "=期末合約負債 ＝ 期初合約負債 ＋ 新增預收 − 已履約轉收入 − 未履約退款",
      "收款時同時增加現金與負債，權益尚未改變。提供服務後，負債減少且收入增加，權益才透過本期損益增加。年末結帳會歸零收入與費用，尚未履約的負債仍留到下期。",
      "#算例條件",
      "設十二月一日預收十二個月學費 24,000 元，按月等量提供課程，第一個月即十二月。",
      "#把第一天的收款拆成兩件事",
      "教室拿到現金，也答應在未來提供課程。收到錢當天，日記簿借記現金 24,000、貸記合約負債 24,000。過帳後，分類帳能分別回答手上有多少錢、還欠學生多少服務。",
      "到了十二月底，第一個月的課上完了。借記合約負債 2,000、貸記學費收入 2,000，剩下 22,000 元仍是未完成的承諾。若學生另買了一把吉他，交付樂器與提供課程的時間不同，就要先分攤價款再分別認列。",
      "#老師還沒領到的薪水，也算這個月的費用",
      "業者開業時另付了一年保費 6,000 元，當時全記預付保險費。本月耗用 500 元，所以預付資產剩 5,500 元。代課老師已教完十二月的課，下個月才領 900 元，月底還須借記薪資費用、貸記應付薪資各 900 元。",
      "暫時忽略其他交易與稅，十二月賺了 2,000－500－900＝600 元。現金卻淨增 18,000 元。兩個數字都對，一個記已完成的服務和耗用的資源，一個記實際收付款。",
      "#結帳前再核一次",
      "現金 18,000 加預付保險費 5,500，資產合計 23,500。未履約學費 22,000 加應付薪資 900，負債合計 22,900。兩者相差 600，正好是本期留下的權益。",
      "下一期的收入與費用從零開始，合約負債和應付薪資仍在。若一月付款時再認一次十二月薪資，就會重複扣費用。先翻開上個月的分類帳，可以少走這一步冤枉路。",
      "#隔年一月退課會動到去年嗎",
      "假設一月也已完整上完，二月一日起學生因搬家退課，契約允許未上部分全額退回。十二月和一月各已認列兩千元收入，原先兩萬四的收款中還有兩萬元是尚未履約的負債。退款時借記預收學費兩萬，貸記現金兩萬，已提供課程的收入不必因這次退款全部沖回。",
      "若學生其實從十二月就停課，教室早已同意退款，卻到二月才登記，應回頭核對年底已存在的義務。每月讓櫃檯按學生列出期初預收、本月收款、已上課金額、退款和期末未履約金額，逐人加總與總帳核對。這張明細也能提醒經營者哪些現金仍可能要退還。"
    ]
  },
  {
    "id": "inventory",
    "tag": "初級會計",
    "title": "存貨控制權、盤點截止與成本流動",
    "terms": [
      "control",
      "recon",
      "discounts",
      "writeoff",
      "cutoff",
      "periodic",
      "moving"
    ],
    "refs": [
      "A"
    ],
    "body": [
      "盤點確認實物數量，截止測試確認交易屬於哪一期，成本流動假設決定每單位帶走多少成本。三項程序分別回答數量、歸屬和金額，任何一項出錯都可能同時影響本期和下一期毛利。",
      "#由可供銷售商品成本推導銷貨成本",
      "=期初存貨 ＋ 淨進貨 ＝ 銷貨成本 ＋ 期末存貨",
      "在沒有其他損失與調整的簡化情形下，期末存貨高估一萬元，使當期銷貨成本低估一萬元，稅前利益高估一萬元。若下一年底盤點正確，錯誤又透過高估的期初存貨使次期利益降低。",
      "#算例條件",
      "設教材帳載一百箱，倉庫實點九十箱。先調整寄售及在途商品，再判斷短少金額。",
      "#先問貨是誰的，再問貨在哪裡",
      "倉庫裡有五箱是出版社寄售，不能列入教室存貨。另外，有十二箱已經交運，合約約定在起運點移轉控制；還有三箱自有教材寄放在合作教室。調整後是 90－5＋12＋3＝100 箱。這次完全沒有短少。",
      "若那十二箱改成送達才移轉控制，年底便只能列八十八箱。此時還要核對進貨與應付帳款是否也提前入帳。若兩邊一起多記，對毛利的影響會和單純盤點多算不同。",
      "#同樣一箱，成本也可能不同",
      "假設期初十箱各 200 元，先賣六箱，再進六箱各 300 元。永續移動平均下，手上四箱成本 800，加新貨 1,800，現在十箱每箱 260 元。先前賣掉的六箱已按 200 元結轉，不能再拿回來平均。",
      "若只在期末盤一次，期間可供銷售成本減掉期末存貨，就得到銷貨成本。單獨漏算一箱 260 元的期末存貨，當期毛利會少 260 元，下一期期初也跟著少。",
      "#把同一個方法用回現金與應收帳款",
      "銀行還沒兌付的支票，可能公司早已入帳。客戶欠款減少，也可能只是沖掉呆帳。每次對帳先列出雙方各自已記、尚未記的項目，再決定哪邊需要分錄。把時間差、所有權與真正損失分清楚，比急著讓兩個數字一樣更重要。",
      "#下一次盤點如何找到差異的來源",
      "把盤點日最後一張入庫單和出庫單編號記在盤點表上。清點人不要先看到帳面應有數量，另一人再從貨架抽樣追到清單，並從清單反過來找到實物。前一個方向容易發現漏列，後一個方向容易發現虛列。供應商寄售的貨另貼標籤。",
      "假設十箱差異中，四箱是已正確出貨卻漏做出庫分錄，三箱在外部倉庫有獨立確認，另三箱無法交代。若每箱帳面成本 800 元，先補登 3,200 元銷貨成本，異地那批仍是存貨，最後待查差異為 2,400 元。把八千元全認盤損會同時扭曲毛利與資產。"
    ]
  },
  {
    "id": "financing",
    "tag": "初級會計",
    "title": "資產取得成本、折舊與債務及權益籌資",
    "terms": [
      "basket",
      "dispose",
      "deplete",
      "warranty",
      "note",
      "bondpv",
      "retirebond",
      "treasury",
      "preferred"
    ],
    "refs": [
      "A"
    ],
    "body": [
      "資產取得決定未來能提供多少服務與如何分攤成本，籌資決定誰能優先取得現金流及承擔剩餘風險。同一筆設備由借款或發股支付，其使用年限不因還款期不同而改變。",
      "#一攬子購買的成本分攤",
      "=個別資產成本 ＝ 共同成交總額 × 個別公允價值 ÷ 各項公允價值總和",
      "按相對公允價值分配使分錄總額等於實付對價。一般使用年限不確定的土地不提折舊，可使用年限有限的建物則按耐用期間分攤，所以任意把對價移到土地會高估以後的會計利益。",
      "#算例條件",
      "假設單純購買土地與建物，總價 900 萬元，個別公允價值依序為 600 萬及 400 萬元。",
      "#今天怎麼分，會改變未來幾年的費用",
      "按六比四分攤，土地記 540 萬，建物記 360 萬。假設建物殘值 60 萬、可用三十年，直線折舊每年 10 萬。一般土地沒有確定使用年限，不和建物一起折舊。五年後若只把建物以 330 萬元出售，未減損下帳面剩 310 萬，處分利益就是 20 萬元。",
      "#借款時，收到的錢可能比面額少",
      "用一筆小型假設債券看資金成本。公司承諾兩年後還 100 萬元，每年付息 5 萬元；市場要求年報酬 10%。投資人今天只願付約 91.32 萬元，因為第一年的 5 萬和第二年的 105 萬都要折現。",
      "首年利息費用約 9.13 萬元，付出去的利息只有 5 萬元，差額約 4.13 萬元增加負債帳面額。若打算提前買回，就得拿當天的帳面額與實際清償價格比較。",
      "#發股能減少還款壓力，也會改變分配方式",
      "若改發普通股，通常沒有固定還本日，原股東的持股比例卻可能下降。若發累積特別股，還得先看過去有沒有積欠的優先股利。日後買回自家股票，帳上減少的是權益，不能把庫藏股列成另一項投資。",
      "把兩個方案並排時，列出每年最少要付的現金，再算每股能分到的盈餘。收入不穩時，這兩張表往往比單看票面利率更有用。",
      "#用同一個壞年比較兩種籌資",
      "假設需要再籌 300 萬元，貸款年息 4%，第一年另要還本金 60 萬元。新教室若只多收進 50 萬元營業淨現金，利息 12 萬看起來付得出來，加上本金後卻有 22 萬缺口。還本金不會成為當年度費用，卻會讓銀行帳戶少一筆錢。",
      "若改按每股 30 元發行十萬股，原本三十萬股變成四十萬股。原先持有十五萬股的創辦人從持股一半降到 37.5%。股權沒有每年固定的本金到期日，但未來收益與表決權要重新分配。把缺額最大的年度和稀釋後的治理安排放在同一張董事會資料上，才看得出兩個方案各自承擔什麼。"
    ]
  },
  {
    "id": "cashflow",
    "tag": "財報分析",
    "title": "營運資金變動與營業現金流量的推導",
    "terms": [
      "collections",
      "suppliers",
      "commonsize",
      "turnover",
      "fin-ocf",
      "fin-capex"
    ],
    "refs": [
      "A"
    ],
    "body": [
      "權責基礎淨利衡量當期認列的收入減費用，營業現金流量衡量營運收付。兩者的差異可以沿應收帳款、存貨及應付帳款三個科目的期初與期末餘額逐一推導。",
      "#從淨利調節到現金",
      "=簡化營業現金流 ＝ 淨利 ＋ 非現金費用 − 應收增加 − 存貨增加 ＋ 應付增加",
      "應收增加表示部分收入尚未收款。存貨增加表示進貨超過已售商品成本。應付增加表示部分進貨尚未付款，因此加回。若有處分損益、遞延稅或其他營運科目，還要依其性質另作調整。",
      "#算例條件",
      "設營收 600 萬、銷貨成本 400 萬、其他付現營業費用 150 萬，無折舊、稅、利息和其他交易，故淨利為 50 萬元。",
      "#先追客戶手上的錢",
      "年初應收帳款 80 萬元，年底變成 125 萬元。假設沒有沖銷與預收，今年實收是 600＋80－125＝555 萬元。本期收現比營收少了 45 萬元。追查時可以把應收按到期日分組，分辨是最近生意好，還是舊客戶愈拖愈久。",
      "#再追貨架上的錢",
      "倉庫裡的存貨比年初多了 50 萬元，代表為了賣出成本 400 萬元的商品，總共採購了 450 萬元。應付貨款只增加 30 萬元，因此實際付給供應商 420 萬元。",
      "把客戶付來的 555 萬元，減掉付給供應商的 420 萬元和其他現金費用 150 萬元，營業現金流為負 15 萬元。從淨利出發也會得到同一答案，50－45－50＋30＝負 15。",
      "#下一季要追蹤什麼？",
      "若公司為新學期備貨，開學後庫存下降、客戶陸續付款，現金可能回來。若退貨增加、帳齡拉長，還要重估商品可售價與呆帳。兩種情境當下都會顯示負現金流，後續證據卻不同。",
      "把近幾季應收、存貨和費用改用營收百分比觀察，再看每元資產創造多少營收。最後另列買設備的現金。這樣能區分錢卡在客戶、卡在存貨，還是花在準備擴產。",
      "#催收與折扣值得交換嗎",
      "假設教材商有一筆一百萬元的帳款，客戶願意提早三十天付款，條件是打 99 折。公司可提早拿到九十九萬元，代價一萬元。用三十天資金成本估算，1÷99 約為 1.01%，單利換算一年約 12.3%。若銀行短期額度年息 5%，同樣九十九萬元借三十天的利息約 4,068 元。",
      "這還要考慮信用風險。若客戶經常延遲兩個月，真正換到的時間可能更長，早收款也降低呆帳風險。可以先挑付款紀錄相近的客戶試行，按發票追蹤收現日、折讓和逾期餘額。若原本就會早付的人也拿到了折扣，必須把這些額外成本算回去。"
    ]
  },
  {
    "id": "etf",
    "tag": "投資實務",
    "title": "ETF 持有成本、轉換門檻與分批匯款",
    "terms": [
      "overlap",
      "nav",
      "classes",
      "load",
      "spreadcost",
      "breakeven",
      "minimum",
      "transfer",
      "fxtotal",
      "taxdrag"
    ],
    "refs": [
      "R18",
      "R19",
      "R26",
      "R27",
      "R3",
      "R20",
      "R22",
      "R39"
    ],
    "body": [
      "投資工具的成本可按發生頻率拆成單次交易成本、每期固定費用及隨資產規模變動的經常費用。比較替代方案時，應固定風險曝險及持有期間，並只納入從決策日起仍可改變的差額。",
      "#由累積成本求損益兩平期間",
      "=簡化回收年數 ＝ 一次轉換成本 ÷ (持有金額 × 每年費率差)",
      "這個近似式假設本金與費差穩定、沒有折現，且費率差為正。若資產逐年變動，更精確的做法是逐年以當期本金乘費差，再將節省額折現累計至足以抵銷轉換成本。",
      "#算例條件",
      "設可轉換的舊部位 20 萬元、年費率差 0.15 個百分點，每月另有新資金 5,000 元。",
      "#先確認買到的是同一件東西",
      "把兩檔基金追蹤的指數、涵蓋市場、前十大持股、配息方式、註冊地與避險政策並排。若一檔只買美國，另一檔涵蓋全球，費率差再精確也無法回答換過去會多承擔多少國家風險。看不懂基金名稱時，直接用持股權重還原最大一家公司占整體資產多少。",
      "#舊錢算回本年數，新錢算每筆成本",
      "假設曝險相同，舊部位換過去要多花 1,200 元，已含賣舊、買新、換匯與匯款。資產維持 20 萬元時，每年省 300 元，約四年抵銷。若兩年後要把錢拿去付頭期款，費率差只能省回一半。",
      "每月新錢沒有賣舊的費用，卻可能反覆碰到低消。假設每筆 0.1%、最低 15 元，分三次買 5,000 元共付 45 元；累積到 15,000 元買一次只付 15 元。省下 30 元的代價，是前兩筆錢晚一點進市場。若每次還有固定匯費，要一起重算。",
      "#對帳時，別把費用扣兩遍",
      "淨值已反映基金內扣費用，拿實際含息績效比較，就別再減同一筆費率。海外部位還要統一換回台幣，確認股息採稅前或稅後口徑。下單前再看買賣價差和委託深度。即使選對基金，大單跨過好幾檔價格，仍可能先花掉好幾年的費率差。",
      "#把匯款批次和空等時間一起算",
      "若每筆匯費固定 300 元，每月匯 5,000 元，光匯費就占 6%。半年匯一次三萬元，比例降到 1%，全年省下三千元。不過第一筆等五個月，最後一筆不用等，平均等候兩個半月。假設投資相對存款的年預期報酬差為 4%，六萬元新錢延後投入的預期差約五百元。這只是比較用的假設，遇下跌時方向會反轉。",
      "再向券商索取一次小額交易與一筆大額交易的實際報價。若複委託定期定額有最低費用、賣出另計或匯率較差，把它們放回同一條時間線。最後看原有持倉是否非賣不可，讓新錢先走較便宜的管道有時就能省下移轉成本。"
    ]
  },
  {
    "id": "bond",
    "tag": "固定收益",
    "title": "債券現金流折現、殖利率與交割價格",
    "terms": [
      "yield",
      "dirty",
      "default",
      "bondpv",
      "fxdeposit",
      "fxtotal"
    ],
    "refs": [
      "R21",
      "R48"
    ],
    "body": [
      "債券價格是契約現金流的現值。面額決定本金，票面利率決定約定配息，市場要求的折現率影響交易價格。信用風險會使實收金額偏離契約，提前出售還會產生價格風險。",
      "#價格與到期殖利率",
      "=P ＝ Σₜ Cₜ ÷ (1＋y)ᵗ ＋ F ÷ (1＋y)ⁿ",
      "Cₜ 為各期票息，F 為到期本金，n 為剩餘期數。對給定正現金流，提高每期折現率 y 會降低每一項現值。已知成交全價後反解 y，得到按約支付下的到期殖利率。多期債若要實現相同的複合報酬，還須考慮票息再投資。",
      "#算例條件",
      "設剛付息後剩一年到期，面額 100 元，下一次票息 5 元，成交價 102 元，到期依約收到 105 元。",
      "#三個百分比，各自回答不同問題",
      "票面利率看發行人按面額付多少息，答案是 5%。當期殖利率拿五元除以買價，約 4.90%，只描述息收。到期殖利率把還本也算進來，本例只有一年，三元除以一百零二元約為 2.94%。若還有多期，就要找能讓所有未來現金流折回成交價的那個利率。",
      "#為什麼交割通知的扣款比螢幕高？",
      "換一檔半年付息三元的債券。假設這期共一百八十天，賣方已持有六十天，買入時就可能要再付一元應計息。若螢幕顯示的淨價是九十八元，交割全價便是九十九元。下次收到完整三元時，其中一元只是取回先墊的款項。",
      "#最後拿回的是哪一種錢？",
      "如果那一百零二元是美元，家庭支出卻是台幣，買進時每美元換 32 元，還本時只能換 30 元，原本投入 3,264 元台幣，最後換回 3,150 元。美元有賺，台幣卻少了 114 元。",
      "上述都假設如期付款。比較兩張債券前，還要翻出提前贖回條款、順位與擔保，問自己若發行人提早還款或無法足額還款，原來那張現金流表還有哪幾格成立。",
      "#只持有半年，報酬會怎麼變",
      "假設面額一百元的債券每年付五元，剛付完息買進的全價為 102 元。半年後利率上升，市場願意出的淨價是 98 元，按簡化半年計息，應計利息為 2.5 元。賣出拿到的全價 100.5 元，期間尚未收到票息，實際虧損 1.5 元，約為本金的 1.47%。",
      "若拿到的是券商已含應計利息的全價報價，就不能再加一次 2.5 元。請在成交確認書上分別圈出面額、淨價、應計利息、交易費與交割總額。還要問清楚計息日數慣例，以及發行人有沒有提前贖回權。到期殖利率只有在其假設能實現時，才可用來估計持有結果。"
    ]
  },
  {
    "id": "contracts",
    "tag": "盤面期權",
    "title": "股票、期貨與買權的曝險及到期損益",
    "terms": [
      "notional",
      "put",
      "wratio",
      "tx-strike",
      "tx-weekly-opt"
    ],
    "refs": [
      "R31",
      "R32",
      "R33"
    ],
    "body": [
      "比較金融契約時，先固定標的價格變化，再依合約單位把損益換算成金額。現貨和期貨具有近似線性曝險，選擇權則因履約權的存在產生非線性。保證金與權利金在契約中的功能不同。",
      "#以到期價格表示多頭損益",
      "=期貨損益 ＝ (到期結算價 − 期初期貨價) × 乘數　　買權損益 ＝ [max(到期價 − 履約價，0) − 權利金] × 乘數",
      "買權到期價值有零的下限，買方的最大損失通常為已付權利金及費用。期貨逐日結算，價格尚未走到到期情境前就可能出現保證金不足。權證另須按行使比例與條款換算。",
      "#算例條件",
      "設定可用資金三萬元，股價一百元。現貨可買三百股，標的上漲或下跌一成時，損益為正負三千元。以下先忽略稅費、利息與股息。",
      "#保證金只回答能不能開倉",
      "假設有一種期貨契約，一口對應一千股，期貨起始價也為一百元。即使三萬元足以開倉，一口對應的仍是十萬元曝險。期貨價格跌到九十元就虧一萬元，約占原帳戶三分之一。如果繼續下跌，還可能在看法實現前就因保證金不足而被迫平倉。",
      "#權證要連時間一起猜",
      "另一個選擇是履約價一百元、行使比例 0.1 的認購權證，每單位花 1.5 元。即使標的到期結算價漲到一百一十元，每單位也只能換得一元，仍虧三分之一。要到一百一十五元才打平。若把三萬元全拿去買，最壞時整筆權利金都可能損失。",
      "#若真正擔心的是下跌",
      "已持有股票的人可以研究保護性賣權。假設每股花三元買到履約價九十元、數量完全匹配的賣權，到期股價跌到七十元，賣權能補二十元。計入保費後每股仍虧十三元。若合約股數無法剛好對應手中的三百股，還要重算未覆蓋或過度避險的部分。",
      "下單前先寫出三個價格情境，再多加一欄「中途最低點」。前者看結算時賺賠，後者決定你是否有能力等到那一天。",
      "#猜對方向仍然虧損的例子",
      "假設一個月後到期的買權，履約價 100 元，權利金每股 6 元。到期標的漲到 104 元，買方能用一百元取得價值一百零四元的資產，每股具有四元內含價值，但先前花了六元，淨損兩元。要到 106 元才在到期時打平。若合約乘數是一百，兩元損失就要換成兩百元。",
      "到期前的市場價格還包含時間價值，也可能受到隱含波動率下降影響。若換成權證，要再核對行使比例與發行人條款。建一張三欄情境表，分別把標的放在 90、104 和 120 元，先用同一股數比較到期損益，再檢查最壞損失是否超過預算。"
    ]
  },
  {
    "id": "results",
    "tag": "績效檢驗",
    "title": "時間加權與金額加權報酬率",
    "terms": [
      "benchmark",
      "churn",
      "rights",
      "timeweight",
      "rolling",
      "custody"
    ],
    "refs": [
      "R10",
      "R14",
      "R17",
      "R29",
      "R34",
      "R40"
    ],
    "body": [
      "績效評估要把資產本身的報酬與投資人的存提款分開。時間加權報酬衡量每單位資金持續參與策略的結果。金額加權報酬則將各期實際投入金額與停留時間納入，兩者可能一正一負。",
      "#切分現金流時點",
      "=時間加權報酬 ＝ Πₜ(1＋rₜ) − 1　　金額加權年率 r 滿足 Σₜ CFₜ ÷ (1＋r)^(天數ₜ／365) ＝ 0",
      "第一式的 Π 表示連乘，rₜ 以流入後期初值及下一筆流入前期末值衡量。第二式站在投資人角度，投入為負、提領與期末清算價值為正。現金流反覆變號可能產生多個內部報酬率。",
      "#算例條件",
      "年初資產 100 萬元，六月底升至 110 萬元後追加 90 萬元，年底市值 180 萬元。",
      "#把自己放進去的錢拿出來",
      "六月前漲一成，六月加碼後的本金是兩百萬元，之後跌一成。把兩段串起來，1.1 乘 0.9 得 0.99，策略全年跌 1%。投資人前後投入一百九十萬，年底剩一百八十萬，實際少了十萬。虧損主要發生在投入較多錢的下半年。",
      "若要比較經理人的操作，就用相同幣別、同樣含息的時間加權報酬。若要衡量自己投入資金的經驗，則把每筆存提款日期與年底餘額放入 XIRR。兩個數字都值得留著，因為它們分別回答策略和個人決策的效果。",
      "#事前選好對手",
      "假設原先的資產配置是六成股票、四成債券，全年兩者分別跌 5%、漲 2%，期中不再平衡的基準會跌 2.2%。策略雖跌 1%，仍領先基準 1.2 個百分點。接下來再核對這份績效是否含交易成本，額外換股到底值不值得。",
      "#拉長時間仍要注意重複資料",
      "若用十年的月報酬，逐月起算三年成績，可以得到八十五段完整期間。但相鄰兩段共享三十五個月，不能當成八十五次獨立實驗。最好也挑幾段不同景氣與匯率環境，看看落後會持續多久、最大跌幅多深，以及那段時間能否照常提領資金。",
      "#為什麼自己的體感輸得更多",
      "上半年賺一成時，場內只有一百萬元，金額增加十萬。下半年跌一成時，因為追加九十萬元，場內已有兩百萬，金額減少二十萬。兩段合起來實際少了十萬元。若將一百萬、九十萬和期末一百八十萬依日期輸入 XIRR，前兩筆為負、最後一筆為正，就能看到資金加權的結果。",
      "每月對帳時，另列期初市值、外部流入、外部流出、期末市值與稅費。股息留在帳內再投入屬內部移動，從銀行追加的錢才是外部流入。若券商把兩個帳戶分開顯示，合併計算時要沖掉彼此的轉帳，才不會把一次搬家當成新的儲蓄。"
    ]
  },
  {
    "id": "household",
    "tag": "家庭理財",
    "title": "家庭流動性管理與回饋方案的增量價值",
    "terms": [
      "reserve",
      "cashback",
      "foreigncard",
      "miles",
      "promo",
      "vip",
      "fxdeposit"
    ],
    "refs": [
      "R12",
      "R44",
      "R45",
      "R46",
      "R48",
      "R50",
      "R51"
    ],
    "body": [
      "家庭理財的短期限制是付款日能動用的現金。存款利息與消費回饋只有在不妨礙付款、且不需要為取得優惠而增加非必要支出時，才會真正增加可用資源。",
      "#先計算指定用途的現金準備",
      "=每月應提存額 ＝ max(到期支出 − 已備金額，0) ÷ 剩餘可存入次數",
      "忽略期間利息時，分母只計入付款日前確定能收到的收入。若最後一次發薪日在扣款日之後，就要少算一次。方案效益再以新增利息及實際可用回饋減去費用、額外消費及放棄的其他折扣。",
      "#算例條件",
      "設六個月後應繳保費 48,000 元，已有 12,000 元，剩六次月結餘各 9,000 元。",
      "#先把不能動的錢放好",
      "保費缺口 36,000 元，每月需留 6,000 元，真正能挪作其他用途的只有 3,000 元。接著確認保費是否算在指定通路。若被排除，拿整筆保費乘廣告上的回饋率，會高估換卡效益。",
      "假設平常每月符合條件的消費是 12,000 元，基本回饋 1%，另加 4% 但上限 200 元。實拿 120 加 200，共 320 元。舊卡若原有 2% 無上限，換卡一個月只多 80 元。一年多 960 元，還得看年費與優惠能否持續。",
      "#存款也要看完整期間",
      "同一筆十萬元，前面三個月年率 4%，後面九個月只剩 1%，按月估算年息合計 1,750 元。若原帳戶整年都有 1.6%，搬一次錢只多 150 元。再加上每月需要達成的扣款、轉帳或新資金條件，就能判斷值不值得。",
      "#把不會用到的福利排除",
      "一趟機場接送標價一千元，如果持卡人本來就會搭兩百元的車，當事人真正省下的支出只有兩百元。哩程換票也要扣掉另付稅費，海外回饋得先扣交易費。最後把每個方案換成「一年能少付多少元」，再與代價放在同一張表，才不會為了湊活動反而擠掉保費預算。",
      "#回饋有上限，刷卡順序才有意義",
      "假設保費確實屬合格消費，甲卡回饋 3%，每月上限 300 元，乙卡回饋 1.5% 無上限。整筆 48,000 元刷甲卡只能拿 300 元，乙卡能拿 720 元。若允許無額外費用拆付，甲卡先刷一萬元吃滿 300 元，其餘三萬八刷乙卡再拿 570 元。多做一次付款的價值最多是 150 元。",
      "接著檢查保險公司是否提供轉帳折扣、刷卡日與入帳日是否跨月、回饋能否折抵帳單。若轉帳可折 2%，就能少付 960 元，已高過剛剛的組合。把到期日提前幾天設提醒，避免因追逐回饋造成遲繳。"
    ]
  },
  {
    "id": "taiwan",
    "tag": "退休規劃",
    "title": "勞保老年給付、勞退專戶與退休所得缺口",
    "terms": [
      "pension",
      "voluntary",
      "w-tw-retire",
      "currentwr",
      "reserve"
    ],
    "refs": [
      "R61",
      "R69",
      "R71"
    ],
    "body": [
      "退休現金流由不同制度形成。社會保險給付依年資、投保薪資與請領條件計算。個人專戶則累積提繳本金和收益。比較保障程度時要把存量轉成具有明確期間的流量，避免將同一份資產計入兩次。",
      "#橋接期間與長期支出",
      "=第 t 期資金缺口 ＝ 生活費及必要支付 − 當期可得年金 − 其他可靠淨收入",
      "退休當日和開始領取年金的日期未必相同。先對每一期間估計缺口，再以相同幣值與折現率加總。採實質支出須配合實質折現率，已按預期通膨調高的名目支出則配合名目折現率。",
      "#算例條件",
      "以下以六十歲離職、每月生活費四萬元為試算條件，分別比較不同的請領時點。",
      "#先填日期，才填金額",
      "勞保老年給付是社會保險，應按自己的出生年、投保薪資、年資和預定請領時間向勞保局試算。勞退新制則看個人專戶累積的本金與收益。先確認自己適用的制度、請領資格與給付形式，別把停止工作的日期直接當成兩筆錢開始入帳的日期。",
      "假設退休者的固定收入一開始只有每月一萬元，十八個月後才多一筆每月兩萬元的年金。前十八個月每月缺三萬，共需五十四萬。後來每月只缺一萬，全年十二萬。拿後段的低缺口推算整段退休期，第一年就會出現問題。",
      "#專戶只能放在預算的一邊",
      "若某筆資金選擇一次領，就把可動用淨額列入資產。若按月領，則把實際可領期間的月給付填入現金流。把一次領總額放進投資組合，又把同一資金的月領金額列成額外收入，退休能力就會被算兩次。",
      "#還在工作時，自提值得嗎？",
      "以全年自提三萬元為例，若整筆減少的所得原本都適用 12% 稅率，當期少繳 3,600 元，稅後可用現金少了 26,400 元。跨級距時應分段估算。自提是把部分現在可花的錢轉去未來，當期稅差不代表往後每年都有相同報酬。",
      "退休者可以先留下過渡期與緊急資金，再比較自提和自行投資的費用、流動性、請領時稅負及能否持續執行。等到每欄都填完，才用投資組合補上實際缺口。",
      "#從離職到第一筆年金的空窗",
      "若六十歲離職、六十五歲才有預計中的年金收入，每月四萬元、五年就需要二百四十萬元。若另有每月一萬五千元租金淨收入，缺口縮到一百五十萬元。這是忽略通膨與投資變化的起點，還要把空租、修繕及醫療逐年放回去。實際可請領年齡與資格須依出生年次、年資及選擇的給付方式確認。",
      "假設手上已有一百萬元專門準備這段空窗，離退休還有五年，不計收益，每月需再存約 8,334 元。若勞退專戶預計一次領取來補缺口，退休後每月收入欄便不能再計同一筆月退休金。每次調整自提比例，也要確認可隨時動用的現金是否仍足夠。"
    ]
  },
  {
    "id": "income",
    "tag": "台灣報稅",
    "title": "綜合所得淨額、超額累進與稅額結算",
    "terms": [
      "w-tax-brackets",
      "voluntary"
    ],
    "refs": [
      "annual",
      "quick",
      "tab",
      "taxlaw",
      "living",
      "rich-222",
      "rich-223"
    ],
    "body": [
      "綜合所得稅先按所得類別認定收入與可減成本，再依申報戶計算免稅額、扣除額及基本生活費差額。所得發生年度決定適用表格。115 年五月結算的是 114 年度所得，115 年度所得原則上在 116 年申報。",
      "#累進差額的數學意義",
      "=累進稅額 ＝ 淨額 × 所在級距稅率 − 累進差額",
      "假設第一段稅率為 5%，第二段為 12%。若把全部淨額乘 12%，前 61 萬就多算 7 個百分點。減回 610,000 × 0.07 ＝ 42,700 元，正好使兩段在分界點連續。較高級距的累進差額同理。",
      "#從薪資單走到所得淨額",
      "假設申報人單身、未滿 70 歲，全年只有依法計入的薪資 100 萬元，無扶養，採標準扣除且無其他調整。115 年度一般免稅額 101,000 元，單身標準扣除額 136,000 元，薪資所得特別扣除額上限 227,000 元。扣完剩 536,000 元，按 5% 得 26,800 元。若公司已扣繳 3 萬元，且無其他應納或抵減，結算可退 3,200 元。",
      "薪資扣除以薪資收入為限，符合規定的必要費用可另按規定選擇核實減除。夫妻合併申報的標準扣除額為 272,000 元。115 年每人基本生活費 22 萬元，需將全戶金額和法定比較項目相減，正差額才另扣。薪資特別扣除額與財產交易損失不列入該比較項目。本例免稅額加標準扣除已有 237,000 元，沒有差額。",
      "#多接一份工作，哪部分開始繳 12%？",
      "若多一筆同屬薪資的 10 萬元，前面已用盡薪資扣除額，淨額上升到 636,000 元。新增 74,000 元仍按 5%，其餘 26,000 元按 12%，多繳 6,820 元。用速算式 636,000×12%－42,700＝33,620 元，兩條路得到相同答案。",
      "#下次報稅前要留的紀錄",
      "把去年申報書的所得總額、免稅額、扣除額、淨額及已扣繳分別抄成五欄。換工作時核對兩家公司的憑單，獎金按實際取得年度檢查。查到退稅增加時，先拆出預繳改變的部分，才知道真正的全年稅負有沒有下降。",
      "#速算表的五列怎麼核對",
      "把 115、116 年度淨額換成元。61 萬以內乘 5%。超過 61 萬至 138 萬乘 12% 減 42,700 元。超過 138 萬至 277 萬乘 20% 減 153,100 元。超過 277 萬至 519 萬乘 30% 減 430,100 元。再往上乘 40% 減 949,100 元。",
      "例如正好 138 萬元，照第二列算得 122,900 元。改用第三列的公式代入同一個分界點也得到 122,900 元。這是試算表很有用的檢查方式，兩列若接不起來，很可能混用了不同年度的累進差額。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "familytax",
    "tag": "台灣報稅",
    "title": "申報戶的認定、扶養親屬與特別扣除額",
    "terms": [
      "w-tax-brackets",
      "rentded"
    ],
    "refs": [
      "taxlaw",
      "tab",
      "childcare",
      "longterm",
      "marry",
      "living",
      "rich-218",
      "rich-215",
      "bank",
      "annual"
    ],
    "body": [
      "個人綜所稅的計算同時涉及申報單位、所得歸屬和扣除額單位。採合併申報時，部分金額按人認列，部分按戶共用。分開計算稅額的選擇也會影響部分特別扣除的資格。",
      "#按人與按戶的差異",
      "=全戶免稅額 ＝ 各合格成員依其適用標準計算的金額加總",
      "先確認親屬關係、年齡、實際扶養與是否重複列報，再加入其所得。標準扣除與列舉扣除擇一，符合資格的特別扣除另計。新增一位扶養親屬後，要重算整戶淨額，不能只用新增免稅額乘去年稅率。",
      "#115 年度的新規定會落在哪一欄",
      "所得稅法第 17 條修正自 115 年 1 月 1 日施行。符合扶養條件的未成年子女，免稅額增加五成，從一般每人 101,000 元變為 151,500 元。本人、配偶及受扶養直系尊親屬年滿 70 歲也適用提高額。成年在學子女另須核對扶養資格，不能直接沿用未成年加成。",
      "夫妻均未滿 70 歲，扶養兩名分別 3 歲及 5 歲的孩子，免稅額合計 505,000 元。若都符合幼兒學前特別扣除，第一名 15 萬、第二名 22.5 萬，再扣 37.5 萬元。兩項各有依據。假如孩子改為 8 歲和 10 歲，仍可能有未成年加成，幼兒學前這一欄就消失了。",
      "#照顧長輩時，先問證明文件",
      "114 年度起，符合規定的長期照顧特別扣除額每人每年 18 萬元。即使因年齡可申請外籍看護，仍要另查是否符合衛福部公告的身心失能資格與文件。把長照評估、服務紀錄或機構入住資料按年度整理，並檢查與租金扣除共用的排富規定。",
      "#夫妻要一起比較的數字",
      "一般夫妻合併申報時，仍可試算全部合併、本人或配偶薪資分開算稅、本人或配偶各類所得分開算稅等方式。把兩人的扣繳款先移到稅額比較表最後，逐案檢查扣除與股利選擇。遇到結婚、離婚或分居等特殊年度，再核對是否可分別申報。",
      "#同一位長輩只能列一次",
      "兄妹各分攤一半照護費，不代表可以各填一半免稅額。先確認實際扶養、親屬關係及由誰列報，保留轉帳與醫療費用紀錄，並將長輩需要申報的利息、股利等一起納入相應申報戶。",
      "若長輩有 20 萬元合格利息，而原申報戶已有 18 萬元，全戶合計為 38 萬。按儲蓄投資特別扣除上限 27 萬元計，仍有 11 萬元留在所得計算中。單看多一份免稅額，會漏算這邊的變化。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "dividend",
    "tag": "台灣報稅",
    "title": "國內股利合併與分開計稅的邊際比較",
    "terms": [
      "w-tw-divtax",
      "w-tax-brackets",
      "w-tw-nhi"
    ],
    "refs": [
      "taxlaw",
      "quick",
      "rent",
      "longterm",
      "rich-1991",
      "rich-1900",
      "trade",
      "etf",
      "annual"
    ],
    "body": [
      "境內居住者比較股利課稅方式，計算單位是申報戶全年符合條件的國內股利與盈餘。先按基金分配通知拆出所得類別，再彙總家庭成員金額。適用級距和抵減上限都可能讓有效稅率改變。",
      "#固定其他項目的比較式",
      "=合併增稅 ＝ T(B＋D) − T(B) − min(0.085D，80,000)　　分開增稅 ＝ 0.28D",
      "B 表示未加股利前的淨額，D 是股利，T 是累進稅額函數。當股利跨級距時，兩個稅額相減可保留每一段的適用稅率。當 D 超過約 94.12 萬元，抵減額到頂，新增股利不再增加抵減。",
      "#把股利放在原有淨額上面",
      "假設 115 年度，兩戶各有國內股利 20 萬元，都採同一張累進稅率表且其他條件固定。甲戶原淨額 30 萬，加完是 50 萬，全數留在 5%。增加 1 萬元稅，抵減 17,000 元，全年稅負下降 7,000 元。若預繳很少，最後也可能仍須繳稅。",
      "乙戶原本是 55 萬元，離第一級上限只剩 6 萬元。把前段與後段拆開，6 萬乘 5%，14 萬乘 12%，合計增加 19,800 元。扣抵後稅負增加 2,800 元。兩戶都從 5% 出發，結果相差 9,800 元。",
      "#30% 的家庭也可能選合併",
      "若原淨額 300 萬元，另有股利 20 萬，全額落在 30%。合併增稅 60,000 減 17,000 等於 43,000 元，分開算為 56,000 元。當股利大到抵減已滿每戶 8 萬，後續每一元的邊際比較又會改變。設定一條固定的年薪分界容易漏掉這兩種效應。",
      "#把第二輪試算留給資格改變",
      "選擇 28% 分開計稅會影響租金及長照扣除，也要把股利加回基本所得額。先在實驗室做固定條件的比較，再用官方申報系統重算所有連動項目。二代健保另按實際給付檢查，與年底選哪一種沒有直接關係。",
      "#除息前先賣掉值得嗎",
      "假設持股市值 200 萬元，預計可分股利 10 萬元，全額在 12% 級距，抵減額尚未用完，合併新增稅額為 3,500 元。若單次給付且一般計費，再扣 2,110 元。",
      "反過來，若賣出的是一般台股個股，光賣出證交稅按 3‰ 就要 6,000 元，另有兩邊的手續費及買回價差。即使完全猜中除息參考價，這組假設下交易成本已經高於原本想省的金額。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "nhi",
    "tag": "健保與就業",
    "title": "全民健保補充保費的六類計費基礎",
    "terms": [
      "w-tw-nhi",
      "savingded",
      "w-tw-divtax"
    ],
    "refs": [
      "nhirule",
      "rich-1755",
      "rich-843",
      "rich-746"
    ],
    "body": [
      "補充保費以健保法規定的所得或收入、投保身分及給付單位為判斷基礎。薪資單、股票分配與銀行給付可能各自成立計費義務，不能僅從全年所得總額反推應扣金額。",
      "#起扣額與免計額的差別",
      "=一般單次給付達 2 萬門檻的項目　保費 ＝ min(應計金額，1,000 萬) × 2.11%",
      "起扣額是決定是否計算的條件，達門檻後按全額計算。高額獎金則先求超過基準的部分，計費方式不同。以下以一般受僱投保且沒有免扣資格者為基準，實際金額依各次給付計算。",
      "#第一組看單次給付",
      "一般股利所得、利息所得、租金收入和執行業務收入，單次給付達 2 萬元就以全額計費，單次計費基礎最多 1,000 萬元。一次股利 2 萬元扣 422 元，一次利息 19,999 元為零。若一筆應計股利 1,200 萬元，計費上限使保費為 211,000 元。",
      "先核對 ETF 分配通知上的所得分類。若匯入 35,000 元，其中僅 18,000 元屬應檢查的國內股利，餘額明確不屬其他計費項目，當次未達股利門檻。雇主或自營業主身分投保者，另查已列入投保金額計算的股利部分。",
      "#第二組分清雇主與獎金",
      "從非所屬投保單位領取的兼職薪資，一般門檻跟著月最低工資調整。所屬單位給的高額獎金則看全年累計超過當月投保金額四倍的部分。假設投保金額 45,800 元，先前獎金共 16 萬元，這次再領 5 萬元，累計 21 萬元，門檻為 183,200 元。本次計費 26,800 元，扣約 565 元。下一次若投保金額不變且門檻已用完，就看當次獎金，上限仍須核對。",
      "#對帳時發現數字不同",
      "部分弱勢身分另有最低工資以下等免扣規定，要確認給付時的資格與證明。投保單位另就每月薪資總額超過受僱者投保金額總額的差額負擔補充保費，那是單位責任。先向扣費單位索取計算依據，有疑義再請健保署確認。",
      "#把三種給付放在同一個月",
      "某月收到一般股利 32,000 元、利息 18,000 元，另有投保單位獎金 10,000 元。假設領這次獎金前已超過四倍門檻，當次投保金額不變。股利扣約 675 元，利息未達門檻，獎金扣 211 元，合計約 886 元。",
      "如果把三筆全部加成六萬元再乘費率，會得到 1,266 元，與實際相差 380 元。查帳要按扣費單位與所得性質逐筆保留，並依規定處理同一次給付，不能靠拆成數筆匯款改變認定。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "rent",
    "tag": "台灣報稅",
    "title": "自住租金與長期照顧扣除的資格及排富條件",
    "terms": [
      "rentded",
      "w-tw-divtax",
      "w-tax-brackets"
    ],
    "refs": [
      "rent",
      "longterm",
      "taxlaw",
      "rich-527",
      "rich-646",
      "annual"
    ],
    "body": [
      "租金扣除按申報戶核計，長照扣除依符合失能條件的人數計算。兩項都會受到同一組排富條件限制。因此應先確認各自金額，再把兩項代入整戶申報資料檢驗。",
      "#扣除額如何影響稅額",
      "=可列租金 ＝ min(全年合格實付租金扣除政府補助後的餘額，180,000 元)",
      "符合條件且課稅淨額仍為正時，節稅效果取決於扣除前後的稅額差。扣除跨越級距、與基本生活費差額連動或觸發排富時，直接乘單一稅率會失準。",
      "#先查人，再查屋",
      "租金支出特別扣除適用本人、配偶與受扶養直系親屬在境內租屋自住，不能供營業或執行業務使用。租屋期間這些人在境內有房屋或設定地上權的房屋使用權，原則上受限。遇共有持分、不能居住等情形，需對照財政部令的視為非自有房屋條件，不能只因工作地在外縣市就自行排除。",
      "#把補貼先從支出拿掉",
      "假設確認無房且其他要件符合，月租 17,000 元，政府每月補助 4,000 元，全年淨支出 156,000 元。搬家兩次也共用同一戶的 18 萬上限。留好租約、付款證明、戶籍資料或符合規定的自住切結。長照則依符合失能要件的人數及證明分別列計。",
      "#三個會改變答案的條件",
      "兩項扣除都要檢查排富。依法減除這兩項後，適用綜所稅率仍達 20% 以上，包含夫妻薪資或各類所得分開計算適用的情況，或戶內選股利按 28% 分開計稅，或基本所得額超過適用門檻 750 萬元，即不能列報。請用當年度表單確認。",
      "若原可列租金 15.6 萬及長照 18 萬，合計 33.6 萬。假設失去扣除後這一整段都落在 12%，其餘固定，這一項就會增加 40,320 元稅額。比較股利兩種算法時，要一起重算這筆差額。",
      "#搬家時怎麼保存資料",
      "七月底退租，八月入住新家，兩位房東分別提供收據和匯款帳號。把每月涵蓋期間、租約上的承租人、實付房租與補貼分開列，核對押金退還和水電代收，避免把所有匯給房東的錢都列為租金。",
      "若年中取得自有住宅，另外標出所有權取得日和實際租住月份，逐段向國稅局確認。已收到租金補貼或房東已報租賃所得，仍須檢查自己的扣除資格。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "estate",
    "tag": "繼承與贈與",
    "title": "遺產總額、法定扣除與累進遺產稅",
    "terms": [
      "estate",
      "gift",
      "holding"
    ],
    "refs": [
      "family",
      "famt",
      "inhamt",
      "inhrt",
      "spouse",
      "child",
      "funeral",
      "deadline",
      "taxgift",
      "civil",
      "rich-1250",
      "gfr"
    ],
    "body": [
      "遺產稅以被繼承人死亡時依法應列的財產為起點。適用年度按死亡日認定，整件遺產共用一份免稅額。財產估價、繼承權分配與家屬實際可動用的現金是三種不同的衡量。",
      "#計算層次與稅率",
      "=課稅遺產淨額 ＝ max(遺產總額 − 免稅額 − 法定扣除額，0)",
      "115、116 年案件，淨額 5,621 萬元以下按 10%，超過至 11,242 萬元按 15% 減 281.05 萬元，超過 11,242 萬元按 20% 減 843.15 萬元。先算累進稅額，最後才處理法定扣抵。",
      "#遺產稅申報與拋棄繼承的期限",
      "一般遺產稅自死亡日起 6 個月內申報，若有正當理由應在期限內依法申請延期。民法上拋棄繼承原則上自知悉得繼承時起 3 個月內，以書面向法院辦理。即使稅額預計為零，若有房地或存款要移轉，也應及早確認所需證明。不要等銀行資料齊全才開始算期限。",
      "#把財產變成可核對的清冊",
      "以下以經常居住境內的國民為例。分列銀行存款、上市證券、境外資產、房地和有證據的債務。土地原則依死亡日公告土地現值，房屋看評定標準價格。房仲的成交估價適合家庭分配討論，報稅要另外留法定價值欄。再回查死亡前兩年給配偶、法定特定繼承人及其配偶的贈與，可能須併回。",
      "#配偶和兩名成年子女都繼承",
      "假設應列遺產總額已核為 3,000 萬，無其他債務或加計。扣配偶 553 萬、兩名成年第一順位子女各 56 萬、喪葬費 138 萬，共扣 803 萬元。115 年死亡再減免稅額 1,333 萬，課稅淨額 864 萬，按 10% 為 86.4 萬元。",
      "倘若死亡日改在 116 年 1 月 1 日以後、其餘相同，免稅額改用 1,492 萬元，淨額為 705 萬元，稅額 70.5 萬。差額來自事件年度，與送件早晚無關。若有未成年繼承人、拋棄繼承、夫妻剩餘財產差額或境外稅款，應再逐項確認。",
      "#有遺產卻缺現金時",
      "若三千萬元之中有二千九百萬元是房地，只有一百萬元存款，115 年範例的 86.4 萬元稅款已接近全數流動資產。法定喪葬費扣除額減少課稅淨額，家屬不會因此收到一筆現金。",
      "先列可支用日期、喪葬支出、房貸與其他短期付款。向承辦機關及銀行確認能否依法以遺產存款繳稅。另有繳納困難時，在期限前查詢合格的延期、分期或其他繳納方式。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "gift",
    "tag": "繼承與贈與",
    "title": "贈與稅的納稅主體、年度累計與財產移轉",
    "terms": [
      "gift",
      "estate",
      "land"
    ],
    "refs": [
      "family",
      "famt",
      "gfa",
      "gfr",
      "gfwhen",
      "taxgift",
      "rules",
      "rich-1249",
      "rich-1745",
      "inhrt"
    ],
    "body": [
      "贈與稅原則以贈與人為納稅義務人。同一人同一曆年給不同受贈人的應稅贈與須彙總。無償代付、低價移轉等還要判斷是否符合視同贈與的規定。",
      "#累計稅額與本次應納稅額",
      "=本次稅額 ＝ 年內累計淨額的累進稅額 − 年內前次應納稅額 − 可扣抵稅額",
      "115、116 年課稅贈與淨額 2,811 萬元以內稅率 10%，超過至 5,621 萬元按 15% 減 140.55 萬元，再高按 20% 減 421.6 萬元。免稅額在算淨額時全年度只扣一次。",
      "#算例條件",
      "假設同一贈與人三月贈與一名子女 180 萬元，九月替另一名子女支付 120 萬元，兩筆均認定為一般現金贈與。",
      "#一個贈與人一張年度表",
      "若發生在 115 年，第一筆之後只剩 64 萬元免稅額。第二筆讓全年合計變成 300 萬元，超額 56 萬，按 10% 得 56,000 元。一般應於超額的贈與行為發生後 30 日內申報。若兩筆都在 116 年，改用 273 萬元，超額 27 萬，稅額 27,000 元。",
      "若其中一筆其實由母親用自己的資金贈與，才分屬不同贈與人。要保留匯款單、契約和資金來源。若主張借貸，應能交代借款條件、還款能力及後續金流。只在備註寫「借款」仍可能產生認定爭議。",
      "#換成直接送一間房",
      "土地與房屋採法定估價，還要分別問地方稅務機關土地增值稅、契稅等。父母子女贈與土地不能直接套用出售自用住宅用地的優惠。孩子日後出售，取得成本與持有期間也要按受贈規則認定。請把取得、持有、出售三個時間點的稅費都放進同一張比較表。",
      "#兩年內還有一次核對",
      "贈與人死亡前兩年內，對配偶、民法第 1138、1140 條所定各順序繼承人及其配偶的贈與，涉及視為遺產併計。即使當年未超過免稅額，也要回查。曾經繳過的贈與稅等有法定扣抵條件與上限，完稅資料要一起保留。",
      "#第三次贈與怎麼減前次稅款",
      "延續 115 年的例子，若父親十二月又贈與一百萬，全年變成四百萬，減 244 萬後課稅淨額為 156 萬元，累計稅額 15.6 萬元。前次已有應納 5.6 萬元，所以本次增加十萬元。",
      "每一次都從年初重算可以處理跨級距的情況。把稅單依贈與人及年度歸檔，並在每筆旁邊記是否已納入先前申報，避免年末誤將前幾筆重複報繳。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "holding",
    "tag": "房屋與土地",
    "title": "房屋稅 2.0 的稅基、全國歸戶及用途認定",
    "terms": [
      "holding",
      "land",
      "w-house-tax"
    ],
    "refs": [
      "houses",
      "houselegal",
      "rich-447",
      "rich-272"
    ],
    "body": [
      "房屋稅按房屋課稅現值與核定用途計算。全國歸戶會使一戶房屋的取得影響另一戶適用的分類。地方政府公告的現值門檻與差別稅率，要按房屋所在縣市逐一查核。",
      "#全數累進與超額累進",
      "=全年用途一致的單戶房屋稅 ＝ 房屋課稅現值 × 適用稅率",
      "全數累進先以歸戶結果判定級別，再按各戶適用的地方稅率對該戶完整稅基計算。這與只有超出級距部分才套用高稅率的超額累進不同。",
      "#算例條件",
      "以下假設夫妻原有一戶單一自住房屋，又取得另一戶供直系親屬居住，分析兩戶稅率如何變化。",
      "#全國歸戶後，先分用途",
      "房屋稅 2.0 自 113 年 7 月施行，114 年 5 月首度按新制開徵。自住看本人、配偶及未成年子女全國合計戶數，還要看無出租或營業、本人或配偶或直系親屬實際居住及在該屋設籍。若兩間都符合一般自住且全國合計三戶內，通常各按 1.2%。此時第一間即使現值低，仍已失去全國唯一自住的 1% 條件。",
      "#出租也分好幾種",
      "公益出租人符合規定的出租房屋可按 1.2%。出租且申報租賃所得達當地一般租金標準，或屬繼承取得共有的住家用房屋，法定區間為 1.5% 至 2.4%。其餘一般非自住住家用為 2% 至 4.8%，視全國戶數及所在地差別稅率全數累進。建商待售等另有規定。",
      "假設一戶全年課稅現值 100 萬元，地方核定適用 3.2%，年稅額 32,000 元。即使附近成交價 1,500 萬元，也不應拿這個成交價相乘。同樣地，別把 3.2% 當成每個縣市的標準。",
      "#把申報放進行事曆",
      "課稅期間從上年 7 月 1 日到當年 6 月 30 日，通常以 2 月末日為納稅義務基準日、5 月開徵。欲適用較低稅率，原則應在開徵 40 日前即 3 月 22 日前辦理，遇假日依當年公告順延。提出後保存回執，再核對稅單上的用途與現值。",
      "#房屋現值變動和稅率變動分開看",
      "第一年課稅現值一百萬元、稅率 1%，稅額一萬元。次年現值降到九十八萬元、稅率改為 1.2%，稅額 11,760 元。儘管現值降低，稅單仍多了 1,760 元。",
      "先以舊稅率乘新現值，得到 9,800 元。現值下降帶來二百元減少，稅率變動又增加 1,960 元。這樣拆開，才能判斷應該向地方稅務局詢問房屋評價，還是補查戶籍、用途或戶數。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "land",
    "tag": "房屋與土地",
    "title": "地價稅的歸戶範圍與自用住宅用地優惠",
    "terms": [
      "land",
      "holding",
      "w-real-estate"
    ],
    "refs": [
      "rules",
      "landrule",
      "houses",
      "rich-1048",
      "rich-447"
    ],
    "body": [
      "房屋與土地是不同課稅客體。房屋稅看房屋現值，地價稅看土地的課稅地價。即使門牌相同，納稅義務人、適用面積、用途及申請期限也可能不同。",
      "#按地號與權利範圍計算",
      "=持分面積 ＝ 宗地面積 × 權利範圍　　簡化課稅地價 ＝ 持分面積 × 每平方公尺申報地價",
      "一般用地累進稅率為 10‰ 至 55‰，符合自用住宅用地者按 2‰。不同地號、用途或持分要先分開核對，不能直接把權狀上的建物面積當土地面積。",
      "#把土地從房屋裡拆出來",
      "地價稅一般按同一人在同一縣市的課稅地價總額適用累進稅率。地方公告的累進起點不同。買房時問到的每坪行情、土地公告現值、公告地價和辦理地價稅用的申報地價各有目的。請在權狀或謄本圈出地號、面積與權利範圍，依稅務機關核定的課稅資料對算。",
      "#自用優惠有面積和處數限制",
      "通常須土地所有權人本人、配偶或直系親屬在該處辦妥戶籍登記，無出租或營業，並查地上建物所有權關係。都市土地以 300 平方公尺、非都市土地以 700 平方公尺為限。本人、配偶及未成年受扶養親屬原則以一處為限，成年直系親屬設籍等情形另查。",
      "假設都市土地整筆 800 平方公尺，權利範圍四分之一，先算持分面積為 200 平方公尺。這一步只確認面積，仍需看使用狀況。若一樓部分出租，應按核定範圍分計，不宜自行把整筆套 2‰。",
      "#錯過五月還有哪個時點",
      "地價稅通常以 8 月 31 日為納稅義務基準日，11 月開徵。優惠原則在開徵 40 日前即 9 月 22 日前申請，假日依公告。已核准且用途未變通常免每年重辦。產權改變、遷戶籍或出租時，要再次確認並依法申報。",
      "#交屋當年到底由誰繳",
      "買賣雙方八月簽約、九月才完成移轉，八月底的登記所有權人通常仍是賣方。十一月寄來的全年地價稅單，與契約約定按交屋日分攤的款項可能不同。",
      "假設契約簡化約定賣方負擔九個月、買方三個月，全年稅額 24,000 元，私下結算為 18,000 元和 6,000 元。這個分攤約定不會直接變更機關開單對象。保留交屋明細並由新所有權人核對次年優惠。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "sale",
    "tag": "房屋與土地",
    "title": "房地合一所得稅 2.0 的課稅所得、稅率與自住優惠",
    "terms": [
      "w-house-tax",
      "holding",
      "land"
    ],
    "refs": [
      "taxlaw",
      "rsale",
      "selfhouse",
      "rtime",
      "rehouse",
      "rich-1462",
      "rich-1607"
    ],
    "body": [
      "房地合一所得稅以交易所得為課稅基礎。先依取得日、交易日及身分辨認制度，再核算成本與費用，最後判斷持有期間與各項優惠。持有滿六年本身不足以證明自住資格。",
      "#一般稅額和優惠稅額",
      "=一般稅額 ＝ 課稅所得 × 適用稅率　　合格自住稅額 ＝ max(課稅所得 − 400 萬元，0) × 10%",
      "兩式擇其依法適用者。重購扣抵或退稅另有新舊住所的時點與用途條件。土地增值稅涉及不同稅基，不能將繳納金額直接視為本式的土地漲價總數額。",
      "#算例條件",
      "設境內居住者 2019 年取得、2026 年出售，持有七年，第四年曾出租。",
      "#第一張表記日期",
      "先確認屬於新制。以下只談境內居住個人一般買賣，原則為 105 年起取得、110 年 7 月 1 日起交易。一般持有兩年以內含整兩年為 45%，超過兩年至五年 35%，超過五年至十年 20%，超過十年 15%。繼承、非自願出售、預售權利或非居住者應另外判斷。",
      "#第二張表記成本",
      "假設成交 2,000 萬，原始取得成本 1,300 萬，可認列取得、改良與移轉費用共 60 萬，依法得減除的土地漲價總數額 40 萬，無其他調整。課稅所得為 600 萬元。貸款清償款影響到手現金，不能再次當成本。土地漲價總數額也不等於繳掉的土地增值稅。",
      "#第三張表記每一年誰在住",
      "要用自住優惠，須本人、配偶或未成年子女符合設籍、持有及實住連續滿六年，交易前六年沒有出租、營業或執行業務使用，本人、配偶及未成年子女前六年也未曾適用該優惠。本例出租使優惠失效，600 萬乘 20% 為 120 萬。若全部通過，僅超過 400 萬部分課 10%，稅額降為 20 萬元。",
      "#最後一張表記期限",
      "一般成屋買賣自完成所有權移轉登記次日起算 30 日內申報，虧損或免稅也要辦。買賣新舊自住房地相距兩年內，可再查重購扣抵或退稅。該制度另看新舊設籍居住、舊屋出售前一年用途與新屋五年內管制等條件。",
      "#重購價低於出售價怎麼辦",
      "另設一戶符合重購規定，舊屋售價 2,000 萬元，已納房地合一所得稅 60 萬元，新屋價額 1,500 萬元。按價額比例估算，重購比例 75%，可退抵稅額為 45 萬元。若新屋價額不低於舊屋，則以原符合規定的稅額為限。",
      "把兩次登記資料、實際價額、完稅證明和居住事實一併保存。重購完成後五年內若打算出租、遷出或再賣，先查是否會被追繳原退抵稅款。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "buy",
    "tag": "房屋與土地",
    "title": "購屋融資缺口、契稅與土地增值稅",
    "terms": [
      "w-real-estate",
      "land",
      "holding"
    ],
    "refs": [
      "deedrate",
      "rules",
      "lvchild",
      "rich-1044",
      "rich-993",
      "rich-1708",
      "rich-1606"
    ],
    "body": [
      "交易價是契約付款的基準，銀行鑑估值決定可貸金額，稅捐機關的法定估價則用於不同稅目。把三種價格分開，才能推算交屋前的現金需求。",
      "#貸款成數的分母",
      "=自備資金 ＝ 成交總價 − 實際核貸額 ＋ 取得相關稅費 ＋ 其他交屋支出",
      "若銀行按 1,400 萬估值核貸八成，核貸額為 1,120 萬。成交價若為 1,500 萬，實際貸款只占成交價約 74.67%，用成交價兩成做預算會低估八十萬元。",
      "#買方要準備多少現金",
      "核貸 1,120 萬，光房價要自備 380 萬。假設房屋核定契價 90 萬元，買賣契稅率 6%，契稅為 54,000 元。另列登記規費、代書、仲介費、保險、修繕和搬遷成本。契稅只用適用的契價，不能拿含土地的 1,500 萬直接乘 6%。",
      "契稅要按取得原因判別。買賣、贈與、占有為 6%，典權 4%，交換、分割 2%。這也解釋了為何家人無償移轉房屋仍可能需要預留現金。",
      "#賣方要查土地的歷史",
      "土地增值稅看土地漲價，涉及前次移轉現值或原規定地價、物價調整及得扣費用等。一般稅率按漲價倍數分 20%、30%、40%，另有長期持有減徵。適用自用住宅用地出售優惠時為 10%，需另查一生一次或一生一屋的條件。即使地價稅已按自用，也不能保證出售時通過。",
      "#交屋前先做一次資金演練",
      "把簽約、用印、完稅、撥款和交屋分列日期，核對履約保證專戶與貸款何時可動用。若舊房先還貸才能塗銷抵押，問清代償流程。再把預定撥款延後五個工作天試算一次，檢查哪天會先缺錢。",
      "#比較兩間同總價的房子",
      "甲屋和乙屋同樣開價 1,500 萬元。甲屋可貸 1,120 萬，乙屋因屋況只貸一千萬。就算乙屋願意多折讓三十萬，只要核貸額維持不變，交屋前仍比甲屋多準備九十萬。",
      "再把未來一年會發生的管線整修、大樓特別分攤和裝修期間租金列入。若原本的預備金剛好只能填滿差額，請重新談價格或付款條件，保留失業或突發修繕時能動用的資金。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "interest",
    "tag": "台灣報稅",
    "title": "儲蓄投資特別扣除與購屋借款利息列舉",
    "terms": [
      "savingded",
      "w-mortgage-eq",
      "w-tw-nhi"
    ],
    "refs": [
      "bank",
      "loan",
      "ins",
      "nhirule",
      "rich-746",
      "rich-215"
    ],
    "body": [
      "儲蓄投資特別扣除按申報戶核算，購屋借款利息則屬列舉扣除。兩者有法定的先後關係。房貸本息繳款包含歸還本金，只有合格利息支出進入列舉計算。",
      "#先扣抵再套上限",
      "=可列舉購屋利息 ＝ min[30 萬元，max(合格利息支出 − 儲蓄投資特別扣除額，0)]",
      "申報戶符合規定的儲蓄投資特別扣除額最高 27 萬元。實際購屋利息淨額算出後，還須與其他項目加總，再比較標準與列舉扣除。若最終採標準扣除，增加房貸利息未必能減稅。",
      "#貸款本金與合格利息",
      "假設全年還本 24 萬元、利息 32 萬元。符合自用住宅購屋借款利息規定，需核對向金融機構借款、房屋權屬、設籍及無出租、營業或執業等條件，每申報戶限一屋。若曾轉貸，保留原貸餘額和新貸清償紀錄，增貸拿去投資的部分應另外分開。",
      "#先算存款，再回頭看房貸",
      "全戶符合儲蓄投資特別扣除的利息共 12 萬元，可全額列該特別扣除。購屋借款利息 32 萬先減 12 萬，剩 20 萬可列舉，未達 30 萬上限。若利息支出只有 8 萬，扣完後就沒有購屋借款利息可列舉，也不會出現負扣除。",
      "#最後才決定用標準或列舉",
      "夫妻 115 年度標準扣除 27.2 萬。若另有符合規定的保險及醫療等列舉支出 5 萬，列舉總計 25 萬，仍以標準較高。若其他列舉改成 12 萬，合計 32 萬，才多出 4.8 萬扣除空間。假設全數落在 12%，稅差為 5,760 元。銀行預扣或補充保費另看給付資料，不要把帳戶實收數直接抄來當利息所得。",
      "#同一筆利息要留兩張資料",
      "銀行顯示單次應計利息三萬元，一般受僱者無免扣資格，補充保費扣 633 元。假設沒有其他扣款，帳戶增加 29,367 元。年度彙整利息所得時，仍要從給付總額三萬元開始看。",
      "一張保留銀行年度所得資料，確認利息及扣繳款。另一張留健保保費證明。若採列舉扣除，符合規定的全民健保費含補充保費可依法核實列報，避免把同一筆扣款在利息所得裡先減一次，再於列舉重複處理。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "overseas",
    "tag": "台灣報稅",
    "title": "海外所得的認列與個人基本稅額",
    "terms": [
      "w-overseas-tax",
      "w-us-wht",
      "w-tw-divtax"
    ],
    "refs": [
      "basiclaw",
      "bcalc",
      "bscope",
      "tab",
      "rich-661",
      "rich-1014",
      "annual"
    ],
    "body": [
      "個人最低稅負制另外定義基本所得額。海外所得依取得年度及實際所得性質歸戶，匯回款可能包括本金、歷年所得和當年度所得。尚未匯回的當年度收益也可能需要計入。",
      "#加計門檻、扣除門檻與補稅",
      "=基本稅額 ＝ max(基本所得額 − 750 萬元，0) × 20%",
      "115、116 年度先判斷全戶海外所得是否達 100 萬元，再依規定加計，連同其他法定項目求基本所得額。基本稅額超過一般所得稅額時才有初步差額，再處理限額內的海外已納所得稅扣抵。",
      "#先把本金與年度拆開",
      "以境內居住者為例，按申報戶彙整海外所得，包括港澳來源，大陸地區另依規定。保留股息發放、買賣成交、原始成本、必要費用、換匯與海外納稅證明。判斷取得年度不能只看匯回日。境外所得在不同類別間也不能任意拿損失互抵。",
      "#第一道門檻決定加計多少",
      "全戶全年海外所得未達 100 萬元，該項免計入。達到恰好 100 萬元時，整筆 100 萬元都計入。假設本人海外獲利 80 萬，配偶海外股息 30 萬，當年合計 110 萬，應計入 110 萬。",
      "#第二道門檻用來算基本稅額",
      "假設另一戶 115 年度綜合所得淨額 150 萬，海外所得 750 萬，無其他加計項目。基本所得額 900 萬，減 750 萬後的 150 萬乘 20%，基本稅額 30 萬。若有分開計稅股利、特定保險給付或特定證券交易所得，也須依規定加計。",
      "#最後比較兩套稅額",
      "若該戶一般所得稅額為 146,900 元，初步差額為 153,100 元。合格海外已納所得稅還要經過法定限額與文件檢查，不能把所有外國扣款全數減掉。若一般稅額較大，就沒有這項補差。請把「是否計入」與「最後要補多少」分成兩個問題。",
      "#同一年度兩筆水單的差別",
      "一筆是從海外匯回十年前已存入的本金八十萬元，另一筆是海外公司今年給付股利十萬元且仍留在海外。若資金來源與取得年度都已證實，這兩筆中應先放進今年海外所得明細的是後一筆。",
      "若券商列出股利總額、預扣款和淨入帳三欄，應分別保存。日後計算可扣抵的外國稅額時，還要核對納稅證明及法定上限。只保留銀行匯入金額容易同時漏掉所得和可主張的扣抵。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "legacy",
    "tag": "繼承與贈與",
    "title": "跨境證券的資產所在地與遺產申報",
    "terms": [
      "w-us-wht",
      "custody",
      "w-overseas-tax"
    ],
    "refs": [
      "irsa",
      "taxgift",
      "rich-1264",
      "rich-487",
      "rich-1148"
    ],
    "body": [
      "跨境繼承要分別辨認被繼承人的身分和住所、資產的法律形式與所在地、保管機構的移轉程序。券商註冊地、交易所、證券發行地及交易幣別可以分屬不同司法管轄區。",
      "#以持有權利辨認申報範圍",
      "=初步在美財產總額 ＝ 各項依法屬美國境內財產的死亡日價值合計",
      "股票代表對發行公司的權利，基金受益單位則須另查基金結構。持有美元不能單憑幣別決定課稅地。跨境申報要分別確認各國門檻、協定、法定調整項目與抵稅證明。",
      "#先編一張不含密碼的資產表",
      "每筆寫下開戶機構的法律名稱、帳號末四碼、官方聯絡管道、證券識別碼、發行人、註冊地和股數。債券補上到期日，基金留存公開說明書。另列帳戶名義人、共同持有方式與受益安排。不要讓家人必須用本人密碼登入才能找到資產。",
      "#六萬美元是哪一道門檻",
      "美國就遺產稅判斷住所與國籍，和所得稅的居住者測試可能不同。假設被繼承人無美國公民身分且在美無住所，兩家券商分別有 4 萬與 3 萬美元的美國公司股票。按死亡日市價合計 7 萬，若無其他特殊規定，通常已超過 706-NA 申報門檻。門檻要合看在美財產及法定調整項目，不能每個帳戶分算。",
      "申報義務和實際應納金額分開判斷。銀行存款、部分債務工具及基金法律形式各有規則。透過台灣複委託買進，仍要向券商確認持有架構及移轉程序。",
      "#把兩地的數字對起來",
      "若被繼承人為經常居住台灣的國民，台灣遺產申報還要查境外財產。請保存死亡日部位、估值和外國完稅證明，另檢查境外遺產稅扣抵限額。最後試想帳戶暫停交易三個月，家人可否靠自己可動用的存款先支付房貸與生活費。",
      "#對帳單要放哪裡",
      "安排家人在不知道密碼的情況下，試著用資產清冊找到一家券商的官方繼承服務窗口。查清需要死亡證明、身分及親屬關係文件、翻譯或驗證程序的哪幾項，記下確認日期。",
      "若持有同一檔證券的兩個帳戶之間曾經移轉，保留轉出與轉入日的數量。按死亡日截圖卻沒有對帳單時，容易把移轉途中暫時重複顯示的部位算兩次，或漏掉已除息尚未入帳的權利。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "trust",
    "tag": "繼承與贈與",
    "title": "安養信託的法律角色、給付條件與資金耗用",
    "terms": [
      "reserve",
      "w-insurance-base",
      "discount"
    ],
    "refs": [
      "rich-52",
      "rich-366",
      "rich-380",
      "rich-413"
    ],
    "body": [
      "信託藉由財產管理與受益安排的分離，讓受託人依約定目的管理財產。安養信託可將生活費、醫療費和照護費訂成不同給付條件，但資金可支撐的期間仍取決於支出、費用及收益。",
      "#定額給付模型的限制",
      "=無收益時完整給付月數 ＝ 可動用本金 ÷ 每月總流出，無條件捨去",
      "若信託財產為 600 萬元、每月給付 4 萬元，單純相除為 150 個月。管理費、一次支出或照護程度改變都會縮短期間。應依支出變化切分區間，逐段更新剩餘本金。",
      "#把願望寫成可執行的付款條件",
      "委託人交付財產，受託人按契約為受益人的利益管理。先列一般生活費固定哪天匯、看護費直接匯給誰、臨時住院可先墊多少。若必須出示正本收據才能撥款，醫院要求預繳時由誰先付？把申請人、覆核人、替補人與期限寫在每類支出旁邊。",
      "#重算能支應的月份",
      "假設另保留 60 萬元做無障礙改裝，管理等費用先假定每月 2,000 元。剩下 540 萬，每月流出 42,000 元，不計投資報酬可支撐約 128 個完整月份。若第五年起看護費每月加 2 萬，前四年已花 201.6 萬，剩 338.4 萬只能再支應約 54 個完整月。原來的十二年半縮短到八年半左右。",
      "#在簽約前演練異常情境",
      "請業者分別報價成立費、最低管理費、變更及終止費用。演練本人無法簽名、原指定家屬失聯和收款機構更換帳戶三種狀況。確認誰能查帳、如何防範冒名請款、何時可以改約及結束後財產歸誰。涉及他益安排、遺囑效力和稅負，需帶契約逐條諮詢。",
      "#領款日與照護日不同",
      "假設每月一日要先付機構 35,000 元，受託人要在收到收據後十個工作天才匯款。家人每月雖有足夠給付額，第一天仍缺一筆周轉金。若跨年遇連假或補件，第二期也可能先到期。",
      "把契約改成約定直接匯給服務機構，或另留經授權的備用額度，都需確認受託人是否承作。每季選一筆支出從發票追到銀行流水，核對收款人、服務月份及實際入帳日。"
    ]
  },
  {
    "id": "job",
    "tag": "健保與就業",
    "title": "就業保險失業給付與流動性缺口",
    "terms": [
      "w-subsidy-safety",
      "reserve",
      "w-emergency"
    ],
    "refs": [
      "employlaw",
      "rich-1059",
      "rich-605"
    ],
    "body": [
      "失業給付屬於就業保險。資格、給付計算與入帳時間是三項獨立問題。雇主支付的資遣費和就業保險給付有不同來源，計算預備金時要分別列入確定可動用的日期。",
      "#現金安全邊際",
      "=期末可用餘額 ＝ 期初餘額 ＋ 當期已到帳收入 − 當期到期支出",
      "每月總額為正仍可能在月中不足。將支出按日排序，取整段期間累計淨流量的最低點，其負值的絕對額就是避免中途透支所需的初始周轉金。",
      "#離職當天先留存什麼",
      "核對離職原因、退保日與投保紀錄，留存服務及離職證明、薪資單、資遣或終止契約通知。失業給付屬就業保險。一般須非自願離職，退保前 3 年內就保年資合計滿 1 年，具有工作能力及繼續工作意願。定期契約期滿等情況另有法定判斷。",
      "#登記和入帳有落差",
      "向公立就業服務機構辦理求職登記，經 14 日仍無法推介就業或安排職訓，接著依程序接受認定。一般以退保前 6 個月平均月投保薪資的 60% 計算，並依規定持續辦理失業再認定。一般最長 6 個月，離職退保時已滿 45 歲或領有身心障礙證明者最長 9 個月。另有符合資格的扶養眷屬加給。",
      "#用低點檢查預備金",
      "假設必要支出每月 42,000 元，可用現金 12 萬元，第一個月沒有任何給付，月底剩 78,000 元。若第二個月起每月確實入帳 27,480 元，往後每月仍少 14,520 元。若第一筆新薪水在第五個月底才到，四個月後只餘 34,440 元，還要檢查月初扣款是否會失敗。重新工作務必依規定通知機構，不能繼續假設原給付照領。",
      "#把新工作第一個月也列進去",
      "若十五日到職，公司每月十日才發上月薪水，第一筆新薪水可能只涵蓋半個月。假設月薪四萬八、首筆簡化成兩萬四，碰上四萬二必要開支，仍有一萬八的缺口。",
      "先確認最後一筆給付日期、首筆薪資結算區間以及交通、制服等新增成本。若符合提早就業獎助津貼條件，可向公立就業服務機構確認應備文件，等核定後再列為實際可動用收入。"
    ],
    "checked": "2026-12-23"
  },
  {
    "id": "refinance",
    "tag": "房貸與信用",
    "title": "房貸轉貸的等期比較與剩餘本金",
    "terms": [
      "w-mortgage-eq",
      "w-loan-apr",
      "w-debt-ratio-pers"
    ],
    "refs": [
      "rich-276",
      "rich-282",
      "rich-727"
    ],
    "body": [
      "轉貸可能同時改變利率、攤還年限、寬限期與一次性費用。月付款降低有兩個來源，利息減少或本金延後償還。要衡量真正的融資節省，須以相同本金、相同結清日期比較。",
      "#以預計結清日為比較終點",
      "=未折現淨節省 ＝ 舊貸累計付款 − 新貸累計付款 ＋ 舊貸餘額 − 新貸餘額 − 轉貸成本",
      "若時間很長，把每期差額和終點未償本金按相同資金成本折現。新貸若多撥了一筆本金，還須加入期初流入。下例以轉貸三年後結清，說明每月少付三千元為何仍可能虧損。",
      "#先把兩張表裁到同一天",
      "請兩家銀行列出未來三十六期的利息、本金、每月付款與期末餘額，使用同一個期初貸款金額。新貸另列開辦、鑑價、代書、設定及舊貸提前清償違約金，核對有無綁約或附加商品。若同時增貸，額外拿到的現金另列，否則比較會失真。",
      "#把少繳的本金放回來",
      "假設三十六期總付款少 108,000 元，但搬家時新貸要多還 82,000 元本金。未計折現，期間真正少付的利息只有 26,000 元。若一次成本 38,000 元，三年轉貸結果反而多花 12,000 元。打算提前還款的人，應用預計結清日重新試算。",
      "#只繳息的月份也在消耗期限",
      "若 900 萬元貸款有三年寬限，年利率假設 2.4%，初期每月利息 18,000 元。總年限三十年包含寬限期，結束後本金要在剩下二十七年攤還。先以實驗室輸入二十七年，再把利率提高一個百分點。把高出的月付額連續存三個月，觀察家庭是否需要借新債才繳得出來。",
      "#把銀行的兩份報價放到同一期限",
      "假設不延長年期，餘額八百萬元、年利率調低 0.25 個百分點，第一個月粗估少付利息約 1,667 元。若一次費用四萬元，用這個月的節省額直接外推，約二十四個月回收。",
      "實際餘額會隨還本下降，後面每月少付的利息通常更少。請把兩家攤還表逐月相減，將差額累加到超過四萬元的月份，再查那個月份之前是否仍有提前清償費。利率若分段調整，就要另算優惠結束後的情境。"
    ]
  },
  {
    "id": "credit",
    "tag": "房貸與信用",
    "title": "借款有效利率、費用與提前清償",
    "terms": [
      "w-loan-apr",
      "w-irr-xirr",
      "w-debt-ratio-pers"
    ],
    "refs": [
      "rich-150",
      "rich-278",
      "rich-1062"
    ],
    "body": [
      "借款人取得的資金是扣除撥款費用後的實收額，還本付息則按契約本金計算。固定開辦費在金額小或期限短時占比特別高。比較貸款須同時固定借款需求與使用期間。",
      "#以現金流反解年利率",
      "=實收本金 ＝ Σᵢ 第 i 筆付款 ÷ (1＋r)^(距撥款日天數／365)",
      "當初始收款為正、後續皆為還款時，提高 r 會降低右邊現值。使左右相等的 r 是按這組付款日期求得的年化成本。若有循環動用與還款，就須把每筆新增借款也按日期納入。",
      "#把費用移到發生日",
      "假設名義借款二十萬，撥款當天扣開辦費六千元，第一天能用的只有十九萬四千。往後每月還 17,000 元，共十二期，全部還款 204,000 元。從現金角度總成本一萬元。直接除以二十萬得到 5%，卻忽略手上可用金額每月隨還款下降。",
      "#試算自己的年化成本",
      "試算表第一列記撥款日與正 194,000 元，其後按實際日期記十二筆負 17,000 元。用 XIRR 解出令各筆折現值加總為零的年率。若改採月距一致的 IRR，先求月率，再以一加月率連乘十二次減一。銀行揭露的年百分率有規定的費用範圍與假設，核對差異時需要看清納入了什麼。",
      "#如果只借三個月",
      "把第三期後尚欠的本金和提前清償費用放到同一天，刪掉不再支付的後續期款後重算。一次開辦費在短期占比特別大。若改選循環額度，改用每天實際動用餘額和動用天數估利息，另核對帳管與續約成本。最後用收入延遲兩個月的版本檢查還款風險。",
      "#循環額度究竟用了幾天",
      "假設一條額度三十萬元，實際只動用六萬元二十天，年利率 9%，按 365 天簡算，利息約 296 元。如果為這筆動用另付固定費五百元，總成本變成約 796 元。小額短借時，固定費甚至可能高於利息。",
      "問銀行計息從哪一天開始、還款何時入帳，以及額度未動用時是否仍有費用。若每月都得借新款才能還舊款，應回頭檢查每月必要支出和穩定收入，而非只比較額度上限。"
    ]
  },
  {
    "id": "cover",
    "tag": "家庭保障",
    "title": "壽險保障需求與家庭所得替代",
    "terms": [
      "w-insurance-base",
      "w-ins-6pillars",
      "reserve"
    ],
    "refs": [
      "rich-35",
      "rich-54",
      "rich-117",
      "rich-70",
      "rich-1453"
    ],
    "body": [
      "壽險需求分析衡量收入或照護能力中斷後，家庭履行既有責任還缺多少資金。保額和所得倍數只能粗略比較，完整計算需要負債餘額、扶養期限、未來支出與可動用資產。",
      "#由家庭資產負債表推估保額",
      "=保障缺口 ＝ 一次性支出 ＋ 未來淨支出現值 − 可動用資產 − 既有有效保障",
      "一次清償與分期償還屬於兩種假設。若已將房貸一次清償列入，後續支出就要扣掉該筆還款。另一位成人的持續收入也應扣除新增托育或工時縮短造成的影響。",
      "#先決定房貸怎麼處理",
      "假設家庭希望事故後一次清償房貸 500 萬，另留教育金 120 萬。清償後每月必要支出含托育為 56,000 元，另一位家長可持續提供 38,000 元。十年月缺口合計 216 萬元，三項合計 836 萬元。月支出已移除房貸，否則會重複估計。",
      "#扣掉確實能動用的資源",
      "若可動用存款 80 萬，現有個人壽險 200 萬，簡化缺口為 556 萬元。準備留給家人住的房子不能同時當成可賣的現金。團體保險則要查離職、中斷工作是否失效。上述先忽略折現和物價，正式估算時可按不同期間預估照護費及剩餘房貸。",
      "#另一位家長也要重算",
      "若中斷的是主要照顧者，除了托嬰費，可能還有接送、夜間照護或工時縮短。把新增支出和減少的工資分列，向保險公司確認身故、失能、醫療各自啟動的條件。每逢出生、轉職或換屋，重新檢查受益人、比例、聯絡資料及保費能否長期負擔。",
      "#用保費可持續性再篩一次",
      "假設第一年可負擔保障預算每月三千元，其中兩千元配置為隨年齡調升的定期保障。拿到各年齡保費表後，檢查十年後的保費是否恰好碰上孩子學費高峰。連續兩年收入沒有增加時，哪些項目有中斷風險？",
      "把房貸餘額及扶養年數逐年更新。保額需求可能隨債務減少而下降，也可能因第二名孩子出生上升。調整前先核對保證續保、除外責任和等待期，避免新保障尚未成立就終止原契約。"
    ]
  },
  {
    "id": "policycash",
    "tag": "家庭保障",
    "title": "儲蓄型保單的解約價值與續持報酬率",
    "terms": [
      "w-irr-xirr",
      "w-sunk-cost",
      "w-horizon-cf"
    ],
    "refs": [
      "rich-57",
      "rich-54",
      "rich-605"
    ],
    "body": [
      "評估已持有的保單要分別衡量歷史報酬和今日決策。歷史報酬包含所有過去的投入與給付。續持報酬的期初成本則是今天能領取而決定放棄的解約金。",
      "#未來給付的折現比較",
      "=續持淨現值 ＝ 未來淨給付現值 − 今日可得解約金",
      "以相同幣別、期限及風險的替代收益率折現。若續持還提供難以替代的保險保障，須另計其價值。下例以累繳 60 萬、解約可領 54 萬，比較兩組決策所需的資料。",
      "#第一張表評估過去",
      "按真實日期逐筆列出負的保費、正的已領生存金及今天可得解約金。用 XIRR 計算到今天的年化結果。保單宣告利率、預定利率與個人付出的全部保費所得到的報酬不同。若保費含保障成本，也應把保障功能單獨列在旁邊。",
      "#第二張表只看未來選項",
      "若今天不解約，等同放棄可取得的 54 萬元。假設已繳清，三年後保證拿 60 萬元，期間無其他給付，往後年化約為 (60÷54) 的三次方根減一，約 3.57%。若還要繳兩期保費，必須把那兩筆負現金流加回去。非保證紅利放在另一種情境，避免和保證值混在一起。",
      "#換屋那天取得多少現金",
      "向保險公司索取明年預計交屋日的解約價值、減額繳清試算及保單借款條件。若今天解約會失去難以重新投保的保障，請先確認替代投保的核保結果與等待期。外幣保單還要用交屋需要的幣別重算，測試匯率下跌是否會讓頭期款不足。",
      "#若三年後領的是美元",
      "假設今天解約金換成台幣是 54 萬元，三年後外幣保證給付按今天匯率值 60 萬元。若到期時外幣相對台幣跌 12%，換回只剩 52.8 萬元，連今天能拿到的金額都不到。",
      "如未來支出恰好也是同一外幣，這一層換回台幣的風險就要改寫。另核對保單給付日、實際匯款日、銀行換匯價差及是否還有未還保單借款。用最後實際可動用的金額和交屋缺口比較，才知道是否需另存預備金。"
    ]
  },
  {
    "id": "travel",
    "tag": "家庭保障",
    "title": "旅行保險的承保事故與損失補償",
    "terms": [
      "w-ins-6pillars",
      "foreigncard",
      "reserve"
    ],
    "refs": [
      "rich-86",
      "rich-64",
      "rich-35"
    ],
    "body": [
      "旅行保障通常分別規範意外傷害、突發疾病與旅行不便。判斷理賠要逐項確認承保事故、發生時間、除外條款、證明文件與給付上限。同一旅程中發生的事件可能適用不同條款。",
      "#定額給付與損失填補",
      "=若契約只補未獲補償部分，可付上限 ＝ min(合格損失扣除已獲補償，約定限額)",
      "定額型以約定事故及門檻為核心，實支型還要核對費用項目與實際負擔。自負額、重複保障及正副本要求以各契約為準。以下用航班延誤、額外住宿及海外就醫分別示範。",
      "#先把行程畫成時間線",
      "記下原定及實際起降時間、取消原因、替代班機與每段訂位代碼。確認條款以出發還是抵達計時，是否包含轉機失接，以及延誤、取消和行程更改是否有擇一給付限制。向航空公司索取證明，留存登機證和改票紀錄。",
      "#定額與實支的差別",
      "假設某方案達約定延誤時數可定額給付 3,000 元，另一方案只補必要額外食宿，限額 6,000 元。若實際花了 4,200 元，其中航空公司已負擔 2,000 元，後者按假設條款僅認列未獲補償的 2,200 元。最高額度高，實際補助仍可能較低。多張保單另查正副本和其他保險條款。",
      "#海外就醫另走一條程序",
      "意外和突發疾病的定義不同。核對投保前疾病、保障區域、門診限額與緊急救援聯絡方式。保留診斷書、費用明細、收據及付款幣別。信用卡附贈保障另查刷付機票或團費比例、同行家人資格與有效期間。出發前把客服電話及保單號碼做成可離線查閱的清單。",
      "#理賠前的現金怎麼來",
      "海外醫院要求先付等值十二萬元，若信用卡當期已刷八萬、額度十五萬，現有可用額度只有七萬元。即使日後能全額理賠，當下仍差五萬元。出發前確認緊急救援是否能協助醫療費用安排、備用支付工具與家人聯絡流程。",
      "回國後按事故分袋，將航空公司退款、保險給付和信用卡外幣退款分開核對。匯率變動或部分退款可能讓入帳與原消費金額不同，保留結帳日的帳單和退款證明再詢問。"
    ]
  },
  {
    "id": "rebalance",
    "tag": "資產配置",
    "title": "資產配置與再平衡的交易量",
    "terms": [
      "port-rebalance",
      "port-corr",
      "reserve"
    ],
    "refs": [
      "rich-32",
      "rich-137",
      "rich-179",
      "rich-679"
    ],
    "body": [
      "再平衡是控制投資組合偏離目標風險的交易規則。價格不同步使權重漂移，即使所有資產同時下跌也會發生。計算前須界定哪些錢屬於同一投資期限，並決定採固定日期或偏離門檻。",
      "#加入新資金後的目標部位",
      "=應買金額 ＝ 目標權重 × (目前總值 ＋ 新投入) − 目前該資產市值",
      "結果為負代表應減碼。若不允許賣出，可先把新增資金配置到低於目標的部位，再比較剩餘偏差與成本。這項計算只調整往後的風險，無法改變已發生的損失。",
      "#算例條件",
      "假設年初股票 60 萬、債券 40 萬，期間股票跌 25%，債券跌 10%，目標仍為股六債四。",
      "#用跌完的餘額重算",
      "股票剩 45 萬，債券剩 36 萬，合計 81 萬。股票比重約 55.6%。若家庭仍以六成股票為目標，股票應為 48.6 萬。忽略費用，從債券移 3.6 萬到股票即可。調整完成時總值仍是 81 萬，改變的是下一次市場波動對組合的影響。",
      "#新錢可以減少交易",
      "若正好有 6 萬元年終獎金可長期投入，總值改為 87 萬，股票目標為 52.2 萬。全數新錢買股票後為 51 萬，距目標只差 1.2 萬。若事先訂的是偏離五個百分點才交易，那麼原先 55.6% 其實尚未觸發強制再平衡。",
      "#債券本來要拿來做什麼",
      "假設債券中有 20 萬元專門支付明年學費，這筆就不該任意挪用。把它另列後，長期組合只剩 61 萬，股票反而占 73.8%。同一份對帳單可能導出完全相反的操作。先分清用途，再確認收入風險、可承受跌幅和原本的投資期限是否仍相同。",
      "#偏離五個百分點與偏離百分之五",
      "股票目標為六成，若設定絕對偏離五個百分點，範圍是 55% 至 65%。若設定相對偏離目標的 5%，就是用六成乘 0.95 和 1.05，範圍縮成 57% 至 63%。同一個 55.6% 的持倉，在兩種定義下會得到不同訊號。",
      "把檢視頻率、觸發條件、要回到中心還是只回到範圍內都寫清楚。部位很小時還要看最低費用，若交易成本高於小幅調整的價值，可優先利用定期投入或債券到期款。"
    ]
  },
  {
    "id": "riskbudget",
    "tag": "風險管理",
    "title": "最大回撤、修復報酬與資金期限",
    "terms": [
      "port-mdd",
      "w-emergency",
      "w-loss-aversion"
    ],
    "refs": [
      "rich-11",
      "rich-175",
      "rich-1059"
    ],
    "body": [
      "回撤衡量投資價值相對於歷史高點的下跌，最大回撤取觀察期間最深的一次。標準差將上漲與下跌的偏離一併納入，回撤則保留先有高點再有低點的時間順序。",
      "#損失和修復的不對稱",
      "=回撤幅度 d ＝ 1 − 當期淨值 ÷ 歷史最高淨值　　回本所需報酬 ＝ d ÷ (1−d)",
      "從一元跌至 1−d 元後，必須讓 (1−d)(1＋r) 回到一元。解出 r 即得上式。當 d 接近 1，所需報酬急劇增加。歷史最大回撤還取決於觀察頻率，月底資料可能漏掉月中的低點。",
      "#從哪一個高點開始",
      "帳戶從 100 萬升到 140 萬，再掉到 98 萬。相對年初只少 2%，從前高算卻跌了 30%。若沒有外部金流，從 98 萬回到 140 萬要漲 42.86%。若中途提領，先用單位淨值或分段報酬處理現金流，否則會把學費提款誤當市場虧損。",
      "#把回落翻成生活時間",
      "42 萬元的帳面落差相當於每月存 2 萬元要存 21 個月。若家庭必要開支每月 5 萬，則相當於 8.4 個月的生活費。兩種算法都沒有預測何時反彈，只幫助家人判斷長時間無法動用這些資產時，生活能否照常。",
      "#測試風險一起發生",
      "假設股票部位下跌 40%，其他資產暫時不變，股票占六成就讓整體跌 24%。若其餘資產也跌 10%，總跌幅變 28%。再放入收入中斷半年與保費到期兩件事，找出第一個不得不賣出的月份。歷史最大回落只描述看過的樣本，規劃時還要給更深或更久的情境留位置。",
      "#把回本所需時間分成兩段",
      "若資產從一月高點跌到六月谷底，又花十八個月才回到一月高點，從谷底算的修復時間為十八個月，家庭感受到的水下期間卻約二十三個月。兩個最大跌幅相同的策略，可能一個在一年內回升，另一個五年仍未走出低谷。",
      "在試算表每月新增一欄「截至本月最高淨值」，再以本月淨值除以前高減一。把連續為負的月份標出，最後尚未回本的區間也要留下。退休提款家庭尤其需要知道備用金能否撐過這整段時間。"
    ]
  },
  {
    "id": "daily",
    "tag": "投資實務",
    "title": "每日重設槓桿的複利與路徑依賴",
    "terms": [
      "port-lev-inv-etf",
      "port-voldrag",
      "notional"
    ],
    "refs": [
      "rich-10",
      "rich-220",
      "rich-133"
    ],
    "body": [
      "每日槓桿產品追求單一交易日的指數倍數。多日結果取決於每一日的乘積。持有期間愈長，應同時考慮波動、融資、交易和重新調整曝險的成本。",
      "#兩日報酬的代數分解",
      "=每日槓桿 L 的兩日報酬 − 指數兩日報酬 × L ＝ L(L−1)r₁r₂",
      "展開 (1＋Lr₁)(1＋Lr₂)−1，再減去 L[(1＋r₁)(1＋r₂)−1]，一次項抵銷後只剩交叉項。當 L＝2，兩日同方向時差額為正，反方向時為負。此式假設完全追蹤、無費用且未觸及清算條件。",
      "#算例條件",
      "比較兩條指數路徑，第一條從 100 維持不動，第二條由 100 升至 110 再回到 100。",
      "#每天從新的本金開始",
      "第二條路徑第一天上漲 10%，兩倍商品從 100 變 120。第二天指數從 110 跌到 100，跌幅約 9.09%，商品當日跌約 18.18%，剩 98.18。即使每日追蹤完全準確、暫不計成本，兩天仍損失約 1.82%。其原因是第二天乘上的是 120 這個新基數。",
      "#換成連續上漲試試",
      "若指數連兩天各漲 10%，累計漲 21%。每日兩倍商品則連漲兩次 20%，累計漲 44%，甚至高於 21% 的兩倍。可見日重設的結果取決於順序中的每日漲跌組合和波動程度，不能把每段期間都套同一個折損率。",
      "#把風險放回全帳戶",
      "一半資金買每日兩倍股票商品、另一半留現金，第一天名目股票曝險約等於全額。走完上漲日後，商品變 60、現金 50，下一日目標曝險約 120，已超過 110 的帳戶價值。核對公開說明書的重設期間、融資成本、衍生工具及極端行情處理，另外列出自己的再平衡規則。",
      "#每日再平衡要做多少交易",
      "假設商品起初淨值一百，透過期貨取得兩百的曝險。標的上漲一成後，原曝險市值變成二百二十，商品淨值升至一百二十。若下一天仍以兩倍為目標，需要二百四十曝險，所以收盤附近還得增加二十。",
      "若標的首日下跌一成，淨值剩八十，原曝險約一百八十，目標縮到一百六十，反而要減二十。實務上可能透過不同工具完成，仍會有交易、融資和追蹤差異。查歷史績效時要把這些費用和每日複利的效果分開。"
    ]
  },
  {
    "id": "liquidity",
    "tag": "投資實務",
    "title": "ETF 的流動性、交易深度與執行成本",
    "terms": [
      "spreadcost",
      "nav",
      "port-tracking"
    ],
    "refs": [
      "rich-219",
      "rich-129",
      "rich-192",
      "rich-1597"
    ],
    "body": [
      "流動性衡量在有限時間內成交一筆指定數量時需要付出的代價。買賣價差描述最靠近市場的報價，深度描述各價格的可交易數量，標的資產與申購買回制度則影響造市商補充報價的成本。",
      "#成交量加權價格",
      "=成交均價 ＝ Σ(各檔成交價 × 成交量) ÷ 總成交量",
      "買方以成交均價減下單時的基準價，乘成交數量，即得相對該基準的金額差。更換基準會改變解讀，最新成交價可能早已過時，中間價也未必是實際可成交價。",
      "#算例條件",
      "設擬買 3,000 股，最近成交價 50 元。賣一 50.05 元有 500 股，下一檔 50.12 元數量足夠。",
      "#先把深度算進成交均價",
      "假設第一檔能買五百股，剩下兩千五百股全部以 50.12 成交。加權均價約 50.1083 元，相對 50 元共多支出 325 元，尚未計手續費。限價單可以約束最差價格，但只成交一部分時，還有剩餘部位與後續下單成本。",
      "#比較參考價的時間",
      "若產品追蹤海外市場，當地股票可能還沒開盤。盤中估計淨值可能沿用舊收盤價，造市報價卻已反映期貨和匯率。先對照估值時間、當地休市和換匯來源。表面溢價若是時間差造成，未必存在能立即實現的套利。",
      "#成交量之外的第二層流動性",
      "參與券商可依制度申購或買回受益權單位，底層證券可否低成本交易會影響報價。實物複製要看持倉、借券與市場限制。合成複製則再看交換契約、交易對手與擔保品。小規模基金也要查清算或合併條件，預估被迫換倉的稅費與空窗期。",
      "#下單後該記錄哪個價格",
      "假設送單時買一 49.95、賣一 50.05，中間價為 50 元。最後均價 50.1083 元，和中間價相差約 0.217%。其中跨過半邊價差約占 0.1%，其餘可能來自深度不足或送單後行情改變。",
      "把送單時刻、買賣報價、成交均價、數量及等待秒數記在一起。若分批常能成交在較近的檔位，仍須把額外最低手續費算進去。若未成交的部分後來追高買回，也要把追價差額列入當次執行成本。"
    ]
  },
  {
    "id": "duration",
    "tag": "固定收益",
    "title": "修正存續期間、凸性與殖利率曲線",
    "terms": [
      "port-duration",
      "yield",
      "port-bond-vs-etf"
    ],
    "refs": [
      "rich-149",
      "rich-488",
      "rich-409",
      "rich-357"
    ],
    "body": [
      "存續期間描述債券價格對殖利率變化的敏感度。固定現金流的折現期越長，折現率小幅變動累積的價格效果越大。央行政策利率與長債殖利率可能朝不同方向變動。",
      "#由價格函數推得敏感度",
      "=修正存續期間 D ＝ −P′(y) ÷ P(y)　　凸性 C ＝ P″(y) ÷ P(y)　　ΔP ÷ P ≈ −DΔy ＋ ½C(Δy)²",
      "對債券價格 P(y) 在原殖利率附近做二階展開，再除以原價格，即得上式。殖利率變動要用小數，期間單位須一致。嵌入選擇權的債券現金流也會隨利率變動，應另查有效存續期間。",
      "#市場先替未來開價",
      "央行直接影響短端資金成本。長天期殖利率包含對未來一連串短率的預期及期限溢酬。若先前價格已反映更大幅降息，或長期通膨與供給風險提高，短端下降和長端上升可以同時發生。",
      "#用修正存續期間估第一步",
      "假設基金修正存續期間為 8 年，相關市場殖利率整體上升 0.30 個百分點，先把 30 個基點寫成 0.003。價格變動近似負 8 乘 0.003，即下跌 2.4%。持有 50 萬元對應約 12,000 元價格損失，未計期間利息、費用與匯率。",
      "#什麼時候近似會失準",
      "利率大幅變動時還有曲率效果。若按年計的凸性假設為 80，二階調整約為一半乘 80 再乘 0.003 的平方，即正 0.036 個百分點。殖利率曲線沒有平行移動、持有可贖回債或信用利差跳升時，單一數字還會漏掉其他因素。若目的是三年後支付學費，應先問到期現金流和需要的幣別能否配合。",
      "#公司債再多看一個差額",
      "假設同年期公債殖利率由 4% 降至 3.6%，但某公司的信用利差由 1.2% 擴大到 2%。公司債市場要求的殖利率從 5.2% 升至 5.6%。若修正存續期間為五年，一階價格影響約為負 2%。",
      "收到月報時，把公債曲線、信用評等分布與利差三項一起留存。若產品持有海外資產又沒有對台幣避險，再把當月匯率獨立列出。這比只在政策利率旁註記「升息」或「降息」更能解釋實際淨值。"
    ]
  },
  {
    "id": "ladder",
    "tag": "固定收益",
    "title": "債券梯、到期現金流與再投資風險",
    "terms": [
      "port-ladder",
      "port-bond-vs-etf",
      "default"
    ],
    "refs": [
      "rich-338",
      "rich-402",
      "rich-409",
      "rich-441"
    ],
    "body": [
      "負債配對先指定未來每一筆支出的日期、幣別和金額，再選擇能在期限前產生現金的資產。債券梯將本金分布在不同到期日，降低一次集中續投的影響，但仍承擔信用、贖回及未來利率風險。",
      "#零息債與單筆負債配對",
      "=所需現值 ＝ 到期支出 ÷ (1＋同期限有效年利率)^年數",
      "若以無違約、無提前贖回的同幣別零息債匹配到期支出，中途利率變動會改變市價，卻不改變契約到期額。提前動用資金就失去這項配對效果。",
      "#算例條件",
      "假設未來三年每年八月都需支付 20 萬元學費，分別比較每期本金到期與持續換債的做法。",
      "#從付款日往前排",
      "第一年的錢放到能在繳款前動用的位置，後兩年分別找早於付款日到期的工具。假設兩年後到期、面額二十萬的零息債以市價九十六買入，今天要付十九萬二千元，若無違約，到期收到二十萬。中間報價即使下跌，只要沒有提前出售需求，就能按契約安排用途。",
      "#債券梯解決了哪一段風險",
      "每年有一批到期，可以用本金支出，剩餘才續買較遠年期。這會分散一次把全部資金鎖在同一利率的風險。若到期金用來繳學費，就不能同時假設整筆會再投資。公司債還要測試發行人提前贖回或無力償付的情況。",
      "#持續換債的基金沒有同一個終點",
      "一般維持固定年期區間的債券 ETF 會賣出逐漸變短的債券，持續買入新債。三年後仍可能保有顯著存續期間。目標到期型產品另有到期清算安排，仍有費用、信用與清算價格風險。比較報價時把應計利息、最低交易面額、幣別與換匯日都放進表格。",
      "#同一筆錢，提前到期也可能有成本",
      "假設第三年的債券提前一年被贖回，收到二十萬元，但原本預期拿到的最後一年票息一萬元也消失。若餘下一年只能找到 2% 的工具，預計利息為四千元，和原先預算相差六千元。",
      "若計畫只需本金支付學費，這個差額影響有限。若連書籍費與住宿費都仰賴原本的票息，就得事先留緩衝。把每筆債券的最早可贖回日與最終到期日並列，先用對自己較不利的一組現金流跑一次。"
    ]
  },
  {
    "id": "currency",
    "tag": "資產配置",
    "title": "外幣資產的本幣報酬與避險範圍",
    "terms": [
      "fxtotal",
      "fxdeposit",
      "classes"
    ],
    "refs": [
      "rich-700",
      "rich-416",
      "rich-421",
      "rich-423"
    ],
    "body": [
      "交易幣別決定買賣時用什麼貨幣交割，基金計價幣別決定淨值如何顯示，資產和避險契約則決定實際匯率曝險。應從未來支出的幣別出發衡量購買力。",
      "#交叉項的來源",
      "=本幣報酬 ＝ (1＋外幣資產報酬) × (期末匯率 ÷ 期初匯率) − 1",
      "匯率採一單位外幣可換多少本幣。持有期間沒有額外現金流時，換回的本幣同時受到資產單位價值和匯率影響。展開乘積後，除了兩項變動還有其乘積，漲跌幅大時不宜直接相加。",
      "#把一筆美元投資走完",
      "假設用 320,000 元，以一美元兌 32 元換入一萬美元。資產上漲 8%，年底變成 10,800 美元，匯率卻變成 30 元，折回 324,000 元。美元報酬 8%，台幣只多 4,000 元，約 1.25%。計算時用 1.08 乘 30 除 32，再減一，才能包含兩邊一起變動的效果。",
      "#相同標的為什麼出現不同數字",
      "未避險級別只是用不同貨幣表示淨值，還要轉回同一生活幣別比較。避險級別通常靠遠期外匯等工具降低指定幣別間波動，效果受到利差、展期、資金流入流出與避險比率影響。全球基金還可能持有多種外幣資產，查清楚合約究竟對哪一層避險。",
      "#用未來的帳單做決定",
      "若三年後確定支付一萬美元學費，今天已有美元資產，部分幣別風險已和負債互相配合。但股票仍可能跌價。先圈出一定得用的美元金額，再決定可承受的價格波動。比較同基金不同級別時，對齊配息再投資、費用與淨值日期。",
      "#反過來求損益兩平匯率",
      "延續一萬美元變成 10,800 美元的例子。要保住原來的 320,000 元台幣，年底至少要以 320,000÷10,800，約 29.63 元換回一美元。若換回時另有固定費用六百元，分子變成 320,600，所需匯率就升到約 29.69。",
      "查牌告時注意買入和賣出是從銀行角度命名。今天拿台幣換美元要看銀行賣出價，日後交美元拿台幣看買入價。若一開始和最後都用市場中間價，試算就會高估最後可拿到的生活費。"
    ]
  },
  {
    "id": "follow",
    "tag": "投資實務",
    "title": "指數追蹤差異與追蹤誤差",
    "terms": [
      "port-tracking",
      "benchmark",
      "port-etf-ter"
    ],
    "refs": [
      "rich-365",
      "rich-406",
      "rich-1665",
      "rich-210"
    ],
    "body": [
      "追蹤差異描述基金相對指數的報酬落差。追蹤誤差通常指各期相對報酬的標準差，衡量偏離的穩定程度。一檔每期固定落後的基金可以同時有負追蹤差異和零追蹤誤差。",
      "#主動報酬的離散程度",
      "=aₜ ＝ 基金報酬ₜ − 指數報酬ₜ　　樣本追蹤誤差 ＝ √[Σ(aₜ − 平均 a)² ÷ (n−1)]",
      "在各期不相關且變異數穩定的假設下，可把月標準差乘 √12 年化。若時差造成連續月份反向修正，直接年化未必合適。",
      "#算例條件",
      "假設甲基金連三年各落後指數 0.5 個百分點，乙基金三年的相對表現依序為正 0.5、負 1 和 0 個百分點。",
      "#先找同一把尺",
      "基金淨值若已除息，先用配息再投入的總報酬。指數則查價格、稅前總報酬或稅後總報酬版本，對齊幣別與估值時點。台灣收盤後美股仍會交易，拿同一日期的兩個收盤數字比較，短期差異可能混入時差。",
      "#固定落後和不穩定是兩回事",
      "以每期基金報酬減指數報酬為主動報酬。甲三個數字完全相同，標準差是零，平均差卻是負 0.5 個百分點。乙平均約負 0.17 個百分點，但離散程度較大。三筆年資料只用來示範，實務可看更長的月資料，標明採樣頻率與年化方式。",
      "#從差異找可驗證的原因",
      "費用與預扣稅往往持續影響淨值。現金部位在上漲時拖累、下跌時可能提供緩衝。抽樣複製、成分調整、借券收入也會讓差異隨時間變動。若比較的是實際持有結果，再加上自己支付的價差、手續費和稅負。淨值已扣過的管理費不要重複扣。",
      "#把三年的報酬真正乘起來",
      "假設指數三年依序漲 20%、跌 20%、再漲 10%，一百元變成 105.6 元。甲基金每年固定落後半個百分點，期末為 100×1.195×0.795×1.095，約 104.03 元。這時累計差額約 1.57 元。",
      "若改用兩者的幾何年化報酬相減，先各自將期末除以期初，再開三次方根。年度差異的算術平均與年化差異不必完全相同。請在報表旁寫下用的是哪種方法，避免把不同網站的數字直接排高低。"
    ]
  },
  {
    "id": "backtest",
    "tag": "績效檢驗",
    "title": "回測中的可得資訊、選樣偏誤與交易限制",
    "terms": [
      "port-quant-algo",
      "w-survivorship",
      "rolling"
    ],
    "refs": [
      "rich-525",
      "rich-538",
      "rich-1665"
    ],
    "body": [
      "回測是依照事先指定的決策規則重建歷史投資結果。要使結果具有可解釋性，每一筆交易必須只使用當時已公開且能取得的資料，並以可實行的價格、交易量和時間執行。",
      "#訊號與報酬的時間對齊",
      "=下一期淨報酬 ＝ Σ(可成交後建立的期初權重 × 下一期各資產報酬) − 交易成本",
      "若當天收盤價用來產生訊號，卻又假設可在收盤前知道訊號並以該價格全數成交，就把未來資料帶回決策時點。資料庫還須保留當時可交易的股票名單與歷次公告版本。",
      "#先還原可投資名單",
      "取得每次調整時實際可買的公司，保留後來下市、被併購或長期停牌者的處理。若只拿今天的名單，即使沒有用任何選股公式，也已經篩掉一批失敗者。股價資料需確認分割、現金股利和下市對價是否正確入帳。",
      "#把季末換成公告日",
      "三月底結束的財報可能五月才公布。若四月初就用第一季完整獲利下單，相當於提前看了答案。若公司五月十日收盤後才公布，就要設定之後能成交的時點。還需保存當時發布的版本，避免使用後來追溯重編的數值。",
      "#記下試過多少種規則",
      "測過兩百組參數只公布第一名，偶然出現好結果的機會會上升。保留一段從未用於選參數的期間，規則固定後才做驗證。若看到結果又反覆修改，那段期間也已成為訓練資料。最後把雙邊成本和成交限制調高，若年換手十次、每次來回成本 0.4%，一年約四個百分點的粗略磨損，可能已大於原本優勢。",
      "#用一筆無法成交的訂單測試模型",
      "假設回測要在收盤買進五百張，但那檔股票平常每天只成交一千張，模型卻讓每張都以收盤價成交。若先設定每日最多占成交量 5%，第一天只能完成五十張，理想狀況也要十個交易日。",
      "把剩餘現金、後續逐日成交價和未成交量帶回組合。若策略每五天就換一次名單，前一批還沒買完可能已經出現賣出訊號。這時該重新估算策略可容納的資金規模，不能直接把小額回測倍增成大額績效。"
    ]
  },
  {
    "id": "cashquality",
    "tag": "財報分析",
    "title": "應計盈餘、營運資金與獲利品質",
    "terms": [
      "fin-quality",
      "fin-ocf",
      "fin-ccc"
    ],
    "refs": [
      "rich-1084",
      "rich-650",
      "rich-665",
      "rich-1056"
    ],
    "body": [
      "應計會計將活動與現金收付分期認列。當淨利持續超過營業現金流，差額可能代表成長所需的營運資金，也可能代表收款困難。比率用於定位需要調查的科目，單一年度不足以認定盈餘失真。",
      "#以平均資產標準化",
      "=簡化應計比率 ＝ (淨利 − 營業現金流) ÷ [(期初總資產 ＋ 期末總資產) ÷ 2]",
      "分子是期間流量，分母取平均存量以近似該期投入的資產規模。若有重大併購或季節性變化，期初期末平均可能不具代表性，可改採季度或月度平均。",
      "#算例條件",
      "設本年淨利一億元、營業現金流三千萬元，差額七千萬元。",
      "#從應計差額開始",
      "假設期初總資產九億、期末十一億，平均十億元。用淨利減營業現金流再除平均總資產這個簡化版本，得到 7%。表示當期獲利有相當部分未轉成營業現金。不同資料庫對應計項與分母的定義可能不同，橫向比較前要固定公式。",
      "#把七千萬拆開",
      "應收帳款增加五千萬、存貨增加四千萬、應付帳款增加一千萬，營運資金淨占用八千萬。若折舊一千萬且無其他調整，從一億元淨利加回一千萬折舊再扣八千萬，正好得到三千萬。此時要看信用期間是否延長、主要客戶是否逾期，及存貨是原料還是賣不掉的成品。",
      "#下一季要看到什麼",
      "若備貨確實為新訂單服務，通常會依序看到出貨、應收與收款。若出貨後折讓或退貨升高，先前毛利也要重新評估。另查受限制存款、短借到期日及未動用額度。帳列現金很多，若無法用來清償近期負債，仍可能被迫續借。",
      "#追到應收帳款的年齡",
      "假設期末應收比去年多五千萬，其中逾九十天的款項從五百萬升到三千五百萬。新增逾期金額三千萬，占整體應收增量六成。即使營收也成長，仍應追查主要客戶的付款進度與預期信用損失。",
      "翻到應收帳款附註，找帳齡區間、備抵提列率與期後回款。若公司改用應收帳款承購取得現金，再確認有無追索權及費用。將帳款移到金融機構可能改善當季現金流，未必代表客戶付款速度真的加快。"
    ]
  },
  {
    "id": "valuation",
    "tag": "財報分析",
    "title": "正常化每股盈餘與企業價值倍數",
    "terms": [
      "fin-pe",
      "port-cyclical-pe",
      "fin-ev"
    ],
    "refs": [
      "rich-434",
      "rich-411",
      "rich-1188"
    ],
    "body": [
      "本益比以股東持有的每股價格除以同一股權基礎的每股盈餘。週期性產業的獲利隨產品價格與產能利用率大幅變化，景氣高點的盈餘可能使當期倍數顯得偏低。",
      "#分母與估值主體的一致性",
      "=股權價值倍數 ＝ 股價 ÷ 正常化每股盈餘　　簡化企業價值 ＝ 股權市值 ＋ 有息負債 − 可扣除現金",
      "淨利已扣利息，對應股東權益。息前的營業成果同時支撐債權人與股東，通常配合企業價值比較。跨公司比較時還要調整非控制權益、優先股與非營運資產等項目。",
      "#算例條件",
      "以下固定股價 60 元，最近十二個月每股盈餘 12 元，檢驗表面五倍本益比的意義。",
      "#把獲利拆成價格、數量與成本",
      "假設產品售價 120、單位成本 90，單位毛利 30。供應恢復後售價降到 100、成本只降到 85，毛利剩 15。即使銷量不變，毛利仍減半。若折舊及利息固定，稅後獲利下降幅度還可能更大。",
      "#做三個分母",
      "樂觀每股賺 12 元、中性 5 元、低谷 1.5 元，對應本益比分別是 5、12、40 倍。將每個情境的假設寫成可追蹤的數字，例如產能利用率、同業新增產能和長約到期月份。若每股轉虧，本益比的排序失去解釋力，應回到資產、現金流與債務承受度。",
      "#把企業價值也算進來",
      "假設市值六十億，有息債務三十億、可動用現金十億，簡化企業價值八十億。若 EBITDA 十億，倍數八倍。重資產企業仍要維修與汰換設備，把折舊加回不代表可把這筆錢全發給股東。比較同業時查清租賃、一次性損益和資本支出週期。",
      "#市場正在要求多高的獲利",
      "換一個方向，假設自己認為這類企業在正常經營下可接受十二倍本益比，六十元股價就需要五元每股獲利支撐。若公司有一億股流通，等於需要五億元可歸屬獲利。若正常淨利率估 8%，所需營收就是 62.5 億元。",
      "回頭查歷史最高產量與正常售價，看看這個營收是否必須全年滿載才辦得到。若連續兩年都需要供給短缺才達標，先調整原先的獲利假設，再討論倍數。十二倍只是這道反推練習的輸入。"
    ]
  },
  {
    "id": "goodwill",
    "tag": "財報分析",
    "title": "企業合併、商譽減損與資本報酬率",
    "terms": [
      "fin-goodwill",
      "fin-bvps",
      "fin-roic"
    ],
    "refs": [
      "rich-985",
      "rich-988",
      "rich-734"
    ],
    "body": [
      "商譽源自取得企業控制權時，收購對價等項目超過可辨認淨資產公允價值的部分。後續減損反映相關現金產生單位的可回收金額下降，應分開分析原始投資流出與後續損益認列。",
      "#收購價格的分配",
      "=全資收購簡式　商譽 ＝ 收購對價 − (可辨認資產公允價值 − 承接負債公允價值)",
      "若原先已持有部分股權，或合併後另有非控制權益，就需在完整計算中加入相應評價。下例限制在一次取得百分之百股權的企業合併，忽略其他調整。",
      "#併購日的十億元去哪裡",
      "假設以十億元取得被收購公司百分之百的股權，無其他特殊安排。若可辨認資產按公允價值為八億，承接負債兩億，淨資產為六億，對價超過的四億形成商譽。可單獨辨認的客戶關係、商標或專利應先判斷是否分別認列。若全以現金支付，收購當時就已發生資金流出。",
      "#後來的減損在說什麼",
      "假設相關現金產生單位未來訂單縮水，減損測試結果需先沖減兩億元商譽。忽略稅與其他變化，當期淨利與權益各減兩億，商譽剩兩億。若有一億股，每股帳面價值少兩元。以間接法編製營業現金流時，非現金減損須做適當調整。",
      "#如何分辨一次性和反覆失誤",
      "回頭對照原收購簡報預計的營收、毛利和節省費用，查附註裡的成長率與折現率敏感度。若公司每隔幾年都靠買入業務維持成長，再把減損全部排除，容易高估資本配置能力。即使當期沒有同額現金流出，權益下降仍可能影響借款契約。",
      "#減損後的報酬率陷阱",
      "假設收購後可歸屬的年度稅後營業利益維持六千萬元，當初投入十億元，粗估報酬率 6%。若減損後只看八億元帳面投入，同樣六千萬就會顯示 7.5%。賺到的錢沒有增加，表面比率卻提高了。",
      "評估這筆併購時保留兩張表。第一張以原始對價追蹤累計收到的自由現金流和後續追加投資。第二張用目前帳面資產評估持續營運效率。兩張表可以分別回答當初買得好不好，以及現在還應不應繼續投入。"
    ]
  },
  {
    "id": "prices",
    "tag": "總體經濟",
    "title": "生產者物價、消費者物價與成本轉嫁",
    "terms": [
      "valueadded",
      "incidence",
      "elastic"
    ],
    "refs": [
      "rich-557",
      "rich-427",
      "rich-601"
    ],
    "body": [
      "上游價格上漲傳到最終售價的幅度，取決於投入成本占比、替代能力、合約與供需彈性。生產者物價與消費者物價指數的交易階段和權重不同，兩者的變化幅度不能直接視為同一商品的加價率。",
      "#固定投入量下的單位成本變化",
      "=單位總成本變動率 ＝ Σ(各投入原成本占比 × 各投入單價變動率)",
      "若麵粉占總成本 20%，只有麵粉漲 10%，且每份用量不變，總成本只增加 2%。企業還可改變定價、吸收部分成本或調整配方，所以售價增幅仍須另外估計。",
      "#只替變動的部分加價",
      "一份三明治售價 50 元，麵粉相關成本 8 元，其他食材包材 17 元，先不計人事租金，原本每份留下 25 元。麵粉成本增加 10%，每份只增加 0.8 元。若售價調高一元，每份多留 0.2 元。若銷量從每天一百份降到九十五份，每日留下的金額仍從 2,500 降至 2,394 元。",
      "#指數看的是不同交易階段",
      "生產者物價觀察生產端出售產品的價格，消費者物價則看家庭購買的一籃子商品與服務。項目和權重不同，進口成本還可能受匯率影響。供應商有長約或通路仍在消化舊庫存，價格傳到櫃檯會有延遲。只看同一個月的年增率，容易把基期不同誤認為傳遞速度。",
      "#用數量檢查景氣",
      "若工廠營收年增 8%、平均售價上漲 10%，以產品組合不變簡估，銷量約為 1.08÷1.10－1，下降 1.82%。可再看工業生產量、庫存與新增訂單是否同向。景氣燈號是多個指標的合成結果，應追查變色的分項，不能代替一家公司的接單資料。",
      "#年增率下降時，購買力回來了嗎",
      "麵粉價格指數前年為 100，去年升至 120，今年升至 126。年增率從 20% 降到 5%，但和兩年前相比仍要多付 26%。若早餐店客人只看到通膨降溫，可能期待店家把價格調回兩年前。",
      "檢查實際成本時，把一袋麵粉的重量也放進表格。若售價不變，包裝從一公斤改為九百公克，每公斤單價其實上升約 11.1%。家庭採購和公司採購都可以用同一方法，把規格變化與標價變化拆開。"
    ]
  },
  {
    "id": "sell",
    "tag": "投資心理",
    "title": "處置效應的衡量與交易決策偏誤",
    "terms": [
      "w-disposition",
      "w-anchoring",
      "port-thesis"
    ],
    "refs": [
      "rich-61",
      "rich-898",
      "rich-411"
    ],
    "body": [
      "處置效應是投資人相對傾向實現獲利、繼續持有虧損部位的行為模式。辨認時要知道可供出售的盈虧機會，並排除稅務、資金需求和既定再平衡規則所造成的交易差異。",
      "#以機會集合為分母",
      "=已實現獲利比例 ＝ 已實現獲利筆數 ÷ (已實現獲利筆數 ＋ 帳面獲利筆數)",
      "以同樣方式計算已實現虧損比例。比較兩者前需先統一觀察日、買入成本與部分賣出如何計數。單一交易日的差值可作示範，長期判斷還要追蹤多個交易日與不同市場狀態。",
      "#算例條件",
      "設兩檔資產各投入 10 萬元，現值分別為 14 萬與 6 萬，當日需提款 4 萬元。",
      "#用今天的資產重做一次決策",
      "若手上是二十萬現金，支付四萬後還有十六萬，會如何配置？若希望兩檔等權且理由仍成立，目標各八萬。從十四萬賣六萬，兩萬補足偏低部位，四萬拿去用，才符合這個特定目標。若低價股的基本假設已被推翻，則沒有理由為了等權自動補回。",
      "#別只統計賣掉的股票",
      "假設一個觀察日有四筆獲利機會和六筆虧損機會，賣出兩筆獲利與一筆虧損。已實現獲利比例為二分之一，已實現虧損比例為六分之一。這比只說「賣出的三筆有兩筆賺錢」更能反映選擇，但還要排除稅務、到期與既定再平衡。",
      "#給下一筆交易留紀錄",
      "在下單前寫下買入理由、可推翻理由的證據、下一次檢核日期與最大部位。賣出時記錄觸發原因。每季挑三筆自己沒有賣的持倉一起檢查，避免只從已完成交易學習。若看到買價就改變決策，追問那個數字對未來現金流究竟有什麼影響。",
      "#把不想實現的虧損換成機會成本",
      "假設六萬元的持股必須漲回十萬元，才能在心理上覺得打平。這需要累積 66.7% 的報酬。若預定三年後動用，相當於每年複合成長約 18.6%。這個門檻來自自己的成本，與企業接下來的盈利能力沒有必然關係。",
      "拿同樣六萬元和一個替代組合比較，寫出未來三年最可能、最差與最好結果，以及中途用錢的風險。若選擇續抱，記下能驗證的理由。日後看到價格回到成本附近，再查當初的理由是否真的實現。"
    ]
  },
  {
    "id": "autobuy",
    "tag": "家庭理財",
    "title": "定期定額、一次投入與現金等待成本",
    "terms": [
      "port-dca-lump",
      "w-horizon-cf",
      "minimum"
    ],
    "refs": [
      "rich-873",
      "rich-926",
      "rich-436",
      "rich-101"
    ],
    "body": [
      "固定金額分批投入會讓低價時取得的單位數增加。評估這項規則，須區分已持有整筆現金而分批買進，以及每月薪資到帳後才有資金可投的兩種情形。只有前者可在起點比較全額投入。",
      "#固定金額下的平均成本",
      "=每單位平均成本 ＝ n ÷ Σᵢ(1 ÷ Pᵢ)",
      "每期投入 A 元、成交價為 Pᵢ，買得 A ÷ Pᵢ 單位。以總投入 nA 除以總單位數，A 抵銷後得到價格的調和平均。這項關係假設無費用且允許分割單位，無法保證期末市價高於持有成本。",
      "#算例條件",
      "以下假設已有 36 萬元，可一次投入或每月投入 3 萬元共十二期。",
      "#先算資金等候時間",
      "假設今天就投第一筆，之後每月月初投三萬元，最後一筆等十一個月。十二筆平均等候五個半月。若純為教學假定風險資產的預期年報酬比存款高四個百分點，用線性近似，等待的預期差約 36 萬×4%×5.5÷12＝6,600 元。實際市場先跌時，結果完全可能相反。",
      "#用兩段價格檢查平均成本",
      "每次投三千元，第一次價格 100 元買三十單位，第二次 60 元買五十單位，總成本六千，平均成本 75 元。若期末價格仍是 60 元，市值只有 4,800 元。較低的平均成本無法保證獲利。若價格持續走高，先投入的金額越少，參與漲幅的資金也越少。",
      "#為計畫寫一條中斷規則",
      "先把半年內要付的學費或稅款移走。在剩餘資金裡決定股票目標比率、分批期限和每筆最低費用。若分批是為了降低一次投入後後悔的機率，預先寫明最後投入日期，並區分遇到市場下跌和家庭收入中斷時各要做什麼。後者可能真的需要暫停。",
      "#扣款日比薪資早三天怎麼辦",
      "若每月五日扣三萬元、八日才領薪，第一個月就必須先墊三萬。碰到連假或薪資延後時，還可能和信用卡扣繳同日。請把每月固定收入與代扣安排畫在同一份月曆上，找出最低可用餘額，並查清扣款失敗有沒有重試機制。",
      "假設每月可投三千元，每筆手續費最低二十元，一次扣款的費用占 0.67%。若拆成三次各一千元，每月要付六十元，占 2%。分散買入日期帶來的心理便利，這時可以用每年多付四百八十元來衡量。"
    ]
  }
];
