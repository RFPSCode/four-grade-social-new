// ===== 守鐘人：喚醒四時鐘（HD-2D 版）遊戲資料 =====
// 康軒 4上 社會 第三單元〈家鄉的生活〉3-1、3-2，第四單元〈家鄉的節慶與節日〉4-1、4-2、4-3
const ELEM = {
  phys: "一般",
  faith: "信仰",
  street: "老街",
  nature: "自然",
  fest: "節慶",
  truth: "真相",
 };
const CH_NAMES = [
  "序章　靜止的一秒",
  "第一章　千願之島",
  "第二章　簷下長街",
  "第三章　晨昏之田",
  "第四章　長夜無節",
  "第五章　四時之巔",
 ];
const CH_ACT = ["3-1", "3-1", "3-2", "4-1", "4-2", "4-3"];
const LV_CAP = [3, 7, 11, 16, 21, 26];
const expToNext = (t) => 8 + t * t * 5;
const CONCEPT_NAMES = {
  "3-1:tribe": "原住民族信仰祖靈與神靈，用祭典表達敬畏",
  "3-1:han": "漢人信仰土地公、媽祖等神明，興建廟宇",
  "3-1:modern": "宗教信仰與現代生活（教會、環保祭祀）",
  "3-1:respect": "尊重與包容不同的信仰",
  "3-2:form": "老街多在廟口、港口等人潮聚集處形成",
  "3-2:feat": "老街的特色：騎樓、街屋前店後住",
  "3-2:change": "交通改變、港口淤積，老街沒落",
  "3-2:keep": "老街的保存與活化",
  "3-2:culture": "家鄉的多元文化（新住民、族群圖紋）",
  "4-1:nature": "傳統作息配合自然：日出而作、依季節農事",
  "4-1:tribe": "原住民族的曆法與歲時（木刻畫曆、飛魚季、冬獵）",
  "4-1:lunar": "農曆、節氣與農民曆",
  "4-1:solar": "現代作息依陽曆：星期制、週休二日",
  "4-2:han": "漢人的傳統節慶與習俗（多依農曆）",
  "4-2:tribe": "原住民族的祭典與意義",
  "4-2:respect": "尊重祭典的禮儀與意義",
  "4-2:mean": "傳統節慶的意義與改變",
  "4-3:life": "人生不同階段的節日",
  "4-3:job": "與職業有關的節日",
  "4-3:nation": "國家重要的紀念日",
  "4-3:world": "多元文化與國際節日",
 };
// 依關鍵字替題目貼觀念標籤（題庫沒有 c 欄位時使用）
const CONCEPT_KW = {
  "3-1": [
   ["3-1:respect", /尊重|包容|不同的信仰|不同宗教|和睦|嘲笑|多元/],
   ["3-1:modern", /教會|教堂|禮拜|基督|天主|牧師|現代|環保|紙錢|燒香|線上|網路|佛教|道教|伊斯蘭|宗教/],
   ["3-1:han", /土地公|媽祖|福德|廟|神明|漢人|關公|觀音|遶境|拜拜|香/],
   ["3-1:tribe", /祖靈|神靈|祭典|泰雅|排灣|鄒|五年祭|戰祭|彩虹橋|原住民|部落|祭/],
  ],
  "3-2": [
   ["3-2:culture", /新住民|移工|多元|圖紋|百步蛇|菱形|大船之眼|外國|族群|飲食/],
   ["3-2:keep", /保存|活化|修復|觀光|維護|整修|古蹟|文化資產|老屋/],
   ["3-2:change", /沒落|淤積|鐵路|公路|交通|變遷|改變|衰退|轉變|人口外移/],
   ["3-2:feat", /騎樓|街屋|店面|住家|前店後|特色|建築|立面|牌樓|紅磚|閩南|巴洛克/],
   ["3-2:form", /形成|廟|港|市集|商店街|人潮|聚集|河運|渡口|發展/],
  ],
  "4-1": [
   ["4-1:tribe", /布農|木刻|畫曆|達悟|雅美|飛魚|魯凱|獵|原住民|招魚|收藏祭|終食祭/],
   ["4-1:lunar", /農曆|節氣|農民曆|宜|忌|二十四|月亮|陰曆/],
   ["4-1:solar", /陽曆|國曆|星期|週休|行事曆|上班|上學|現代|夜間|24|便利商店|休閒/],
   ["4-1:nature", /日出|日入|季節|自然|農事|插秧|收割|傳統|天亮|天黑|作息/],
  ],
  "4-2": [
   ["4-2:respect", /尊重|邀請|隨意|態度|禮儀|觀光客|禁忌|不可以/],
   ["4-2:tribe", /祭|原住民|阿美|卑南|邵|賽夏|太魯閣|噶瑪蘭|撒奇萊雅|賽德克|拉阿魯哇|卡那卡那富|小米/],
   ["4-2:mean", /意義|團圓|感恩|改變|變化|傳承|為什麼/],
   ["4-2:han", /春節|除夕|元宵|清明|端午|中元|中秋|重陽|冬至|粽|湯圓|月餅|龍舟|艾草|普渡|掃墓|燈|圍爐|農曆/],
  ],
  "4-3": [
   ["4-3:world", /耶誕|聖誕|外來|新住民|潑水|開齋|國際|世界|地球|情人|萬聖|文化/],
   ["4-3:nation", /國慶|開國|和平紀念|國家|紀念日|元旦|雙十|行憲/],
   ["4-3:job", /教師|護士|警察|記者|軍人|勞動|職業|行業|農民節|醫師|工作/],
   ["4-3:life", /兒童|母親|父親|青年|婦女|重陽|敬老|人生|階段|學生/],
  ],
 };
function conceptOf(q) {
 const rules = CONCEPT_KW[q.act] || [];
 const text = [q.q, (q.o || []).join(" "), (q.left || []).join(" "), (q.right || []).join(" "), q.exp || "", q.ref || ""].join(" ");
 for (const [c, re] of rules) if (re.test(text)) return c;
 return rules.length ? rules[rules.length - 1][0] : q.act + ":misc";
}

// ---------- 隊伍 ----------
const MEMBERS = {
  me: { name: null, hp: [42, 8], mp: [12, 3], atk: [10, 2.2], def: [6, 1.5], spd: [8, 1], skills: ["ink", "seasons"] },
  wadan: { name: "瓦旦", hp: [46, 9], mp: [12, 2.6], atk: [10, 2.3], def: [7, 1.6], spd: [10, 1.2], skills: ["arrow", "ancestor", "millet"] },
  yan: { name: "簷簷", hp: [52, 10], mp: [10, 2], atk: [8, 2], def: [10, 2.2], spd: [6, 0.8], skills: ["tile", "arcade"] },
  li: { name: "小曆", hp: [34, 6.5], mp: [20, 4], atk: [8, 1.8], def: [5, 1.2], spd: [11, 1.3], skills: ["solar", "almanac", "moon"] },
  deng: { name: "燈燈", hp: [40, 8], mp: [18, 3.5], atk: [9, 2.1], def: [6, 1.4], spd: [10, 1.2], skills: ["riddle", "thousand", "warm"] },
 };
const SKILLS = {
  ink: { name: "知識之筆", el: "truth", mp: 3, pow: 1.5, desc: "把弄清楚的事寫下來：真相像墨水一樣，抹不掉。" },
  seasons: { name: "四季輪轉", el: "truth", mp: 6, pow: 0.95, all: 1, desc: "春夏秋冬輪流來，每一天都不一樣。光輪掃過所有敵人。" },
  respect: { name: "尊重之歌", el: "faith", mp: 5, pow: 1.0, all: 1, learnCh: 2, desc: "聽懂別人在祈求什麼，就不會互相怪罪。歌聲傳遍全場。" },
  arrow: { name: "山林之箭", el: "nature", mp: 3, pow: 1.45, desc: "泰雅獵人看天、看山、看風向。一箭射中一個敵人。" },
  ancestor: { name: "祖靈之眼", el: "faith", mp: 5, pow: 0.95, all: 1, desc: "菱形紋是祖先的眼睛，看顧著族人。光從每一格菱形照向全部敵人。" },
  millet: { name: "小米糕分享", el: "heal", mp: 4, pow: 0.45, desc: "收成要和大家分享。回復一位同伴的體力。" },
  tile: { name: "瓦片飛擊", el: "street", mp: 3, pow: 1.45, desc: "老街屋頂上的紅瓦，記得一百年的雨聲。" },
  arcade: { name: "騎樓長廊", el: "street", mp: 5, pow: 0.95, all: 1, desc: "一間接一間的騎樓連成長廊，下雨不濕鞋。屋簷壓向全部敵人。" },
  solar: { name: "節氣之光", el: "nature", mp: 3, pow: 1.4, clear: 1, desc: "清明、穀雨、夏至……節氣跟著太陽走。一道光打向一個敵人，也能驅散刺眼的強光。" },
  almanac: { name: "農民曆翻頁", el: "nature", mp: 6, pow: 0.95, all: 1, clear: 1, desc: "一頁一天，宜什麼、忌什麼都寫著。書頁像風一樣捲過全部敵人。" },
  moon: { name: "月圓之光", el: "heal", mp: 5, pow: 0.25, all: 1, desc: "農曆十五，月亮最圓。溫柔的月光回復全體體力。" },
  riddle: { name: "燈謎火花", el: "fest", mp: 3, pow: 1.5, desc: "元宵猜燈謎，猜中了就亮起來。" },
  thousand: { name: "千燈齊放", el: "fest", mp: 7, pow: 1.05, all: 1, learnCh: 4, desc: "每一盞燈都是不同的節日：兔子、飛魚、小米、花環。千盞燈照亮全場。" },
  warm: { name: "湯圓暖心", el: "heal", mp: 4, pow: 0.5, desc: "冬至、元宵都要吃湯圓，圓圓的代表團圓。大幅回復一位同伴。" },
  // ---- 升級學會的新屬性招式（對應各章怪物的弱點） ----
  streetnote: { name: "老街筆記", el: "street", mp: 3, pow: 1.45, desc: "把騎樓、廟口市集、前店後住都記下來：老街的故事寫進筆記，就不會被拆掉。" },
  solarbook: { name: "節氣手帳", el: "nature", mp: 6, pow: 0.95, all: 1, desc: "插秧、施肥、收割都跟著節氣：手帳一翻，節氣的風捲過全部敵人。" },
  festink: { name: "節慶彩墨", el: "fest", mp: 4, pow: 1.5, desc: "用五種顏色寫下除夕、元宵、清明、端午、中秋：每個節日都有自己的意義。" },
  tribefire: { name: "祭典火光", el: "fest", mp: 6, pow: 0.95, all: 1, desc: "戰祭、五年祭、大獵祭、飛魚祭……每個族群都有自己的祭典。火光照亮全場。" },
  rainbow: { name: "彩虹橋誓約", el: "truth", mp: 4, pow: 1.55, desc: "遵守祖訓的人才能走過彩虹橋：說出真相，就是最堅定的誓約。" },
  courtyard: { name: "稻埕曬穀", el: "nature", mp: 3, pow: 1.45, desc: "老街後面的稻埕曬滿穀子：農事跟著季節走，太陽就是最好的幫手。" },
  templebell: { name: "廟口鐘聲", el: "faith", mp: 6, pow: 0.95, all: 1, desc: "廟口人潮多，形成了市集和老街。鐘聲提醒大家互相尊重，傳遍全場。" },
  plaque: { name: "百年匾額", el: "truth", mp: 4, pow: 1.55, desc: "店門口的老匾額寫著開店的年分：老街的歷史是真的，不能隨便拆掉。" },
  festpage: { name: "佳節翻頁", el: "fest", mp: 3, pow: 1.45, desc: "除夕、元宵、端午、中秋照農曆；清明照國曆。翻到哪一頁，就過哪一個節日。" },
  caltruth: { name: "曆法真相", el: "truth", mp: 7, pow: 1.0, all: 1, desc: "現代節日大多照陽曆，傳統節慶照農曆：分清楚兩種曆法，真相照向全部敵人。" },
  temple: { name: "廟會鑼鼓", el: "faith", mp: 6, pow: 1.0, all: 1, desc: "農閒時節迎神廟會，鑼鼓聲讓大家歇下鋤頭一起慶祝。鼓聲震動全場。" },
  sortday: { name: "節日分類", el: "truth", mp: 4, pow: 1.55, desc: "職業的節日、宗教文化的節日、紀念的節日：分對類，迷思就藏不住。" },
 };
// 升到幾級學會哪一招（每章首領的弱點都有隊員能打）
const LEVEL_SKILLS = {
  me: [[8, "streetnote"], [13, "solarbook"], [18, "festink"]],
  wadan: [[16, "tribefire"], [21, "rainbow"]],
  yan: [[12, "courtyard"], [15, "templebell"], [21, "plaque"]],
  li: [[17, "festpage"], [22, "caltruth"]],
  deng: [[20, "temple"], [23, "sortday"]],
 };
const BASIC_MOVE = {
  me: { el: "truth", col: "#ffe9a8", names: ["鋼筆點擊", "筆尖連擊", "墨痕迴旋", "四時流光筆"] },
  wadan: { el: "nature", col: "#bfe7a0", names: ["山刀揮砍", "獵人連擊", "山風迴旋", "祖靈山嵐擊"] },
  yan: { el: "street", col: "#f0b090", names: ["屋簷撞擊", "瓦片連打", "紅磚迴旋", "百年騎樓擊"] },
  li: { el: "nature", col: "#ffd6a0", names: ["紙頁拍擊", "日曆連翻", "節氣迴旋", "二十四節氣舞"] },
  deng: { el: "fest", col: "#ffc070", names: ["燈籠敲擊", "燈火連擊", "花燈迴旋", "千燈流星"] },
 };
const MOVE_LV = [1, 7, 13, 20];
const moveTier = (t) => MOVE_LV.reduce((e, a, s) => (t >= a ? s : e), 0);
const SKILL_TIERS = {
  ink: ["知識之筆", "真知之筆", "明理之筆", "四時真言筆"],
  seasons: ["四季輪轉", "四季迴光", "四季長輪", "四時大輪轉"],
  respect: ["尊重之歌", "和鳴之歌", "千願之歌", "萬島同聲"],
  arrow: ["山林之箭", "疾風之箭", "雲豹之箭", "祖靈破曉箭"],
  ancestor: ["祖靈之眼", "祖靈之光", "祖靈守望", "彩虹橋之光"],
  millet: ["小米糕分享", "小米豐收", "小米滿倉", "豐年祝福"],
  tile: ["瓦片飛擊", "紅瓦連擊", "千瓦飛舞", "百年瓦雨"],
  arcade: ["騎樓長廊", "長廊連簷", "千簷長街", "萬家騎樓"],
  solar: ["節氣之光", "清明之光", "夏至之光", "二十四節氣光"],
  almanac: ["農民曆翻頁", "農民曆疾翻", "農民曆風暴", "歲時萬年曆"],
  moon: ["月圓之光", "滿月之光", "中秋月華", "千里共嬋娟"],
  riddle: ["燈謎火花", "燈謎煙火", "燈謎連環", "元宵萬燈謎"],
  thousand: ["千燈齊放", "萬燈齊放", "滿天花燈", "天燈銀河"],
  warm: ["湯圓暖心", "湯圓團圓", "冬至暖湯", "團圓之宴"],
  streetnote: ["老街筆記", "老街圖記", "老街長卷", "百年老街誌"],
  solarbook: ["節氣手帳", "節氣疾書", "節氣長風", "二十四節氣書"],
  festink: ["節慶彩墨", "節慶彩虹墨", "五節彩墨", "歲時彩墨"],
  tribefire: ["祭典火光", "祭典火焰", "千族祭火", "十六族聖火"],
  rainbow: ["彩虹橋誓約", "彩虹橋之誓", "彩虹長橋", "祖靈彩虹橋"],
  courtyard: ["稻埕曬穀", "稻埕金浪", "稻埕豐收", "金色稻埕"],
  templebell: ["廟口鐘聲", "廟口晨鐘", "廟口鐘鳴", "百年廟鐘"],
  plaque: ["百年匾額", "金字匾額", "老店匾額", "百年老招牌"],
  festpage: ["佳節翻頁", "佳節疾翻", "佳節連頁", "歲時佳節曆"],
  caltruth: ["曆法真相", "雙曆真相", "曆法明鏡", "四時真曆"],
  temple: ["廟會鑼鼓", "廟會鼓陣", "迎神鑼鼓", "百年廟會"],
  sortday: ["節日分類", "節日明分", "節日歸類", "萬節真相"],
 };
const MOVE_ICON = ["", "★", "★★", "★★★"];
// ---------- 迷思怪（說服後變成精靈） ----------
const MYTH_SRC = [{"id": "m1a", "ch": 1, "name": "只拜一家怪", "color": "#9a86c0", "shape": 0, "claim": "每個人應該只跟同一種信仰的人往來，跟別人來往會不虔誠。", "obs": "廣場上，教堂的牧師幫廟公把供桌搬回廟裡；廟公送了一籃橘子到教堂。", "right": "大多數宗教都鼓勵人修身養性，面對不同信仰，應該尊重與包容，照樣可以當好鄰居。", "wrongs": [["信仰不同的人一定合不來，所以要分開住。", "證據裡，牧師和廟公互相幫忙，這個說法跟觀察到的事情不合。"], ["只要不說話，就不會有問題。", "這沒有推翻怪物的說法，只是在躲開問題。"]], "cause": "對不熟悉的信仰感到陌生，就容易以為彼此不能相處。", "wcause": ["因為信仰不同的人說的話完全聽不懂。", "因為神明規定不能和別人說話。"], "sp": {"name": "和鄰精", "kind": "heal", "el": null, "pow": 0.35, "all": 1, "tag": "包容"}}, {"id": "m1b", "ch": 1, "name": "濃煙比大怪", "color": "#a79a8a", "shape": 2, "claim": "燒越多香和金紙，才越有誠意！減少燒香就是不尊重傳統。", "obs": "廟埕的公告寫著：「本廟響應環保，一爐一香，雙手合十一樣虔誠。」廟前的空氣比以前清新。", "right": "減少燒香和紙錢可以減少空氣汙染和資源浪費；雙手合十也能表達誠敬，這種做法值得鼓勵。", "wrongs": [["廟宇應該全部禁止燒香。", "廟方是「減少」而不是全部禁止，這個說法太極端了。"], ["香越貴越有誠意。", "誠意跟香的數量或價錢無關，這沒有推翻怪物。"]], "cause": "以前大家習慣用燒香表示虔誠，所以有人覺得改變就是不尊重。", "wcause": ["因為香燒得越多，神明才看得到。", "因為紙錢越貴，誠意就越多。"], "sp": {"name": "清風香精", "kind": "buff", "el": "def", "pow": 3, "all": 0, "tag": "環保"}}, {"id": "m1c", "ch": 1, "name": "名字搞混怪", "color": "#c0a060", "shape": 1, "claim": "媽祖就是福德正神，田邊那座小廟拜的也是媽祖。", "obs": "田埂旁的小廟匾額寫著「福德祠」，廟裡老伯說：「這裡拜土地公，保佑田裡豐收。」", "right": "土地公又叫福德正神，土地公廟是臺灣最常見的廟宇；媽祖是另一位神明，很多人在出海前會祭拜祂。", "wrongs": [["兩位都是神明，名字叫錯也沒關係。", "名字代表不同的信仰對象，把祂們搞混，就沒有說出正確的事實。"], ["福德正神是教堂裡的神明。", "證據裡的福德祠是一座廟，不是教堂。"]], "cause": "兩位都是家鄉常見的神明，名字容易記混。", "wcause": ["因為所有神明其實都是同一位。", "因為廟都長得一樣，拜誰都可以。"], "sp": {"name": "福德精", "kind": "atk", "el": "faith", "pow": 1.9, "all": 0, "tag": "漢人信仰"}}, {"id": "m1d", "ch": 1, "name": "老規矩過期怪", "color": "#8aa0b0", "shape": 0, "claim": "原住民族的祭典是以前的事，現在大家都和平相處，早就不舉行了。", "obs": "一張部落的海報：「今年戰祭在男子聚會所舉行，邀請族人回鄉一起團結祈福。」", "right": "鄒族現在仍舉行戰祭，祈求天神保佑和祝福，也有團結族人的意義。", "wrongs": [["祭典都是給觀光客看的表演。", "證據說的是族人回鄉團結祈福，不是表演。"], ["只有很老的人才會參加。", "海報邀請的是所有族人，這沒有推翻怪物的說法。"]], "cause": "對原住民族的祭典了解不多，以為已經消失。", "wcause": ["因為祭典已經被法律禁止了。", "因為族人都搬去城市，沒有人會回來。"], "sp": {"name": "戰祭精", "kind": "atk", "el": "faith", "pow": 1.3, "all": 1, "tag": "原住民族信仰"}}, {"id": "m1e", "ch": 1, "name": "反過來怪", "color": "#b07a90", "shape": 2, "claim": "泰雅族的訓誡是男生學織布、女生學打獵。", "obs": "雅外奶奶的織布機旁掛著一把獵刀，奶奶說：「這是我哥哥的，我負責織布，他負責上山。」", "right": "泰雅族祖先的訓誡是男生學打獵、女生學織布，遵守的人才能走過彩虹橋和祖先相聚。", "wrongs": [["泰雅族人不用學任何技能。", "證據裡奶奶和哥哥各有負責的技能，這個說法不對。"], ["訓誡是可以隨便改的。", "這沒有說出訓誡本來的內容，沒有推翻怪物。"]], "cause": "只聽過「打獵」和「織布」兩個詞，卻記反了誰學哪一項。", "wcause": ["因為以前男生力氣比較小，所以織布。", "因為訓誡每一年都會換一次。"], "sp": {"name": "彩虹精", "kind": "heal", "el": null, "pow": 0.5, "all": 0, "tag": "祖訓"}}, {"id": "m1f", "ch": 1, "name": "五年記錯怪", "color": "#7aa08a", "shape": 1, "claim": "五年祭是鄒族的祭典，因為祖靈每五年會來看鄒族人。", "obs": "從南方來的客人說：「在我們排灣族的家鄉，每五年會用刺球迎接祖靈回來。」", "right": "五年祭是排灣族的祭典，族人相信祖靈每五年回到部落探望子孫，藉此感謝和追念祖先。", "wrongs": [["五年祭和戰祭是同一個祭典。", "兩個祭典的族群和意義都不同，這個說法不正確。"], ["所有原住民族都有五年祭。", "證據說的是排灣族，這沒有指出正確的族群。"]], "cause": "原住民族的祭典很多，族群和祭典名稱容易配錯。", "wcause": ["因為所有原住民族的祭典都是五年一次。", "因為五年祭是給觀光客看的表演。"], "sp": {"name": "刺球精", "kind": "atk", "el": "faith", "pow": 2.0, "all": 0, "tag": "五年祭"}}, {"id": "m2a", "ch": 2, "name": "騎樓霸佔怪", "color": "#b08a6a", "shape": 2, "claim": "騎樓是用來停機車、讓攤販擺攤的地方。", "obs": "午後雷陣雨，一排人站在騎樓下躲雨，店家把貨物往內收，讓出走道。", "right": "騎樓主要是讓顧客和行人遮陽避雨的地方。", "wrongs": [["騎樓是店家的倉庫。", "證據裡店家把貨物往內收，讓出走道給人走。"], ["騎樓只是裝飾。", "證據顯示騎樓真的能擋雨，這沒有說出它的用途。"]], "cause": "現在常看到騎樓被停滿車，就以為那是它的用途。", "wcause": ["因為騎樓是政府蓋的停車場。", "因為騎樓越擠，生意越好。"], "sp": {"name": "騎樓精", "kind": "shield", "el": "street", "pow": 1.4, "all": 0, "tag": "遮陽避雨"}}, {"id": "m2b", "ch": 2, "name": "拆光光怪", "color": "#a07050", "shape": 0, "claim": "老街太舊了，全部拆掉蓋大樓，才跟得上時代！", "obs": "老街口的導覽牌：「本街屋已修復保存，每年吸引許多遊客，帶動附近店家的生意。」", "right": "老街是家鄉重要的文化特色，應該適當維護和保存，不適合全部拆除。", "wrongs": [["老街應該完全不准任何人進去。", "保存不是關起來，證據裡遊客照樣能參觀。"], ["舊的東西都比新的好。", "這只是換一種極端說法，沒有說出老街的價值。"]], "cause": "只看到房子舊，沒有想到老街的歷史和文化。", "wcause": ["因為舊房子一定比新房子危險。", "因為老街沒有任何人想去。"], "sp": {"name": "老屋精", "kind": "buff", "el": "def", "pow": 3, "all": 0, "tag": "保存"}}, {"id": "m2c", "ch": 2, "name": "只能買賣怪", "color": "#c08a5a", "shape": 1, "claim": "老街只做生意，店家都住在別的地方。", "obs": "傍晚，布行老闆收了店，走到店鋪後面煮晚餐，二樓的窗戶亮起燈。", "right": "老街的店鋪兼具買賣和居住的功能，店鋪後方或樓上就是商家生活起居的地方。", "wrongs": [["老街的店都是空房子。", "證據裡老闆在後面煮飯、樓上亮燈，有人住。"], ["商家晚上睡在騎樓。", "證據說的是後方和二樓，這不是正確的說法。"]], "cause": "白天只看到店面，沒看到店鋪後面和樓上。", "wcause": ["因為以前的人都住在山上，只下山做生意。", "因為店鋪後面全部都是倉庫。"], "sp": {"name": "街屋精", "kind": "mp", "el": null, "pow": 12, "all": 1, "tag": "前店後住"}}, {"id": "m2d", "ch": 2, "name": "廟口冷清怪", "color": "#9a8070", "shape": 2, "claim": "廟宇要莊嚴安靜，所以廟附近不會形成市集。", "obs": "一張舊照片：祖師廟前擠滿了賣菜、賣布的攤子，照片說明寫「廟口市集，百年前」。", "right": "廟宇附近人潮多，比較容易形成市集和商店街，很多老街就是這樣發展起來的。", "wrongs": [["市集一定在港口，不會在廟口。", "證據裡的市集就在廟前。"], ["廟宇附近不准做生意。", "照片顯示廟口真的有市集，這個說法不對。"]], "cause": "把「廟裡要莊嚴」和「廟外的街道」混為一談。", "wcause": ["因為神明不喜歡熱鬧，會把攤販趕走。", "因為廟一定蓋在沒人的山上。"], "sp": {"name": "廟口精", "kind": "atk", "el": "street", "pow": 1.3, "all": 1, "tag": "老街形成"}}, {"id": "m2e", "ch": 2, "name": "自給自足怪", "color": "#8a9a6a", "shape": 0, "claim": "以前的人什麼都自己做，根本不用跟別人買東西。", "obs": "老街的米店掌櫃說：「我阿公那時候，山上的人挑竹筍來換鹽和布，一路走到這條街。」", "right": "先民除了自給自足，很多日常用品還是要到市集或商店街和別人交換或購買。", "wrongs": [["以前的人都不用吃鹽。", "證據裡山上的人還特地來換鹽。"], ["以前的人只用錢買東西，不會交換。", "證據說的是用竹筍換鹽和布，這不正確。"]], "cause": "以為以前的生活很簡單，就什麼都能自己做。", "wcause": ["因為以前的東西都是從天上掉下來的。", "因為以前的人不需要吃飯穿衣。"], "sp": {"name": "市集精", "kind": "mp", "el": null, "pow": 10, "all": 1, "tag": "交換"}}, {"id": "m2f", "ch": 2, "name": "外來禁止怪", "color": "#b0606a", "shape": 1, "claim": "街上開了印尼薑黃飯和越南河粉，會破壞老街的傳統，應該禁止！", "obs": "河粉店的老闆娘用臺語跟老顧客聊天，隔壁的糕餅店也開始賣「香茅口味」的新點心。", "right": "不同文化的商店讓家鄉的街道呈現多元的風貌，我們可以欣賞和尊重。", "wrongs": [["外來的東西一定比較好吃。", "這只是喜好，沒有說出多元文化的意義。"], ["老街只能賣一種東西。", "這和證據裡店家互相學習的情形不合。"]], "cause": "擔心新的東西會讓舊的消失。", "wcause": ["因為外國的食物會讓老街的房子倒掉。", "因為只有一種文化的地方才叫家鄉。"], "sp": {"name": "多元精", "kind": "atk", "el": "street", "pow": 1.9, "all": 0, "tag": "多元文化"}}, {"id": "m3a", "ch": 3, "name": "從來不變怪", "color": "#c0b050", "shape": 0, "claim": "大家現在還是「日出而作，日入而息」，作息從來沒變過。", "obs": "鎮上的便利商店整夜亮著燈，夜班護理師剛下班，太陽才要升起。", "right": "現代的生活作息改變了，不再只是日出而作、日入而息，很多人依照工作時間和陽曆安排生活。", "wrongs": [["現代人都不工作了。", "證據裡的護理師剛下夜班，還是在工作。"], ["太陽不再升起了。", "這不合常理，也沒有推翻怪物的說法。"]], "cause": "只想到務農的生活，沒注意到現代各行各業的作息。", "wcause": ["因為現代的太陽不會再下山了。", "因為大家都不需要睡覺了。"], "sp": {"name": "作息精", "kind": "heal", "el": null, "pow": 0.35, "all": 1, "tag": "現代作息"}}, {"id": "m3b", "ch": 3, "name": "看心情種田怪", "color": "#a0b070", "shape": 2, "claim": "以前的農人心情好就下田，心情不好就在家休息。", "obs": "農家牆上的農民曆圈著「穀雨：插秧」「白露：收割」，旁邊寫滿了農事筆記。", "right": "傳統的農事是配合四季的變化進行，插秧、施肥、收割都有適合的時間。", "wrongs": [["農人每天都在田裡，從不休息。", "證據說的是依季節安排，這個說法也不正確。"], ["農民曆是用來算星座的。", "證據裡農民曆是安排農事的，這不對。"]], "cause": "不知道農事和季節、氣候的關係。", "wcause": ["因為以前的田不管什麼時候種都會長。", "因為以前沒有季節變化。"], "sp": {"name": "四季精", "kind": "atk", "el": "nature", "pow": 1.3, "all": 1, "tag": "依季節農事"}}, {"id": "m3c", "ch": 3, "name": "星座擇日怪", "color": "#b090c0", "shape": 1, "claim": "爺爺奶奶那時候要挑結婚的好日子，都是翻星座表。", "obs": "阿嬤從抽屜拿出一本紅色小冊子，翻到「宜嫁娶」那一頁，說：「我們那時候都看這個。」", "right": "以前的人會翻查農民曆來選擇嫁娶的日子，農民曆是依照農曆安排生活作息的依據。", "wrongs": [["以前的人結婚不用選日子。", "證據裡阿嬤真的翻冊子選日子。"], ["以前的人用手機查日子。", "那時候沒有手機，不合理。"]], "cause": "把現代常聽到的星座，和以前的農民曆搞混了。", "wcause": ["因為星座表是農民曆的另一個名字。", "因為以前的人每天都翻星座雜誌。"], "sp": {"name": "農民曆精", "kind": "mp", "el": null, "pow": 14, "all": 1, "tag": "農民曆"}}, {"id": "m3d", "ch": 3, "name": "曆法搶功怪", "color": "#8ab0a0", "shape": 0, "claim": "原住民族最早住在臺灣，所以農曆是原住民族發明的。", "obs": "布農族的長老拿出一塊刻滿圖案的木板：「這是我們的木刻畫曆，記錄什麼時候播種、什麼時候打獵。」", "right": "農曆是漢人祖先發明的；布農族有自己的木刻畫曆，用來安排祭典和農事。", "wrongs": [["原住民族沒有任何曆法。", "證據裡布農族就有木刻畫曆。"], ["木刻畫曆就是農民曆。", "兩者是不同族群、不同的作息依據。"]], "cause": "以為「最早」就代表「什麼都是他們發明的」。", "wcause": ["因為所有曆法都是同一個人發明的。", "因為布農族沒有記錄時間的方法。"], "sp": {"name": "木刻精", "kind": "atk", "el": "nature", "pow": 2.0, "all": 0, "tag": "木刻畫曆"}}, {"id": "m3e", "ch": 3, "name": "全面農曆怪", "color": "#c08060", "shape": 2, "claim": "現在各行各業都還是完全照農曆在安排工作。", "obs": "學校的行事曆寫著「8月30日開學」「週六、週日放假」，上面一個農曆日期都沒有。", "right": "現代人多半依照陽曆安排生活和工作；農曆仍用在傳統節慶等地方。", "wrongs": [["現代人完全不用農曆了。", "過年、端午等節慶仍照農曆，這也太極端。"], ["學校是照星期幾隨便開學。", "證據裡開學日寫的是陽曆日期。"]], "cause": "看到家裡還有農民曆，就以為大家都照它工作。", "wcause": ["因為陽曆已經被廢除了。", "因為上班上學都是看月亮決定的。"], "sp": {"name": "陽曆精", "kind": "shield", "el": "nature", "pow": 1.4, "all": 0, "tag": "陽曆"}}, {"id": "m3f", "ch": 3, "name": "休假無聊怪", "color": "#90a0c0", "shape": 1, "claim": "週休二日以後，工作和生活都變得更沒有變化了。", "obs": "週末，一家人去溪邊烤肉、去圖書館借書，週一大家精神飽滿地上班上學。", "right": "週休二日讓工作和休閒互相調劑，生活內容更豐富。", "wrongs": [["週休二日是讓大家整天睡覺。", "證據裡一家人出門活動，不是整天睡覺。"], ["週休二日讓工作變少，所以不好。", "這沒有說出它讓生活更豐富的效果。"]], "cause": "只想到少上兩天班，沒想到休閒帶來的好處。", "wcause": ["因為放假的時候不准出門。", "因為週休二日以後工作就消失了。"], "sp": {"name": "週休精", "kind": "buff", "el": "atk", "pow": 3, "all": 0, "tag": "休閒"}}, {"id": "m4a", "ch": 4, "name": "沒空過節怪", "color": "#6a7ac0", "shape": 0, "claim": "以前農事那麼忙，一年到頭根本沒時間過節。", "obs": "博物館的展示牌：「農閒時節，村裡舉辦迎神廟會，大家歇下鋤頭一起慶祝。」", "right": "漢人會利用農閒的時候舉辦節慶活動，節慶也讓辛苦的生活有了休息和團聚。", "wrongs": [["以前的人每天都在過節。", "證據說的是農閒時才慶祝，這太誇張。"], ["以前的節日都在農忙時。", "證據寫的是農閒時節。"]], "cause": "只想到農事辛苦，沒想到節慶和農閒的關係。", "wcause": ["因為以前的人不喜歡團聚。", "因為節慶都是最近才發明的。"], "sp": {"name": "農閒精", "kind": "heal", "el": null, "pow": 0.5, "all": 0, "tag": "節慶意義"}}, {"id": "m4b", "ch": 4, "name": "花燈亂放怪", "color": "#c08a3a", "shape": 1, "claim": "賞花燈、吃元宵是除夕和中元節的活動。", "obs": "燈燈提著兔子燈說：「每年正月十五，街上掛滿花燈，阿嬤會煮湯圓給我吃！」", "right": "賞花燈、吃元宵是農曆一月十五日元宵節的傳統活動。", "wrongs": [["花燈是端午節掛的。", "證據說的是正月十五。"], ["元宵節沒有任何活動。", "證據裡有花燈和湯圓。"]], "cause": "節日很多，活動容易配錯。", "wcause": ["因為花燈只能在下雨天點。", "因為元宵節和除夕是同一天。"], "sp": {"name": "花燈精", "kind": "atk", "el": "fest", "pow": 1.9, "all": 0, "tag": "元宵節"}}, {"id": "m4c", "ch": 4, "name": "艾草走錯怪", "color": "#7aa06a", "shape": 2, "claim": "門口插艾草，是清明節最主要的活動。", "obs": "壁畫上畫著龍舟競渡、門口插著艾草和菖蒲，旁邊寫著「五月五」。", "right": "插艾草、划龍舟是端午節的活動；清明節是祭拜祖先、追思親人的日子。", "wrongs": [["清明節要划龍舟。", "划龍舟是端午節，證據寫的是五月五。"], ["艾草只是裝飾，跟節日無關。", "這沒有說出艾草屬於哪個節日。"]], "cause": "清明和端午時間接近，容易混在一起。", "wcause": ["因為艾草只長在墳墓旁邊。", "因為清明節要划龍舟。"], "sp": {"name": "艾草精", "kind": "shield", "el": "fest", "pow": 1.4, "all": 0, "tag": "端午節"}}, {"id": "m4d", "ch": 4, "name": "曆法一把抓怪", "color": "#a07ab0", "shape": 0, "claim": "清明節、端午節、中秋節都是照農曆日期過的。", "obs": "月曆上，清明節每年都落在陽曆四月四日或五日左右；端午和中秋的陽曆日期卻年年不同。", "right": "清明節是配合國曆（陽曆）日期的節日；端午節和中秋節才照農曆日期。", "wrongs": [["三個節日都照陽曆。", "證據裡端午、中秋的陽曆日期年年不同，是照農曆。"], ["節日日期是每年抽籤的。", "這不合理。"]], "cause": "以為傳統節日一定都照農曆。", "wcause": ["因為所有節日都是同一種曆法。", "因為清明節每年日期都差很多。"], "sp": {"name": "清明精", "kind": "atk", "el": "fest", "pow": 1.3, "all": 1, "tag": "清明節"}}, {"id": "m4e", "ch": 4, "name": "族群配錯怪", "color": "#5a8ab0", "shape": 1, "claim": "大獵祭是達悟族的祭典，為了祈求農作物豐收。", "obs": "卑南族的少年說：「我們的大獵祭，長輩會帶年輕人上山，學習狩獵的技巧。」", "right": "大獵祭是卑南族的祭典，目的是傳承狩獵技巧；達悟族的重要祭典是飛魚祭。", "wrongs": [["大獵祭是為了比賽誰跑得快。", "證據說的是學習狩獵技巧。"], ["所有族群的祭典意義都一樣。", "證據顯示每個祭典有自己的意義。"]], "cause": "原住民族的祭典和族群容易配錯。", "wcause": ["因為達悟族住在山上專門打獵。", "因為所有祭典都是為了農作物。"], "sp": {"name": "大獵精", "kind": "atk", "el": "fest", "pow": 2.0, "all": 0, "tag": "原住民族祭典"}}, {"id": "m4f", "ch": 4, "name": "除夕錯日怪", "color": "#c06a5a", "shape": 2, "claim": "除夕是農曆十二月的第一天。", "obs": "館長翻開農民曆：「臘月最後一天的晚上，全家圍爐吃年夜飯，隔天就是新年。」", "right": "除夕是農曆十二月的最後一天，全家吃年夜飯，有感恩和團圓的意義。", "wrongs": [["除夕是元宵節的前一天。", "元宵節在正月十五，除夕在新年前一天。"], ["除夕要吃粽子。", "粽子是端午節的食物。"]], "cause": "記得除夕和十二月有關，卻記錯了是哪一天。", "wcause": ["因為除夕是一年中間的一天。", "因為除夕要等到春天才過。"], "sp": {"name": "團圓精", "kind": "heal", "el": null, "pow": 0.35, "all": 1, "tag": "除夕"}}, {"id": "m5a", "ch": 5, "name": "節日搬家怪", "color": "#8a96a8", "shape": 0, "claim": "現代的節日大多還是照農曆來安排。", "obs": "月曆上，元旦是1月1日、兒童節是4月4日、教師節是9月28日，每年都一樣。", "right": "現代節日大多依照陽曆安排，所以每年日期固定。", "wrongs": [["現代人已經不過節了。", "月曆上滿滿都是節日。"], ["現代節日都是外國的。", "元旦、兒童節是我國的節日。"]], "cause": "以為所有節日都和傳統節慶一樣照農曆。", "wcause": ["因為陽曆每年都會換日期。", "因為現代人不知道有陽曆。"], "sp": {"name": "國曆精", "kind": "mp", "el": null, "pow": 16, "all": 1, "tag": "陽曆節日"}}, {"id": "m5b", "ch": 5, "name": "外國不管怪", "color": "#a0809a", "shape": 1, "claim": "外來文化的節日跟我們無關，不需要認識，也不用參加。", "obs": "泰國新住民阿姨在公園辦潑水節，小朋友們笑著一起潑水祈福。", "right": "參與不同文化的節日，可以欣賞各文化的特色，進而尊重多元文化。", "wrongs": [["外來節日一定要取代我們的節日。", "欣賞不等於取代，這個說法太極端。"], ["潑水節是英國的節日。", "潑水節是泰國的傳統節日。"]], "cause": "覺得陌生的東西和自己沒有關係。", "wcause": ["因為別的文化的節日會讓我們忘記自己的節日。", "因為參加別的節日要付很多錢。"], "sp": {"name": "世界精", "kind": "atk", "el": "truth", "pow": 1.3, "all": 1, "tag": "多元文化"}}, {"id": "m5c", "ch": 5, "name": "耶誕變臉怪", "color": "#5a8a6a", "shape": 2, "claim": "耶誕節是西洋的鬼節，大家穿怪衣服大吵大鬧。", "obs": "教堂門口立著馬槽的模型，牌子寫著「慶祝耶穌誕生」。", "right": "耶誕節是慶祝耶穌誕生的節日，是受西方文化影響的宗教節日。", "wrongs": [["耶誕節是我國的開國紀念日。", "開國紀念日是1月1日，和耶誕節不同。"], ["耶誕節是職業的節日。", "耶誕節是宗教、文化相關的節日。"]], "cause": "把萬聖節和耶誕節搞混了。", "wcause": ["因為耶誕節是臺灣原住民族的祭典。", "因為耶誕節是農曆新年的別名。"], "sp": {"name": "耶誕精", "kind": "atk", "el": "truth", "pow": 1.9, "all": 0, "tag": "文化節日"}}, {"id": "m5d", "ch": 5, "name": "孔子改期怪", "color": "#b09a5a", "shape": 0, "claim": "教師節是孔子生日，所以訂在農曆九月二十八日。", "obs": "學校公告：「9月28日教師節，全校感謝老師。」公告上寫的是陽曆。", "right": "我國把孔子的生日訂在陽曆九月二十八日為教師節。", "wrongs": [["教師節在五月。", "證據寫的是9月28日。"], ["教師節是外國節日。", "教師節和紀念孔子有關，是我國的節日。"]], "cause": "聽到「生日」就以為一定是農曆。", "wcause": ["因為孔子是農曆出生，不能換成陽曆。", "因為教師節是學生自己決定的。"], "sp": {"name": "杏壇精", "kind": "buff", "el": "atk", "pow": 3, "all": 0, "tag": "教師節"}}, {"id": "m5e", "ch": 5, "name": "節日亂分怪", "color": "#6a8ab0", "shape": 1, "claim": "警察節和耶誕節都是各行各業的節日。", "obs": "節日分類板上：「警察節」放在「職業」，「耶誕節」放在「文化與宗教」。", "right": "警察節是行業的節日；耶誕節是和文化、宗教有關的節日。", "wrongs": [["兩個都是國家紀念日。", "證據的分類板不是這樣分。"], ["兩個都是人生階段的節日。", "人生階段的節日像兒童節、成年禮，不是這兩個。"]], "cause": "節日的種類很多，分類容易弄錯。", "wcause": ["因為所有節日都屬於同一類。", "因為耶誕節只有警察會過。"], "sp": {"name": "分類精", "kind": "shield", "el": "truth", "pow": 1.4, "all": 0, "tag": "節日分類"}}, {"id": "m5f", "ch": 5, "name": "行業稀少怪", "color": "#909a7a", "shape": 2, "claim": "現在的社會行業很少，所以節日也很少。", "obs": "月曆上有護士節、記者節、警察節、軍人節……一個月就好幾個。", "right": "現代社會行業種類多，節日也跟著變多。", "wrongs": [["現代社會沒有任何職業節日。", "證據裡有很多職業的節日。"], ["節日越多，工作就越少。", "這和怪物的說法無關，沒有推翻它。"]], "cause": "沒有注意到月曆上各種行業的節日。", "wcause": ["因為節日越少，社會越進步。", "因為以前的行業比現在多。"], "sp": {"name": "百業精", "kind": "heal", "el": null, "pow": 0.5, "all": 0, "tag": "職業節日"}}];
const MYTHS = {};
const SPIRITS = {};
MYTH_SRC.forEach((m) => {
 const act = CH_ACT[m.ch];
 MYTHS[m.id] = {
  name: m.name,
  ch: m.ch,
  c: conceptOf({ act: act, q: m.claim + " " + m.right + " " + m.obs }),
  claim: m.claim,
  obs: m.obs,
  right: m.right,
  alt: m.wrongs[0][0],
  cause: m.cause,
  wrongs: m.wcause,
  color: m.color,
  shape: m.shape,
 };
 const s = m.sp,
  sid = "sp_" + m.id;
 const sp = { name: s.name, from: m.id, kind: s.kind, tag: s.tag, desc: m.right };
 if (s.kind === "atk") Object.assign(sp, { el: s.el, pow: s.pow, all: s.all ? 1 : undefined });
 else if (s.kind === "shield") Object.assign(sp, { el: s.el, pow: s.pow });
 else if (s.kind === "buff") Object.assign(sp, { stat: s.el, turns: 3 });
 else if (s.kind === "heal") Object.assign(sp, { pow: s.pow, all: s.all ? 1 : undefined });
 else if (s.kind === "mp") Object.assign(sp, { pow: s.pow, all: 1 });
 sp.desc =
  m.right +
  ({ atk: s.all ? "精靈的力量掃過所有敵人。" : "集中力量攻擊一個敵人。", shield: "下一次敵人的特殊攻擊會被擋下來。", buff: s.el === "def" ? "全隊 3 回合防禦提升。" : "全隊 3 回合攻擊提升。", heal: s.all ? "回復全隊體力。" : "大幅回復一位同伴。", mp: "替全隊補充心力。" }[s.kind] || "");
 SPIRITS[sid] = sp;
});
// ---------- 怪物 ----------
const MONSTERS = {
  fog0: { name: "怪罪之霧", art: "blamefog", lv: 1, hp: 16, atk: 6, def: 2, spd: 7, exp: 8, gold: 5, weak: ["faith", "truth"], c: "3-1:respect" },
  // 第一章 千願之島（3-1 信仰）
  blamefog: { name: "怪罪之霧", art: "blamefog", lv: 3, hp: 26, atk: 9, def: 3, spd: 9, exp: 12, gold: 6, weak: ["faith"], drop: ["ash", 0.4], c: "3-1:respect", note: "互相怪罪的聲音聚成的霧。聽懂別人在祈求什麼，它就散了。" },
  ashcrow: { name: "紙灰鴉", art: "ashcrow", lv: 4, hp: 30, atk: 10, def: 5, spd: 10, exp: 14, gold: 8, weak: ["nature", "faith"], resist: ["street"], drop: ["feather", 0.4], c: "3-1:modern", note: "大量燒紙錢飄出的灰變成的烏鴉。" },
  muteowl: { name: "封口梟", art: "muteowl", lv: 6, hp: 70, atk: 13, def: 6, spd: 8, exp: 40, gold: 25, weak: ["faith", "truth"], drop: ["silkthread", 1], elite: 1, c: "3-1:tribe", note: "把祭歌和禱詞都吞進肚子的貓頭鷹。" },
  statue: { name: "噤聲石像", art: "statue", lv: 7, hp: 280, atk: 18, def: 8, spd: 8, exp: 140, gold: 90, weak: ["faith", "truth"], resist: ["phys", "street", "nature"], boss: 1, beam: 1, acts: 2, curtain: ["faith", "truth"], c: "3-1" },
  // 第二章 簷下長街（3-2 老街）
  wallfog: { name: "灰牆霧", art: "wallfog", lv: 8, hp: 44, atk: 15, def: 7, spd: 9, exp: 24, gold: 10, weak: ["street"], drop: ["brick", 0.4], c: "3-2:keep", note: "想把一切刷成同一種灰色的霧。" },
  crane: { name: "鏽臂吊車", art: "crane", lv: 9, hp: 48, atk: 17, def: 9, spd: 8, exp: 28, gold: 14, weak: ["street", "truth"], resist: ["phys"], drop: ["bolt", 0.4], c: "3-2:change", note: "專門拆屋頂的小吊車。它不知道屋簷底下住著人。" },
  dozer: { name: "推土犬", art: "dozer", lv: 10, hp: 120, atk: 19, def: 10, spd: 7, exp: 70, gold: 40, weak: ["street"], resist: ["nature"], drop: ["order", 1], elite: 1, c: "3-2:keep", note: "胸口貼滿拆除令的鐵皮狗。" },
  giant: { name: "拆樓怪手巨人", art: "giant", lv: 11, hp: 420, atk: 25, def: 11, spd: 9, exp: 230, gold: 130, weak: ["street", "truth"], resist: ["phys", "nature"], boss: 1, fuel: 3, fuelName: "拆除令", fuelIcon: "📜", fuelEl: "street", splash: 1, acts: 2, c: "3-2" },
  // 第三章 晨昏之田（4-1 作息）
  noonfog: { name: "正午霧", art: "noonfog", lv: 12, hp: 58, atk: 21, def: 9, spd: 11, exp: 34, gold: 16, weak: ["nature"], resist: ["phys"], drop: ["straw", 0.4], c: "4-1:nature", note: "讓人分不清早晚的金色霧氣。" },
  glaremoth: { name: "灼光蛾", art: "glaremoth", lv: 13, hp: 54, atk: 20, def: 10, spd: 13, exp: 34, gold: 16, weak: ["nature", "truth"], resist: ["fest"], drop: ["calpage", 0.4], c: "4-1:lunar", note: "翅膀上印著撕碎的日曆。" },
  sundial: { name: "停晷蟹", art: "sundial", lv: 14, hp: 150, atk: 25, def: 12, spd: 9, exp: 90, gold: 50, weak: ["nature"], drop: ["gnomon", 1], elite: 1, c: "4-1:tribe", note: "背著日晷的大螃蟹，影子永遠指著正午。" },
  beast: { name: "永晝鐘獸", art: "beast", lv: 16, hp: 560, atk: 30, def: 13, spd: 11, exp: 320, gold: 170, weak: ["nature", "truth"], resist: ["phys", "street", "fest"], boss: 1, smoke: 3, smokeName: "正午強光", breath: 1, acts: 2, c: "4-1" },
  // 第四章 長夜無節（4-2 節慶）
  samefog: { name: "同夜霧", art: "samefog", lv: 17, hp: 64, atk: 26, def: 12, spd: 11, exp: 42, gold: 20, weak: ["fest"], drop: ["candlewax", 0.4], c: "4-2:mean", note: "讓每一個夜晚都一模一樣的霧。" },
  dimlantern: { name: "熄燈籠妖", art: "dimlantern", lv: 18, hp: 70, atk: 28, def: 14, spd: 10, exp: 46, gold: 22, weak: ["fest", "faith"], resist: ["nature"], drop: ["redpaper", 0.4], c: "4-2:han", note: "忘了自己是哪個節日的燈籠。" },
  greymoon: { name: "灰月兔", art: "greymoon", lv: 20, hp: 190, atk: 32, def: 15, spd: 12, exp: 120, gold: 64, weak: ["fest"], drop: ["mooncake", 1], elite: 1, c: "4-2:han", note: "住在不圓也不缺的月亮裡，忘了中秋。" },
  shadow: { name: "無節之影", art: "shadow", lv: 21, hp: 720, atk: 35, def: 16, spd: 12, exp: 420, gold: 220, weak: ["fest", "faith"], resist: ["phys", "street", "nature"], boss: 1, beam: 1, acts: 2, curtain: ["fest", "faith"], c: "4-2" },
  // 第五章 四時之巔（4-3 節日）
  forgetfog: { name: "遺忘霧", art: "forgetfog", lv: 22, hp: 76, atk: 33, def: 15, spd: 12, exp: 52, gold: 24, weak: ["truth"], drop: ["flag", 0.4], c: "4-3:nation", note: "讓人忘記紀念日為什麼存在的霧。" },
  stopgear: { name: "停擺齒輪", art: "stopgear", lv: 23, hp: 82, atk: 34, def: 17, spd: 11, exp: 56, gold: 26, weak: ["truth", "fest"], resist: ["phys"], drop: ["gear", 0.4], c: "4-3:life", note: "卡住了就不想再轉的齒輪。" },
  pendulum: { name: "沉默鐘擺", art: "pendulum", lv: 25, hp: 230, atk: 38, def: 17, spd: 11, exp: 150, gold: 80, weak: ["truth"], drop: ["hourglass_m", 1], elite: 1, c: "4-3:world", note: "擺到一半就停住的大鐘擺。" },
  ji: { name: "寂鐘公", art: "ji", lv: 26, hp: 1100, atk: 39, def: 18, spd: 13, exp: 0, gold: 0, weak: ["truth", "fest", "faith"], resist: ["phys"], boss: 1, fuel: 3, fuelName: "停擺齒輪", fuelIcon: "⚙", fuelEl: "truth", shock: 1, beam: 1, acts: 2, c: "4-3" },
  residue: { name: "迷思殘影", art: "residue", lv: 1, hp: 1, atk: 0, def: 0, spd: 1, exp: 6, gold: 4, residue: 1 },
 };
const SPIRIT_OF = {};
(Object.keys(SPIRITS).forEach((t) => {
 SPIRIT_OF[SPIRITS[t].from] = t;
}),
 Object.keys(MYTHS).forEach((t) => {
  const e = MYTHS[t],
   a = e.ch;
  ((e.recruit = SPIRIT_OF[t]),
   (MONSTERS[t] = {
    name: e.name,
    art: t,
    lv: [0, 3, 9, 13, 18, 23][a],
    hp: [0, 30, 52, 62, 70, 80][a],
    atk: [0, 8, 14, 18, 24, 30][a],
    def: [0, 4, 8, 10, 13, 15][a],
    spd: 8,
    exp: [0, 18, 32, 40, 48, 56][a],
    gold: [0, 8, 14, 18, 22, 26][a],
    c: e.c,
    myth: e,
    ch: a,
    talkOnly: 1,
   }));
 }));
const FOE_MOVES = {
  blamefog: ["怪罪撞擊", "抱怨彈", "互相指責風暴"],
  ashcrow: ["紙灰啄擊", "灰燼彈", "漫天紙灰"],
  muteowl: ["封口爪", "靜音波", "萬籟俱寂"],
  statue: ["石拳重擊", "噤聲光束", "吞聲崩落"],
  wallfog: ["灰漆潑灑", "水泥彈", "灰牆壓頂"],
  crane: ["吊臂敲擊", "鐵鉤甩擊", "吊臂亂舞"],
  dozer: ["推土衝撞", "拆除令飛射", "推平一切"],
  giant: ["怪手抓擊", "瓦礫彈", "怪手重擊"],
  noonfog: ["熱浪撞擊", "金霧彈", "正午蒸騰"],
  glaremoth: ["灼翅拍擊", "日曆鱗粉", "刺眼閃光"],
  sundial: ["日晷夾擊", "晷針刺", "永遠的正午"],
  beast: ["齒輪咬擊", "黃銅火球", "正午強光"],
  samefog: ["同夜撞擊", "灰霧彈", "千篇一律"],
  dimlantern: ["燈籠撞擊", "冷燭彈", "熄燈鬼火"],
  greymoon: ["月兔踢", "灰月彈", "缺月之夜"],
  shadow: ["影爪撕裂", "無節光束", "長夜吞噬"],
  forgetfog: ["遺忘撞擊", "空白彈", "忘卻之霧"],
  stopgear: ["齒輪輾壓", "卡榫彈", "全面停擺"],
  pendulum: ["鐘擺重擊", "沉默波", "時間凍結"],
  ji: ["黃銅杖擊", "停時光束", "時間靜止"],
 };
const FOE_MOVE_DEF = ["迷思猛撲", "迷思暗彈", "迷思震波"];
function foeMoveNames(t) {
 return FOE_MOVES[t.id] || FOE_MOVES[(t.md && t.md.art) || ""] || FOE_MOVE_DEF;
}
Object.keys(MONSTERS).forEach((t) => {
 const e = MONSTERS[t];
 e.boss ||
  e.myth ||
  e.residue ||
  e.talkOnly ||
  ((e.hp = Math.round(1.4 * e.hp)), (e.atk = Math.round(1.22 * e.atk)), (e.def = Math.round(1.15 * e.def)));
});
// ---------- 道具與裝備 ----------
const ITEMS = {
  core: { name: "四時鐘碎片", kind: "key", price: 0, desc: "四時鐘的一片鐘面。每找回一片，世界就多記起一種日子。（故事裡的幻想物品）" },
  almanac: { name: "紅色農民曆", kind: "key", price: 0, desc: "圖書館裡那本會說話的舊農民曆。裡面有一頁「歲時圖鑑」。" },
  millet: { name: "小米糕", kind: "use", price: 8, heal: 35, desc: "泰雅部落的小米做成的糕。回復一位同伴 35 體力。" },
  herbtea: { name: "青草茶", kind: "use", price: 12, mp: 15, desc: "老街青草店的涼茶。回復一位同伴 15 心力。" },
  tangyuan: { name: "湯圓", kind: "use", price: 0, heal: 60, all: 1, desc: "圓圓的湯圓代表團圓。回復全隊 60 體力。（元宵、冬至都會吃）" },
  zongzi: { name: "粽子", kind: "use", price: 0, mp: 25, all: 1, desc: "端午節包的粽子。回復全隊 25 心力。" },
  mooncake: { name: "月餅", kind: "use", price: 0, heal: 45, all: 1, desc: "中秋節和家人一起分享的月餅。回復全隊 45 體力。" },
  bell: { name: "祈福鈴", kind: "battle", price: 18, effect: "light", el: "faith", turns: 3, vs: "statue", desc: "清脆的鈴聲是祈求平安的心意。3 回合內攻擊都帶「信仰」屬性，能打穿噤聲結界。" },
  photo: { name: "老街舊照片", kind: "battle", price: 30, effect: "fuel", vs: "giant", desc: "一百年前的老街照片。讓巨人想起老街的價值，撕掉一張拆除令。" },
  parasol: { name: "油紙傘", kind: "battle", price: 28, effect: "smoke", turns: 3, vs: "beast", desc: "擋住刺眼的強光。驅散一層正午強光，3 回合內不會因強光打偏。" },
  rabbitlamp: { name: "兔子燈", kind: "battle", price: 34, effect: "light", el: "fest", turns: 3, vs: "shadow", desc: "元宵節提的花燈。3 回合內攻擊都帶「節慶」屬性，能照穿長夜。" },
  windkey: { name: "上弦發條", kind: "battle", price: 0, effect: "fuel", vs: "ji", desc: "替停住的鐘上緊發條。卸下寂鐘公的一個停擺齒輪。（港城的鐘錶師給的）" },
  pen: { name: "舊鋼筆", kind: "weapon", price: 0, key: 1, atk: 2, light: 0, desc: "從圖書館帶來的舊鋼筆。寫下看到的事，就是知識的力量。" },
  bamboo: { name: "竹簡筆", kind: "weapon", price: 30, atk: 6, light: 0, desc: "竹子削成的筆。古人把知識刻在竹簡上傳下來。" },
  lantern: { name: "提燈", kind: "weapon", price: 60, atk: 8, light: 3, el: "fest", desc: "紙糊的提燈，會自己發光，夜裡也看得清路。攻擊帶「節慶」屬性。" },
  bellpen: { name: "銅鈴筆", kind: "weapon", price: 90, atk: 11, light: 0, el: "faith", vs: "statue", desc: "筆尾繫著小銅鈴，寫字時叮叮響。攻擊帶「信仰」屬性。" },
  compass: { name: "節氣羅盤筆", kind: "weapon", price: 140, atk: 14, light: 0, el: "nature", vs: "beast", desc: "筆桿刻著二十四節氣。攻擊帶「自然」屬性。" },
  quill: { name: "四時羽筆", kind: "weapon", price: 0, atk: 18, light: 1.5, el: "truth", special: 1, desc: "四季顏色的羽毛做成的筆，筆尖會發出微光。攻擊帶「真相」屬性。（精靈合成）" },
  uniform: { name: "學校制服", kind: "suit", price: 0, key: 1, def: 2, desc: "穿著它掉進了歲時群島。" },
  indigo: { name: "藍染背心", kind: "suit", price: 35, def: 5, desc: "用植物染料染成的藍色背心，老街的染坊做的。" },
  arcadecape: { name: "騎樓披風", kind: "suit", price: 90, def: 10, guard: "splash", vs: "giant", desc: "像騎樓一樣替人遮風擋雨。怪手重擊的傷害減半。對付拆樓巨人很有效。" },
  weaverobe: { name: "織紋長袍", kind: "suit", price: 150, def: 14, desc: "織著紅白菱形紋的長袍。菱形紋是祖先的眼睛。" },
  festcoat: { name: "節慶綵衣", kind: "suit", price: 0, def: 18, guard: "beam", special: 1, desc: "縫著十六族圖紋和節慶花樣。光束攻擊的傷害減半。（精靈合成）" },
  strawhat: { name: "斗笠", kind: "head", price: 55, def: 3, guard: "smoke", vs: "beast", desc: "農人下田戴的斗笠。不會因強光打偏，強光的傷害減半。對付永晝鐘獸很有效。" },
  headscarf: { name: "花布頭巾", kind: "head", price: 40, def: 5, desc: "大紅花布做的頭巾。" },
  garland: { name: "花環", kind: "head", price: 110, def: 7, el: "faith", desc: "卑南族用花環表達尊敬和情誼。攻擊帶「信仰」屬性。" },
  featherhat: { name: "山羽冠", kind: "head", price: 0, def: 10, el: "nature", special: 1, desc: "插著山林羽毛的帽冠。攻擊帶「自然」屬性。（精靈合成）" },
  statuecharm: { name: "石像護符", kind: "acc", price: 30, guard: "beam", vs: "statue", desc: "刻著「互相尊重」的小石片。噤聲光束的傷害減半。" },
  talisman: { name: "平安符", kind: "acc", price: 25, def: 4, desc: "廟裡求來的平安符，代表家人的祝福。防禦 +4。" },
  diamondband: { name: "菱紋手環", kind: "acc", price: 50, spd: 4, el: "faith", desc: "紅白菱形紋的手環。速度 +4，攻擊帶「信仰」屬性。" },
  lanternpendant: { name: "燈籠墜飾", kind: "acc", price: 80, def: 4, guard: "beam", el: "fest", vs: "shadow", desc: "小小的燈籠墜飾。無節光束的傷害減半，攻擊帶「節慶」屬性。" },
  hourglass: { name: "時之砂漏", kind: "acc", price: 120, def: 6, guard: "shock", vs: "ji", desc: "砂子一直往下流，時間就不會停。擋住一半的「時間靜止」傷害。" },
  seasonring: { name: "四季戒指", kind: "acc", price: 0, def: 10, guard: "shock", el: "truth", special: 1, desc: "四顆小石頭代表春夏秋冬。擋住一半的時間靜止，攻擊帶「真相」屬性。（精靈合成）" },
  ash: { name: "紙灰", kind: "mat", sell: 4, desc: "紙灰鴉留下的灰。提醒大家：心意比燒多少更重要。" },
  feather: { name: "鴉羽", kind: "mat", sell: 6, desc: "黑色的羽毛。合成帽冠會用到。" },
  silkthread: { name: "織布線", kind: "mat", sell: 20, desc: "雅外奶奶織布機上的紅線。合成服裝會用到。" },
  brick: { name: "紅磚片", kind: "mat", sell: 6, desc: "老街屋牆上的紅磚碎片。" },
  bolt: { name: "鏽螺絲", kind: "mat", sell: 8, desc: "吊車掉下來的螺絲。" },
  order: { name: "撕下的拆除令", kind: "mat", sell: 20, desc: "撕下來的拆除令，背面可以寫老街的故事。" },
  straw: { name: "稻草束", kind: "mat", sell: 8, desc: "收割後的稻草，可以做斗笠、堆肥。" },
  calpage: { name: "日曆紙", kind: "mat", sell: 8, desc: "一張撕下的日曆，上面有農曆也有國曆。" },
  gnomon: { name: "晷針", kind: "mat", sell: 20, desc: "日晷上投出影子的那根針。影子會跟著太陽移動。" },
  candlewax: { name: "燭蠟", kind: "mat", sell: 10, desc: "點過的蠟燭留下的蠟。合成花燈會用到。" },
  redpaper: { name: "紅紙", kind: "mat", sell: 10, desc: "過年寫春聯用的紅紙。" },
  flag: { name: "小國旗", kind: "mat", sell: 12, desc: "國慶日插在街上的小旗子。" },
  gear: { name: "小齒輪", kind: "mat", sell: 14, desc: "停擺齒輪掉下來的零件。上了油還會轉。" },
  hourglass_m: { name: "時之砂", kind: "mat", sell: 30, desc: "沉默鐘擺裡流出來的砂。" },
 };
const KIND_NAME = { key: "重要物品", use: "回復道具", battle: "戰鬥道具", weapon: "武器", suit: "服裝", head: "頭部", acc: "飾品", batt: "其他", mat: "素材" };
const RANKS = [
  { pre: "", lv: 0, hp: 1, atk: 1, def: 1, spd: 1, exp: 1, gold: 1, drop: 0 },
  { pre: "強壯的", lv: 2, hp: 1.6, atk: 1.3, def: 1.25, spd: 1.1, exp: 1.8, gold: 1.6, drop: 0.25 },
  { pre: "兇暴的", lv: 4, hp: 2.5, atk: 1.55, def: 1.45, spd: 1.2, exp: 3, gold: 2.6, drop: 1, acts: 2 },
 ];
function rankedMonster(t, e) {
 const a = MONSTERS[t],
  s = RANKS[e || 0];
 return !e || a.boss || a.myth || a.residue
  ? a
  : Object.assign({}, a, {
     name: s.pre + a.name,
     lv: a.lv + s.lv,
     hp: Math.round(a.hp * s.hp),
     atk: Math.round(a.atk * s.atk),
     def: Math.round(a.def * s.def),
     spd: Math.round(a.spd * s.spd),
     exp: Math.round(a.exp * s.exp),
     gold: Math.round(a.gold * s.gold),
     acts: Math.max(a.acts || 1, s.acts || 1),
     drop: a.drop ? [a.drop[0], Math.min(1, a.drop[1] + s.drop)] : a.drop,
     rank: e,
    });
}
const SLOTS = [
  ["weapon", "武器"],
  ["suit", "服裝"],
  ["head", "頭部"],
  ["acc", "飾品"],
 ];
const SHOPS = {
  plaza: ["millet", "herbtea", "bell", "bamboo", "bellpen", "indigo", "talisman", "statuecharm", "headscarf"],
  street: ["millet", "herbtea", "photo", "bellpen", "indigo", "arcadecape", "talisman", "diamondband", "headscarf"],
  field: ["millet", "herbtea", "parasol", "compass", "strawhat", "weaverobe", "diamondband", "garland"],
  lantern: ["millet", "herbtea", "rabbitlamp", "lantern", "compass", "weaverobe", "garland", "lanternpendant"],
  city: ["millet", "herbtea", "rabbitlamp", "parasol", "weaverobe", "garland", "lanternpendant", "hourglass"],
 };
const RECIPES = [
  // 第一章 千願之島
  { id: "r_millet", sp: ["sp_m1a", "sp_m1b"], mats: { ash: 1 }, out: "millet", n: 3, repeat: 1, why: "少燒一點香、多分享一點心意：把省下來的力氣做成小米糕，分給不同信仰的鄰居。" },
  { id: "r_talisman", sp: ["sp_m1c", "sp_m1a"], mats: { ash: 2 }, out: "talisman", why: "土地公（福德正神）保佑家鄉平安；和不同信仰的鄰居互相祝福，就是一張平安符。" },
  { id: "r_bell", sp: ["sp_m1d", "sp_m1f"], mats: { ash: 1 }, out: "bell", n: 2, repeat: 1, why: "兩種祭典的祝福放進鈴鐺裡：不同的信仰，祈求的都是平安。" },
  { id: "r_weave", sp: ["sp_m1e", "sp_m1d"], mats: { silkthread: 2 }, out: "weaverobe", why: "泰雅族祖訓：男生學打獵、女生學織布；鄒族的戰祭團結族人。祖先的智慧織成一件長袍。" },
  // 第二章 簷下長街
  { id: "r_herbtea", sp: ["sp_m2e", "sp_m2c"], mats: { brick: 1 }, out: "herbtea", n: 3, repeat: 1, why: "山上的青草挑到老街的市集交換，前店後住的青草店把它煮成涼茶。" },
  { id: "r_photo", sp: ["sp_m2b", "sp_m2d"], mats: { order: 1 }, out: "photo", n: 2, repeat: 1, why: "撕下的拆除令背面，貼上廟口市集的老照片：老街是這樣發展起來的，值得保存。" },
  { id: "r_cape", sp: ["sp_m2a", "sp_m2c"], mats: { brick: 2, bolt: 1 }, out: "arcadecape", why: "騎樓替行人遮陽避雨，樓上和店後住著商家：把騎樓的心意做成披風。" },
  { id: "r_band", sp: ["sp_m2f", "sp_m1e"], mats: { silkthread: 1, brick: 1 }, out: "diamondband", why: "老街上有各種文化的店家；把祖先的菱形紋織進手環，在多元的街道上也認得出自己的文化。" },
  // 第三章 晨昏之田
  { id: "r_parasol", sp: ["sp_m3e", "sp_m3a"], mats: { calpage: 1 }, out: "parasol", n: 2, repeat: 1, why: "現代人照陽曆上班上學，作息不再只是日出而作；不管什麼時間出門，大太陽下都需要一把傘。" },
  { id: "r_strawhat", sp: ["sp_m3b", "sp_m3c"], mats: { straw: 2 }, out: "strawhat", why: "翻農民曆、跟著節氣插秧收割：下田的農人頭上總戴著一頂斗笠。" },
  { id: "r_feather", sp: ["sp_m1e", "sp_m3b"], mats: { feather: 2 }, out: "featherhat", why: "遵守祖訓、跟著季節生活：山林的智慧變成一頂羽冠。" },
  { id: "r_compass", sp: ["sp_m3c", "sp_m3d"], mats: { gnomon: 1, calpage: 1 }, out: "compass", why: "漢人的農民曆有二十四節氣，布農族有木刻畫曆：兩種安排作息的智慧，刻成一支羅盤筆。" },
  { id: "r_mooncake", sp: ["sp_m3f", "sp_m4f"], mats: { straw: 1, redpaper: 1 }, out: "mooncake", n: 2, repeat: 1, why: "放假的日子和家人團聚：週休讓生活更豐富，中秋節一起分享月餅。" },
  // 第四章 長夜無節
  { id: "r_zongzi", sp: ["sp_m4c", "sp_m4a"], mats: { straw: 1 }, out: "zongzi", n: 2, repeat: 1, why: "農閒時節大家聚在一起；端午節插艾草、划龍舟、包粽子。" },
  { id: "r_tangyuan", sp: ["sp_m4f", "sp_m4b"], mats: { redpaper: 1 }, out: "tangyuan", n: 2, repeat: 1, why: "除夕全家圍爐團圓，正月十五元宵節吃湯圓：圓圓的湯圓代表團圓。" },
  { id: "r_lamp", sp: ["sp_m4b", "sp_m4d"], mats: { candlewax: 1 }, out: "rabbitlamp", n: 2, repeat: 1, why: "元宵節的花燈，配上分清農曆和國曆的智慧，燈就不會掛錯日子。" },
  { id: "r_pendant", sp: ["sp_m4a", "sp_m4d"], mats: { candlewax: 1, redpaper: 1 }, out: "lanternpendant", why: "清明照國曆、端午中秋照農曆；農閒時節的每個節日，都值得點一盞小燈籠。" },
  { id: "r_garland", sp: ["sp_m4e", "sp_m1a"], mats: { feather: 1, silkthread: 1 }, out: "garland", why: "卑南族的大獵祭傳承狩獵技巧，也用花環表達尊敬；尊重不同族群，就把花環送給客人。" },
  { id: "r_coat", sp: ["sp_m4f", "sp_m4e"], mats: { redpaper: 2, silkthread: 1 }, out: "festcoat", why: "漢人的團圓和原住民族的祭典縫在同一件衣服上：每個節慶都值得尊重。" },
  // 第五章 四時之巔
  { id: "r_windkey", sp: ["sp_m5a", "sp_m5e"], mats: { gear: 2 }, out: "windkey", repeat: 1, why: "把節日依陽曆排好、分清楚是職業、宗教還是紀念的節日，停住的鐘就能重新上緊發條。" },
  { id: "r_hourglass", sp: ["sp_m5f", "sp_m5c"], mats: { hourglass_m: 1 }, out: "hourglass", why: "各行各業的節日、各種文化的節日一個接一個，時間的砂就不會停下來。" },
  { id: "r_quill", sp: ["sp_m5d", "sp_m3d"], mats: { gear: 1, calpage: 2 }, out: "quill", why: "不同的曆法記錄不同的時間：把它們都寫下來，就是四時羽筆。" },
  { id: "r_ring", sp: ["sp_m5b", "sp_m2f"], mats: { gear: 1, flag: 1 }, out: "seasonring", why: "欣賞不同文化的節日，世界才有四季。" },
 ];
// ---------- 大精靈進化：精靈 ＋ 打倒的精英怪 ----------
// 每打倒一次精英怪，就得到一隻「精英怪」當合成材料（精英怪之後回到那張地圖還會再出現，可以再挑戰）。
const ELITE_FUSE = {
  muteowl: [
   { sp: "sp_m1f", why: "封口梟吞掉的祭歌，被刺球精一顆一顆刺破放了出來：排灣族的五年祭又能迎接祖靈了。" },
   { sp: "sp_m1a", why: "封口梟不再封住別人的禱詞：聽見不同信仰的祈求，和鄰精的包容變得更大。" },
  ],
  dozer: [
   { sp: "sp_m2f", why: "推土犬胸口的拆除令換成了各國小吃的招牌：多元文化讓老街更熱鬧，不是更危險。" },
   { sp: "sp_m2a", why: "推土犬學會守在騎樓下替行人擋雨：騎樓是讓顧客和行人遮陽避雨的地方。" },
  ],
  sundial: [
   { sp: "sp_m3d", why: "停晷蟹的影子重新跟著太陽走，刻進布農族的木刻畫曆：播種、打獵都有自己的時間。" },
   { sp: "sp_m3b", why: "日晷的影子從春走到冬：插秧、施肥、收割，傳統農事配合四季變化。" },
  ],
  greymoon: [
   { sp: "sp_m4e", why: "灰月兔想起每個族群都有自己的祭典：卑南族的大獵祭傳承狩獵技巧。" },
   { sp: "sp_m4f", why: "灰月兔的月亮重新變圓：除夕圍爐、中秋賞月，節日讓家人團圓。" },
  ],
  pendulum: [
   { sp: "sp_m5c", why: "沉默鐘擺重新擺動，敲出耶誕鐘聲：認識受西方文化影響的宗教節日。" },
   { sp: "sp_m5b", why: "鐘擺擺向世界各地：參與不同文化的節日，欣賞並尊重多元文化。" },
  ],
 };
const BIG_OF = {};
Object.keys(ELITE_FUSE).forEach((el) => ELITE_FUSE[el].forEach((r) => (BIG_OF[r.sp] = Object.assign({ elite: el }, r))));
function bigSpirit(id) {
 const b = SPIRITS[id];
 if (!b) return b;
 const s = Object.assign({}, b, { name: "大" + b.name, big: 1, base: id });
 let plus = "";
 if (b.kind === "atk") ((s.pow = Math.round(b.pow * 1.6 * 100) / 100), (plus = "攻擊威力提升到 1.6 倍。"));
 else if (b.kind === "heal") ((s.pow = Math.min(0.9, Math.round(b.pow * 1.7 * 100) / 100)), (s.all = 1), (s.mpBonus = 8), (plus = "回復全隊更多體力，還會補 8 點心力。"));
 else if (b.kind === "mp") ((s.pow = Math.round(b.pow * 1.7)), (plus = "補充更多心力。"));
 else if (b.kind === "buff") ((s.turns = 5), (s.both = 1), (plus = "全隊攻擊和防禦一起提升 5 回合。"));
 else if (b.kind === "shield") ((s.guardBuff = 1), (plus = "擋下特殊攻擊，還讓全隊防禦提升 3 回合。"));
 s.desc = b.desc + "【大精靈】" + plus;
 return s;
}
function isBigSp(id) {
 return !!("undefined" != typeof G && G.state && G.state.bigSp && G.state.bigSp[id]);
}
function spiritOf(id) {
 return isBigSp(id) ? bigSpirit(id) : SPIRITS[id];
}
const BOSS_INFO = {
  statue: {
   weak: "信仰、真相",
   trait: "它用「噤聲結界」吃掉聲音：沒有「信仰」或「真相」屬性的攻擊，只剩 35% 威力。它還會射出噤聲光束。",
   atk: { el: "faith", label: "銅鈴筆、菱紋手環、花環或祈福鈴（帶信仰屬性）", items: ["bellpen", "diamondband", "garland", "bell"] },
   def: { guard: "beam", label: "石像護符或燈籠墜飾（光束傷害減半）", items: ["statuecharm", "lanternpendant", "festcoat"] },
  },
  giant: {
   weak: "老街、真相",
   trait: "它胸口貼著「拆除令」，每張拆除令都會替它回復體力，怪手重擊很痛。要用「老街」屬性撕掉拆除令。",
   atk: { el: "street", label: "老街舊照片（撕掉拆除令）", items: ["photo"] },
   def: { guard: "splash", label: "騎樓披風（怪手重擊傷害減半）", items: ["arcadecape"] },
  },
  beast: {
   weak: "自然、真相",
   trait: "它嘴裡的太陽放出「正午強光」，攻擊容易打偏，強光會打中全隊。用「自然」屬性的節氣之力驅散強光。",
   atk: { el: "nature", label: "節氣羅盤筆、山羽冠或油紙傘", items: ["compass", "featherhat", "parasol"] },
   def: { guard: "smoke", label: "斗笠（不會打偏、強光傷害減半）", items: ["strawhat"] },
  },
  shadow: {
   weak: "節慶、信仰",
   trait: "它把每一夜變成一樣的長夜：沒有「節慶」或「信仰」屬性的攻擊，只剩 35% 威力。",
   atk: { el: "fest", label: "提燈、燈籠墜飾或兔子燈（帶節慶屬性）", items: ["lantern", "lanternpendant", "rabbitlamp"] },
   def: { guard: "beam", label: "燈籠墜飾、節慶綵衣（光束傷害減半）", items: ["lanternpendant", "festcoat", "statuecharm"] },
  },
  ji: {
   weak: "真相、節慶、信仰",
   trait: "他用「停擺齒輪」讓時間倒流、回復體力，還會讓時間靜止。要用「真相」屬性卸下齒輪。",
   atk: { el: "truth", label: "四時羽筆、四季戒指或上弦發條", items: ["quill", "seasonring", "windkey"] },
   def: { guard: "shock", label: "時之砂漏或四季戒指（時間靜止傷害減半）", items: ["hourglass", "seasonring"] },
  },
 };
const EXP_FIX = {};
const BADGE_COUNT = 10;
const EXTRA_Q = [];
const LAB_Q = [];
const MORE_Q = [];
const BOSS_PHASE = {
  statue: {
   lines: [
    ["narr", "石像張開那道直線的嘴，把廣場上所有的聲音一口吸了進去，身體又長高了一截！", { shot: "impact", panels: [["statue"]], sfxText: "嗡——" }],
    ["wadan", "它越吃越大……只要有人在怪罪別人，它就長高。", { shot: "split", panels: [["wadan", "angry"], ["me", "surprised"]] }],
    ["me", "等一下。部落、小廟、教堂，大家到底在祈求什麼？", { shot: "close", panels: [["me", "think"]] }],
   ],
   q: {
    title: "【關鍵推理】石像靠吃「怪罪的聲音」長大。要怎樣才能讓它停下來？",
    opts: [
     { t: "讓大家說出自己在祈求什麼：原來都是平安、豐收、家人健康，彼此尊重就不再怪罪", ok: 1 },
     { t: "把廟、教堂和祭典全部禁止，就沒有人會吵架", ok: 0 },
     { t: "叫大家都改信同一種宗教", ok: 0 },
    ],
    explain: "現象：三邊的人互相怪罪，石像就長大。原因：大家不了解別人的信仰，以為彼此不同就是對立；其實不同的信仰大多都在祈求平安和豐收。結論：尊重與包容不同的信仰，大家才能好好相處。",
   },
   good: "知時大聲問出每一邊的心願：「平安」「豐收」「家人健康」——三個答案疊在一起，石像的結界裂開了！",
   c: "3-1:respect",
   effect: "curtain",
  },
  giant: {
   lines: [
    ["narr", "巨人把一張又一張拆除令貼上胸口，被打裂的鐵皮又合了起來！", { shot: "impact", panels: [["giant"]], sfxText: "喀啦喀啦！" }],
    ["yan", "它說舊街沒有用……可是騎樓下面每天都有人在吃飯、在吵架、在笑！", { shot: "close", panels: [["yan", "angry"]] }],
   ],
   q: {
    title: "【關鍵推理】巨人靠「拆除令」回復。要怎麼讓拆除令失效？",
    opts: [
     { t: "證明老街還有價值：整修保存房子，也讓新的商店、新的人住進來，老街就能活下去", ok: 1 },
     { t: "把老街全部拆掉蓋大樓，巨人就沒事做了", ok: 0 },
     { t: "把老街圍起來，誰都不准進去，永遠保持原樣", ok: 0 },
    ],
    explain: "現象：老街沒人去，就被當成沒用的舊東西。原因：交通改變、港口淤積，老街沒落了。結論：老街是家鄉的文化特色，要適當維護保存，也可以活化，讓新的生意和人一起住進來。",
   },
   good: "簷簷撐起長長的騎樓，老店、新住民的小吃店、廟口的攤子一起亮起燈！拆除令一張張從巨人胸口剝落！",
   c: "3-2:keep",
   effect: "fuel",
  },
  beast: {
   lines: [
    ["narr", "鐘獸咬緊嘴裡的太陽，正午的強光刺得每個人都睜不開眼！", { shot: "impact", panels: [["beast"]], sfxText: "嘰——！" }],
    ["li", "它說，時間只要一種就好。可是我一半是農曆，一半是陽曆……", { shot: "close", panels: [["li", "sad"]] }],
    ["me", "大家過日子，到底是看什麼在安排時間的？", { shot: "close", panels: [["me", "think"]] }],
   ],
   q: {
    title: "【關鍵推理】鐘獸要大家只剩「正午」。要怎麼讓太陽重新移動？",
    opts: [
     { t: "說出每一種時間：傳統依自然和農曆、布農族的木刻畫曆、達悟族的飛魚季、現代依陽曆和星期，每一種都有用", ok: 1 },
     { t: "所有人都改成只用陽曆，就不會亂了", ok: 0 },
     { t: "大家不要工作也不要休息，就不需要時間了", ok: 0 },
    ],
    explain: "現象：太陽不動，大家不知道什麼時候該做什麼。原因：傳統作息配合自然變化和農曆，原住民族也有自己的曆法；現代人多依陽曆和工作時間安排生活。結論：不同的時間安排方式各有用處，可以一起存在。",
   },
   good: "老農夫喊「春天整地」、達悟叔叔喊「二月招魚祭」、魯凱獵人喊「冬天上山」——每一聲都把太陽往西推了一點！",
   c: "4-1:nature",
   effect: "smoke",
  },
  shadow: {
   lines: [
    ["narr", "黑影張開斗篷，把所有燈籠的光都吞了進去。整條街，又回到一模一樣的夜晚。", { shot: "impact", panels: [["shadow"]], sfxText: "呼——" }],
    ["deng", "每一天都一樣……才不一樣！", { shot: "close", panels: [["deng", "angry"]] }],
   ],
   q: {
    title: "【關鍵推理】無節之影讓每一夜都一樣。要怎麼讓夜晚重新不一樣？",
    opts: [
     { t: "說出每個節慶的日子和意義：元宵賞燈、端午划龍舟、中秋團圓，還有豐年祭、大獵祭，每一個都不同", ok: 1 },
     { t: "把所有節日合成同一天，一次過完就好", ok: 0 },
     { t: "節慶太麻煩了，乾脆都不要過", ok: 0 },
    ],
    explain: "現象：沒有節慶，每一天都一樣。原因：漢人依農曆在農閒時過節，原住民族依季節和農事舉行祭典，每個節慶都有感恩、團圓、祈福的意義。結論：認識並尊重不同的節慶，生活才有節奏。",
   },
   good: "燈燈每念一個節日，就亮起一盞燈：兔子、飛魚、一串小米、一圈花環——長夜被照出了一道裂縫！",
   c: "4-2:mean",
   effect: "curtain",
  },
  ji: {
   lines: [
    ["narr", "寂鐘公舉起黃銅鑰匙，鐘塔裡所有的齒輪同時倒轉。剛剛打出的傷痕，一道道消失了！", { shot: "impact", panels: [["ji", "angry"]], sfxText: "喀——" }],
    ["ji", "不同的時間，只會帶來爭吵。只要一種時間，就再也不會有人受傷。", { shot: "close", panels: [["ji", "angry"]], tone: "dark" }],
    ["me", "……他其實是怕了。怕大家因為不一樣而吵架。", { shot: "close", panels: [["me", "think"]] }],
   ],
   q: {
    title: "【關鍵推理】寂鐘公想讓世界只剩一種時間。你要怎麼回答他？",
    opts: [
     { t: "不同的節日、不同的曆法都能一起存在：互相了解、尊重，日子才會豐富", ok: 1 },
     { t: "你說得對，只留下現代的節日就好", ok: 0 },
     { t: "只留下傳統的節慶，把現代節日都取消", ok: 0 },
    ],
    explain: "現象：只剩一種時間，世界變得安靜卻沒有生氣。原因：每個族群、每個時代都有自己的節慶和節日，它們代表不同的意義與記憶。結論：認識、尊重多元的節日文化，不同的時間就能一起轉動。",
   },
   good: "十六道光從歲時圖鑑飛出來，卡進四時鐘最外圈的空格——倒轉的齒輪停住，然後，開始往前走！",
   c: "4-3:world",
   effect: "fuel",
  },
 };
