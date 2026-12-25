# 守鐘人：喚醒四時鐘

四年級社會科（康軒 4上 第三、四單元）HD-2D 教室 RPG。

- **遊戲畫面、程式、圖片、音樂**：放在 GitHub，用 GitHub Pages 發布。
- **師生資料**：班級、名冊、存檔、答題紀錄放在 Google 試算表，透過 Apps Script 讀寫。

## 資料夾

```
守鐘人/
├─ index.html          學生版入口（config.js 有填網址＝連線版，沒填＝單機版）
├─ teacher.html        教師測試台（單機：各章地點、劇情、戰鬥一覽）
├─ act1.html           第一幕測試版（單機）
├─ config.js           ★ 連線設定：貼上 Apps Script 的 /exec 網址
│
├─ game/               組建產生的遊戲程式（不要手動修改，改 src/ 再組建）
│   ├─ game.js         全部程式
│   ├─ game.css        畫面樣式
│   ├─ lib/three.min.js
│   └─ data/bank.js    題庫（1178 題）
│
├─ assets/             遊戲素材（依類別打包）
│   ├─ manifest.json   素材清單：每一包裡每張圖的位置與尺寸
│   ├─ art/            美術類：characters（人物）、monsters（怪物）、myths（迷思怪）、
│   │                  spirits（知識精靈）、items（物品）共 5 包
│   ├─ story/          劇情類：prologue（序章）、chapter1～5、epilogue（尾聲）共 7 包
│   └─ music/          音樂類：43 首背景音樂與 loops.json（循環點）
│
├─ src/                程式原始碼（依類別分資料夾）
│   ├─ core/           核心：存檔、音樂音效、素材載入、轉場
│   ├─ art/            美術：人物頭像、圖示、地圖圖塊、3D 紙偶、圖鑑拼圖
│   ├─ data/           資料：怪物、物品、地圖、人名、題目轉換、題庫 bank.js
│   ├─ story/          劇情：台詞、逐句分鏡、鏡頭導演、劇情流程
│   ├─ ui/             介面：對話框與答題、研究實驗、主選單與遊戲流程
│   ├─ battle/         戰鬥
│   ├─ cloud/          連線：登入、存檔、老師後台
│   ├─ teacher/        教師測試台
│   └─ shell/          頁面外框：head.html、body.html、style.css、three.min.js
│
├─ tools/
│   ├─ build.py        組建：src/ → game/ 與三個入口頁
│   └─ pack.py         素材打包：content/ 的單張圖 ⇄ assets/ 的素材包
│
├─ gas/                Google Apps Script 後端（只處理師生資料）
│   ├─ Code.gs
│   └─ appsscript.json
└─ docs/部署說明.md
```

## 常用指令

```bash
python3 tools/build.py          # 改了 src/ 之後：重新產生 game/ 與入口頁
python3 tools/build.py --min    # 上線前：壓縮程式（需要 Node.js）
python3 tools/build.py --release "版本名稱"   # 每次推送更新前：更新登入畫面上的版本名稱與修正日期
python3 tools/pack.py unpack    # 要改圖：把素材包拆成 content/ 底下的單張 .webp
python3 tools/pack.py pack      # 改好圖：重新打包到 assets/，並更新 manifest.json
python3 -m http.server 8000     # 本機測試：瀏覽器打開 http://localhost:8000
```

程式檔名前面的編號（例如 `16_story.js`）決定載入順序，搬資料夾不影響順序。
新增程式檔時，取一個介於前後兩個檔案之間的編號即可。

`content/` 是改圖時的暫存資料夾，已列在 `.gitignore`，不會上傳。
