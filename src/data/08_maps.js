const BLOCK = new Set("TWR~H^DMPCXLlBbonwvQprsg ".split(""));
const MAPS = (() => {
  function t(t, e, a) {
   return Array.from({ length: e }, () => Array(t).fill(a));
  }
  function e(t, e) {
   const a = t.length,
    s = t[0].length;
   for (let o = 0; o < s; o++) ((t[0][o] = e), (t[a - 1][o] = e));
   for (let o = 0; o < a; o++) ((t[o][0] = e), (t[o][s - 1] = e));
  }
  function a(t, e, a, s, o, n) {
   for (let i = a; i < a + o; i++) for (let a = e; a < e + s; a++) t[i] && void 0 !== t[i][a] && (t[i][a] = n);
  }
  function s(t, e, a) {
   for (let s = 0; s < e.length - 1; s++) {
    let [o, n] = e[s];
    const [i, r] = e[s + 1];
    for (; o !== i || n !== r;) ((t[n][o] = a), o !== i ? (o += Math.sign(i - o)) : (n += Math.sign(r - n)));
    t[n][o] = a;
   }
  }
  function o(t, e, a, s, o) {
   let n = s || 1;
   const i = () => ((n = (9301 * n + 49297) % 233280), n / 233280);
   for (let s = 1; s < t.length - 1; s++)
    for (let n = 1; n < t[0].length - 1; n++) o(t[s][n], n, s) && i() < a && (t[s][n] = e);
  }
  function n(t, e, a, s) {
   for (let o = -1; o <= 1; o++)
    for (let n = -1; n <= 1; n++) {
     const i = t[a + o];
     if (i && s.includes(i[e + n])) return !0;
    }
   return !1;
  }
  function i(t, e, s, o) {
   (a(t, e, s, o, 1, "^"), a(t, e, s + 1, o, 2, "H"));
  }
  const r = (t) => t.map((t) => t.join(""));
  const l = {};
  Object.assign(l, {
 "library": {
  "name": "學校圖書館",
  "theme": "library",
  "dark": 0,
  "music": "school",
  "bg": "library",
  "start": [
   3,
   7
  ],
  "ch": 0,
  "town": 1,
  "npcs": [
   {
    "id": "librarian",
    "x": 3,
    "y": 5,
    "art": "librarian",
    "talk": "librarian"
   }
  ],
  "objs": [
   {
    "id": "almanac",
    "x": 20,
    "y": 2,
    "type": "pickup",
    "glint": 1,
    "prop": "oldbook",
    "w": 0.62,
    "h": 0.68,
    "lift": 0.7,
    "back": 0.45
   }
  ],
  "spawns": [],
  "myths": [],
  "rows": [
   "WWWWWWWWWWWWWWWWWWWWWW",
   "WPPPPPPWDDDDWDDDDWDDDW",
   "WFFFFFFWFFFFWFFFFWFFFW",
   "WFDDFFFFFFFFFFFFFFFFFW",
   "WFDDFFFWDDDDWDDDDWFFFW",
   "WFFFFFFWFFFFWFFFFWFFFW",
   "WFXXXFFFFFFFFFFFFFFFFW",
   "WFFFFFFFFFFFFFFFFFFFFW",
   "WWWWWWWWWWWWWWWWWWWWWW"
  ]
 },
 "tribe": {
  "name": "千願之島・山上部落",
  "theme": "mountain",
  "music": "forest",
  "bg": "tribe",
  "start": [
   10,
   13
  ],
  "ch": 1,
  "warps": [
   {
    "x": 10,
    "y": 15,
    "to": "plaza",
    "tx": 12,
    "ty": 1
   }
  ],
  "signs": {
   "9,4": "小米田：收割後的小米要曬乾，祖靈祭時獻給祖靈。"
  },
  "npcs": [
   {
    "id": "grandma",
    "x": 7,
    "y": 5,
    "art": "grandma",
    "talk": "grandma"
   },
   {
    "id": "paiwan",
    "x": 16,
    "y": 4,
    "art": "paiwan",
    "talk": "paiwan"
   },
   {
    "id": "tsou",
    "x": 20,
    "y": 8,
    "art": "tsou",
    "talk": "tsou"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 12,
    "y": 8,
    "type": "crystal"
   },
   {
    "id": "tribeIntro",
    "x": 10,
    "y": 13,
    "type": "trigger",
    "scene": "tribeIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "blamefog",
     "blamefog",
     "ashcrow"
    ],
    "n": 5,
    "rect": [
     2,
     7,
     22,
     14
    ]
   }
  ],
  "myths": [
   {
    "id": "m1d",
    "x": 5,
    "y": 12
   },
   {
    "id": "m1e",
    "x": 18,
    "y": 12
   },
   {
    "id": "m1f",
    "x": 21,
    "y": 3
   }
  ],
  "elites": [
   {
    "id": "muteowl",
    "x": 2,
    "y": 12
   }
  ],
  "rows": [
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "T..SS.....RRRR.....SS..T",
   "T..SS..f..RRRR..f..SS..T",
   "T...,,,,,,,,,,,,,,,,...T",
   "T...,.....wwww....,....T",
   "TSS.,.O...wwww....,.SS.T",
   "TSS.,,,,,,,,,,,,,,,.SS.T",
   "T...,....T.....T..,....T",
   "T.T.,.......C..f..,..T.T",
   "T...,,,,,,,,,,,,,,,....T",
   "T.......f.,....T.......T",
   "TT.....T..,..........TTT",
   "T..T......,......T.....T",
   "T.........,.....f......T",
   "TT.....TT.,.TT......TT.T",
   "TTTTTTTTTT,TTTTTTTTTTTTT"
  ]
 },
 "plaza": {
  "name": "千願之島・山腳廣場",
  "theme": "meadow",
  "warm": 1,
  "music": "village",
  "bg": "plaza",
  "start": [
   12,
   1
  ],
  "ch": 1,
  "town": 1,
  "warps": [
   {
    "x": 12,
    "y": 0,
    "to": "tribe",
    "tx": 10,
    "ty": 14
   },
   {
    "x": 23,
    "y": 9,
    "to": "altar",
    "tx": 15,
    "ty": 21,
    "need": "altarOpen",
    "needMsg": "瓦旦：廣場東邊的小路通往石像的祭壇。先弄清楚部落、小廟、教堂大家各自在祈求什麼，再去吧。"
   }
  ],
  "signs": {},
  "npcs": [
   {
    "id": "temple",
    "x": 5,
    "y": 4,
    "art": "temple",
    "talk": "temple"
   },
   {
    "id": "pastor",
    "x": 17,
    "y": 4,
    "art": "pastor",
    "talk": "pastor"
   },
   {
    "id": "farmer",
    "x": 6,
    "y": 8,
    "art": "farmer",
    "talk": "farmer"
   },
   {
    "id": "tribeman",
    "x": 18,
    "y": 8,
    "art": "tribeman",
    "talk": "tribeman"
   },
   {
    "id": "churchlady",
    "x": 14,
    "y": 11,
    "art": "churchlady",
    "talk": "churchlady"
   },
   {
    "id": "shop",
    "x": 7,
    "y": 10,
    "art": "vendor",
    "talk": "shop:plaza",
    "dir": "down"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 18,
    "y": 11,
    "type": "crystal"
   },
   {
    "id": "faithLab",
    "x": 9,
    "y": 11,
    "type": "station",
    "scene": "faithLab",
    "label": "信仰小研究所"
   },
   {
    "id": "plazaIntro",
    "x": 12,
    "y": 2,
    "type": "trigger",
    "scene": "plazaIntro"
   }
  ],
  "spawns": [],
  "myths": [
   {
    "id": "m1a",
    "x": 14,
    "y": 13
   },
   {
    "id": "m1b",
    "x": 2,
    "y": 8
   },
   {
    "id": "m1c",
    "x": 9,
    "y": 13
   }
  ],
  "rows": [
   "TTTTTTTTTTTT,TTTTTTTTTTT",
   "T...........,..........T",
   "T.###.......,.....###..T",
   "T.#Y#.......,.....#K#..T",
   "T...,,,,,,,,,,,,,,,,,..T",
   "T...,...====,====...,..T",
   "T.HH,...=.......=...,HHT",
   "T.HH,...=...q...=...,HHT",
   "T...,...=.......=...,..,",
   "T...,...====,====...,..,",
   "T...,,,,,,,,,,,,,,,,,..,",
   "T.U....X....,.....C....T",
   "Tvvvvvv.....,.....vvvvvT",
   "Tvvvvvv.....,.....vvvvvT",
   "Tvvvvvv..f..,..f..vvvvvT",
   "TTTTTTTTTTTTTTTTTTTTTTTT"
  ]
 },
 "harbor": {
  "name": "簷下長街・河港渡口",
  "theme": "harbor",
  "music": "port",
  "bg": "harbor",
  "start": [
   12,
   7
  ],
  "ch": 2,
  "warps": [
   {
    "x": 11,
    "y": 0,
    "to": "street",
    "tx": 11,
    "ty": 11
   }
  ],
  "signs": {
   "22,6": "渡口：大船進不來以後，只剩小渡船來來去去。"
  },
  "npcs": [
   {
    "id": "boatman",
    "x": 13,
    "y": 8,
    "art": "boatman",
    "talk": "boatman"
   }
  ],
  "objs": [
   {
    "id": "harborIntro",
    "x": 12,
    "y": 7,
    "type": "trigger",
    "scene": "harborIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "wallfog",
     "wallfog",
     "crane"
    ],
    "n": 5,
    "rect": [
     2,
     1,
     23,
     7
    ]
   }
  ],
  "myths": [
   {
    "id": "m2b",
    "x": 3,
    "y": 6
   },
   {
    "id": "m2e",
    "x": 20,
    "y": 5
   },
   {
    "id": "m2f",
    "x": 15,
    "y": 2
   }
  ],
  "elites": [
   {
    "id": "dozer",
    "x": 22,
    "y": 2
   }
  ],
  "rows": [
   "TTTTTTTTTTT==TTTTTTTTTTTT",
   "T..T......,==,.......T..T",
   "T.........,==,..........T",
   "T..HH..,,,,==,,,,,..HH..T",
   "T..HH..,.........,..HH..T",
   "T......,..T...T..,......T",
   "T......,.........,....s.T",
   "T______,_________,______T",
   "T_____kkkk_____kkkk_____T",
   "T~~~~~kkkk~~J~~kkkk~~~~~T",
   "T~~~~~kkkk~~~~~kkkk~~~~~T",
   "T~~~~~~~~~~~~~~~~~~~~~~~T",
   "TTTTTTTTTTTTTTTTTTTTTTTTT"
  ]
 },
 "street": {
  "name": "簷下長街・老街",
  "theme": "oldtown",
  "warm": 1,
  "music": "city",
  "bg": "street",
  "start": [
   11,
   11
  ],
  "ch": 2,
  "town": 1,
  "warps": [
   {
    "x": 11,
    "y": 12,
    "to": "harbor",
    "tx": 11,
    "ty": 1
   },
   {
    "x": 25,
    "y": 2,
    "to": "demolish",
    "tx": 15,
    "ty": 1,
    "need": "demoOpen",
    "needMsg": "簷簷：街尾就是拆除工地……你們先多認識這條街：布莊、廟口、還有街上的人。"
   }
  ],
  "signs": {
   "22,5": "老街：前面做生意，後面和樓上住人。"
  },
  "npcs": [
   {
    "id": "cloth",
    "x": 3,
    "y": 5,
    "art": "cloth",
    "talk": "cloth"
   },
   {
    "id": "craft",
    "x": 20,
    "y": 5,
    "art": "craft",
    "talk": "craft"
   },
   {
    "id": "soup",
    "x": 16,
    "y": 9,
    "art": "soup",
    "talk": "soup"
   },
   {
    "id": "basket",
    "x": 5,
    "y": 9,
    "art": "basket",
    "talk": "basket"
   },
   {
    "id": "shop",
    "x": 6,
    "y": 9,
    "art": "vendor",
    "talk": "shop:street",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 11,
    "y": 8,
    "type": "crystal"
   },
   {
    "id": "streetLab",
    "x": 4,
    "y": 7,
    "type": "station",
    "scene": "streetLab",
    "label": "老街時光機"
   },
   {
    "id": "streetIntro",
    "x": 11,
    "y": 11,
    "type": "trigger",
    "scene": "streetIntro"
   }
  ],
  "spawns": [],
  "myths": [
   {
    "id": "m2a",
    "x": 17,
    "y": 5
   },
   {
    "id": "m2c",
    "x": 21,
    "y": 10
   },
   {
    "id": "m2d",
    "x": 7,
    "y": 11
   }
  ],
  "rows": [
   "HHHHHHHHHHHHHHHHHHHHHHHHHH",
   "HAAAAAAAAA==AAAAAAAAAAAAAH",
   "H=========================",
   "H=========================",
   "HAAAAAAAAA==AAAAAAAAAAAAAH",
   "H.........==..........s..H",
   "H..T...###==###...T......H",
   "H......#Y#==#U#..........H",
   "H.....X====C========.....H",
   "H..........==............H",
   "H.ff..T....==.....T...ff.H",
   "H..........==............H",
   "HHHHHHHHHHH==HHHHHHHHHHHHH"
  ]
 },
 "field": {
  "name": "晨昏之田・稻浪埂",
  "theme": "noon",
  "music": "plain",
  "bg": "field",
  "start": [
   13,
   12
  ],
  "ch": 3,
  "town": 1,
  "warps": [
   {
    "x": 23,
    "y": 3,
    "to": "mount",
    "tx": 1,
    "ty": 3
   }
  ],
  "signs": {
   "21,10": "曆書屋：農民曆、日曆、月曆，什麼曆都有。"
  },
  "npcs": [
   {
    "id": "oldfarmer",
    "x": 9,
    "y": 7,
    "art": "oldfarmer",
    "talk": "oldfarmer"
   },
   {
    "id": "li",
    "x": 18,
    "y": 3,
    "art": "li",
    "talk": "liField",
    "flag": "!liJoined"
   },
   {
    "id": "teacher3",
    "x": 5,
    "y": 2,
    "art": "teacher",
    "talk": "teacher3"
   },
   {
    "id": "shop",
    "x": 3,
    "y": 11,
    "art": "vendor",
    "talk": "shop:field",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 1,
    "y": 10,
    "type": "crystal"
   },
   {
    "id": "fieldLab",
    "x": 8,
    "y": 10,
    "type": "station",
    "scene": "fieldLab",
    "label": "晨昏觀測站"
   },
   {
    "id": "fieldIntro",
    "x": 13,
    "y": 12,
    "type": "trigger",
    "scene": "fieldIntro"
   }
  ],
  "spawns": [],
  "myths": [
   {
    "id": "m3a",
    "x": 16,
    "y": 11
   },
   {
    "id": "m3b",
    "x": 12,
    "y": 5
   },
   {
    "id": "m3e",
    "x": 21,
    "y": 9
   }
  ],
  "rows": [
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "T..HH......,......HH...T",
   "T..HH......,......HH...T",
   "T..,,,,,,,,,,,,,,,,,,..,",
   "T..,.vvvvvv..wwwwww.,..,",
   "T..,.vvvvvv..wwwwww.,..,",
   "T..,.vvvvvv..wwwwww.,..T",
   "T..,,,,,,,,,,,,,,,,,,..T",
   "T..,.vvvvvv..vvvvvv.,..T",
   "T..,.vvvvvv..vvvvvv.,..T",
   "TC.X.........,.......s.T",
   "T....T...f...,...T.....T",
   "T.......T....,.........T",
   "TTTTTTTTTTTTT,TTTTTTTTTT"
  ]
 },
 "mount": {
  "name": "晨昏之田・山海之間",
  "theme": "seaside",
  "music": "home",
  "bg": "mount",
  "start": [
   1,
   3
  ],
  "ch": 3,
  "warps": [
   {
    "x": 0,
    "y": 3,
    "to": "field",
    "tx": 22,
    "ty": 3
   },
   {
    "x": 23,
    "y": 6,
    "to": "noontower",
    "tx": 15,
    "ty": 21,
    "need": "noonOpen",
    "needMsg": "小曆：正午鐘臺就在山上……要先修好我。去問山上的布農族長者、海邊的達悟族叔叔，還有路上的魯凱族獵人吧。"
   }
  ],
  "signs": {},
  "npcs": [
   {
    "id": "bunun",
    "x": 11,
    "y": 2,
    "art": "bunun",
    "talk": "bunun"
   },
   {
    "id": "rukai",
    "x": 19,
    "y": 5,
    "art": "rukai",
    "talk": "rukai"
   },
   {
    "id": "tao",
    "x": 17,
    "y": 9,
    "art": "tao",
    "talk": "tao"
   }
  ],
  "objs": [],
  "spawns": [
   {
    "ids": [
     "noonfog",
     "noonfog",
     "glaremoth"
    ],
    "n": 6,
    "rect": [
     2,
     3,
     22,
     11
    ]
   }
  ],
  "myths": [
   {
    "id": "m3c",
    "x": 5,
    "y": 8
   },
   {
    "id": "m3d",
    "x": 12,
    "y": 5
   },
   {
    "id": "m3f",
    "x": 21,
    "y": 8
   }
  ],
  "elites": [
   {
    "id": "sundial",
    "x": 3,
    "y": 10
   }
  ],
  "rows": [
   "RRRRRRRRRRRRRRRRRRRRRRRR",
   "R..TT....SS.....T...TTTR",
   "R..T.....SS..........T.R",
   ",,,,,,,,,,,,,,,,,,,,...R",
   "R.T....T......,....,...R",
   "R...f.........,..T.,..TR",
   "RT......T.....,....,....",
   "R.....,,,,,,,,,,,,,,...R",
   "R.....,...........T....R",
   "R_____,________________R",
   "R______________J___J___R",
   "R______________________R",
   "R~~~~~~~~~~~~~~~~~~~~~~R",
   "RRRRRRRRRRRRRRRRRRRRRRRR"
  ]
 },
 "lantern": {
  "name": "長夜無節・節慶大街",
  "theme": "night",
  "dark": 1,
  "warm": 1,
  "music": "volt",
  "bg": "lantern",
  "start": [
   14,
   11
  ],
  "ch": 4,
  "town": 1,
  "warps": [
   {
    "x": 11,
    "y": 0,
    "to": "museum",
    "tx": 10,
    "ty": 8
   }
  ],
  "signs": {
   "23,10": "節慶大街：燈籠一盞也沒亮。今天是什麼日子？"
  },
  "npcs": [
   {
    "id": "tangyuan",
    "x": 9,
    "y": 10,
    "art": "tangyuan",
    "talk": "tangyuan"
   },
   {
    "id": "deng",
    "x": 18,
    "y": 6,
    "art": "deng",
    "talk": "dengMeet",
    "flag": "!c4_deng"
   },
   {
    "id": "shop",
    "x": 8,
    "y": 11,
    "art": "vendor",
    "talk": "shop:lantern",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 15,
    "y": 10,
    "type": "crystal"
   },
   {
    "id": "lanternIntro",
    "x": 14,
    "y": 11,
    "type": "trigger",
    "scene": "lanternIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "samefog",
     "samefog",
     "dimlantern"
    ],
    "n": 5,
    "rect": [
     1,
     4,
     25,
     8
    ]
   }
  ],
  "myths": [
   {
    "id": "m4a",
    "x": 4,
    "y": 11
   },
   {
    "id": "m4b",
    "x": 20,
    "y": 11
   },
   {
    "id": "m4c",
    "x": 24,
    "y": 1
   }
  ],
  "elites": [
   {
    "id": "greymoon",
    "x": 2,
    "y": 1
   }
  ],
  "rows": [
   "WWWWWWWWWWW==WWWWWWWWWWWWW",
   "W.........E==E...........W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.e..e...e..e...e..e...e.W",
   "W========================W",
   "W========================W",
   "W.e..e...e..e...e..e...e.W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.......X......C.......s.W",
   "W..T..........,.......T..W",
   "WWWWWWWWWWWWWW,WWWWWWWWWWW"
  ]
 },
 "museum": {
  "name": "長夜無節・祭典月曆館",
  "theme": "hall",
  "music": "memory",
  "bg": "museum",
  "start": [
   10,
   8
  ],
  "ch": 4,
  "town": 1,
  "warps": [
   {
    "x": 10,
    "y": 9,
    "to": "lantern",
    "tx": 11,
    "ty": 1
   },
   {
    "x": 21,
    "y": 3,
    "to": "nightmaze",
    "tx": 15,
    "ty": 1,
    "need": "nightOpen",
    "needMsg": "守館老奶奶：走廊深處還很暗。先把十六族的歲時壁畫都點亮吧。"
   }
  ],
  "npcs": [
   {
    "id": "keeper",
    "x": 3,
    "y": 7,
    "art": "keeper",
    "talk": "keeper"
   }
  ],
  "objs": [
   {
    "id": "mu_atayal",
    "x": 1,
    "y": 2,
    "type": "station",
    "scene": "mural_atayal",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_paiwan",
    "x": 2,
    "y": 2,
    "type": "station",
    "scene": "mural_paiwan",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_tsou",
    "x": 3,
    "y": 2,
    "type": "station",
    "scene": "mural_tsou",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_tao",
    "x": 4,
    "y": 2,
    "type": "station",
    "scene": "mural_tao",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_bunun",
    "x": 5,
    "y": 2,
    "type": "station",
    "scene": "mural_bunun",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_rukai",
    "x": 6,
    "y": 2,
    "type": "station",
    "scene": "mural_rukai",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_thao",
    "x": 7,
    "y": 2,
    "type": "station",
    "scene": "mural_thao",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_amis",
    "x": 8,
    "y": 2,
    "type": "station",
    "scene": "mural_amis",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_truku",
    "x": 9,
    "y": 2,
    "type": "station",
    "scene": "mural_truku",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_puyuma",
    "x": 10,
    "y": 2,
    "type": "station",
    "scene": "mural_puyuma",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_saisiyat",
    "x": 13,
    "y": 2,
    "type": "station",
    "scene": "mural_saisiyat",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_kavalan",
    "x": 14,
    "y": 2,
    "type": "station",
    "scene": "mural_kavalan",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_sakizaya",
    "x": 15,
    "y": 2,
    "type": "station",
    "scene": "mural_sakizaya",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_seediq",
    "x": 16,
    "y": 2,
    "type": "station",
    "scene": "mural_seediq",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_hla",
    "x": 17,
    "y": 2,
    "type": "station",
    "scene": "mural_hla",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_kana",
    "x": 18,
    "y": 2,
    "type": "station",
    "scene": "mural_kana",
    "label": "祭典壁畫"
   },
   {
    "id": "festLab",
    "x": 5,
    "y": 8,
    "type": "station",
    "scene": "festLab",
    "label": "節慶時間輪"
   },
   {
    "id": "museumIntro",
    "x": 10,
    "y": 8,
    "type": "trigger",
    "scene": "museumIntro"
   }
  ],
  "spawns": [],
  "myths": [{"id": "m4d", "x": 7, "y": 5}, {"id": "m4e", "x": 16, "y": 5}, {"id": "m4f", "x": 16, "y": 8}],
  "rows": [
   "WWWWWWWWWWWWWWWWWWWWWW",
   "WPPPPPPPPPPWPPPPPPPPPW",
   "WGGGGGGGGGGWGGGGGGGGGW",
   "WGGGGGGGGGGGGGGGGGGGG.",
   "WGGGGGGGGGGWGGGGGGGGGW",
   "WGGGGGGGGGGWGGGGGGGGGW",
   "WWWWWWGGWWWWWWWWWWWWWW",
   "WGGGGGGGGGGGGGGGGGGGGW",
   "WGGGGGGGGGGGGGGGGGGGGW",
   "WWWWWWWWWWGGWWWWWWWWWW"
  ]
 },
 "city": {
  "name": "四時之巔・港城",
  "theme": "harborcity",
  "music": "city",
  "bg": "city",
  "start": [
   13,
   10
  ],
  "ch": 5,
  "town": 1,
  "warps": [
   {
    "x": 12,
    "y": 0,
    "to": "tower",
    "tx": 15,
    "ty": 21,
    "need": "towerOpen",
    "needMsg": "小曆：要先穿過這座城：職業街、紀念廣場、市集、還有地球日的海報，都去看看吧。"
   }
  ],
  "signs": {
   "24,9": "港城：十幾種語言寫成的招牌，紅綠燈停在黃燈。"
  },
  "npcs": [
   {
    "id": "teacher5",
    "x": 4,
    "y": 4,
    "art": "teacher",
    "talk": "teacher5"
   },
   {
    "id": "nurse",
    "x": 11,
    "y": 4,
    "art": "nurse",
    "talk": "nurse"
   },
   {
    "id": "police",
    "x": 16,
    "y": 4,
    "art": "police",
    "talk": "police"
   },
   {
    "id": "monument",
    "x": 12,
    "y": 6,
    "art": "monument",
    "talk": "monument"
   },
   {
    "id": "vendor5",
    "x": 6,
    "y": 9,
    "art": "foreign",
    "talk": "vendor5"
   },
   {
    "id": "kid",
    "x": 19,
    "y": 9,
    "art": "kid",
    "talk": "kid5"
   },
   {
    "id": "shop",
    "x": 16,
    "y": 10,
    "art": "vendor",
    "talk": "shop:city",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 11,
    "y": 9,
    "type": "crystal"
   },
   {
    "id": "dayLab",
    "x": 20,
    "y": 6,
    "type": "station",
    "scene": "dayLab",
    "label": "節日分類館"
   },
   {
    "id": "cityIntro",
    "x": 13,
    "y": 10,
    "type": "trigger",
    "scene": "cityIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "forgetfog",
     "forgetfog",
     "stopgear"
    ],
    "n": 5,
    "rect": [
     2,
     3,
     24,
     7
    ]
   }
  ],
  "myths": [
   {
    "id": "m5a",
    "x": 3,
    "y": 10
   },
   {
    "id": "m5b",
    "x": 22,
    "y": 5
   },
   {
    "id": "m5c",
    "x": 8,
    "y": 6
   },
   {
    "id": "m5d",
    "x": 17,
    "y": 6
   },
   {
    "id": "m5e",
    "x": 24,
    "y": 10
   },
   {
    "id": "m5f",
    "x": 9,
    "y": 10
   }
  ],
  "elites": [
   {
    "id": "pendulum",
    "x": 24,
    "y": 6
   }
  ],
  "rows": [
   "HHHHHHHHHHHH==HHHHHHHHHHHH",
   "H.HHHH..HHHH==HHHH..HHHH.H",
   "H.HHHH..HHHH==HHHH..HHHH.H",
   "H========================H",
   "H=.......=........=.....=H",
   "H=.T.....=...q....=..T..=H",
   "H=.......=........=.....=H",
   "H========================H",
   "H.AAAA..AAAA==AAAA..AAAA.H",
   "H..........C==.X.......s.H",
   "H..T.......=====.....T...H",
   "H_________________________",
   "H~~~~~~~~~~~~~~~~~~~~~~~~H",
   "HHHHHHHHHHHHHHHHHHHHHHHHHH"
  ]
 }
});
  const c = (e, s) => {
   const i = (function (e, s, o, n, i, r, l) {
    let c = o;
    const d = () => ((c = (16807 * c) % 2147483647), (c - 1) / 2147483646),
     f = t(e, s, n),
     p = 1 | Math.floor(e / 2),
     h = [];
    for (let t = 7; t < s - 1; t += 2) for (let a = 1; a < e - 1; a += 2) h.push([a, t]);
    const m = new Set(),
     u = [[p, s - 2]];
    for (m.add(p + "," + (s - 2)), f[s - 2][p] = i; u.length;) {
     const [t, a] = u[u.length - 1],
      o = [
       [2, 0],
       [-2, 0],
       [0, 2],
       [0, -2],
      ]
       .map(([e, s]) => [t + e, a + s, e, s])
       .filter(([t, a]) => t > 0 && t < e - 1 && a > 6 && a < s - 1 && !m.has(t + "," + a));
     if (!o.length) {
      u.pop();
      continue;
     }
     const [n, r, l, c] = o[Math.floor(d() * o.length)];
     ((f[a + c / 2][t + l / 2] = i), (f[r][n] = i), m.add(n + "," + r), u.push([n, r]));
    }
    for (let t = 7; t < s - 1; t++)
     for (let a = 1; a < e - 1; a++)
      f[t][a] === n &&
       d() < l &&
       ((f[t][a - 1] === i && f[t][a + 1] === i) || (f[t - 1][a] === i && f[t + 1][a] === i)) &&
       (f[t][a] = i);
    (a(f, p - 5, 1, 11, 4, i),
     (f[5][p] = "g"),
     (f[6][p] = i),
     (f[7][p] = i),
     (f[s - 1][p] = i),
     a(f, p - 2, s - 3, 5, 2, i));
    const g = {},
     y = [[p, s - 2]];
    for (g[p + "," + (s - 2)] = 0; y.length;) {
     const [t, a] = y.shift();
     [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
     ].forEach(([o, n]) => {
      const r = t + o,
       l = a + n;
      l > 6 &&
       l < s - 1 &&
       r > 0 &&
       r < e - 1 &&
       f[l][r] === i &&
       null == g[r + "," + l] &&
       ((g[r + "," + l] = g[t + "," + a] + 1), y.push([r, l]));
     });
    }
    const b = h
      .filter(
       ([t, e]) =>
        f[e][t] === i &&
        e < s - 4 &&
        1 ===
         [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
         ].filter(([a, s]) => f[e + s][t + a] === i).length,
      )
      .sort((t, e) => g[e[0] + "," + e[1]] - g[t[0] + "," + t[1]]),
     w = [];
    for (const t of b)
     if ((w.every((a) => Math.abs(a[0] - t[0]) + Math.abs(a[1] - t[1]) > e / 3) && w.push(t), 3 === w.length)) break;
    return (
     w.forEach(([t, e]) => {
      f[e][t] = r;
     }),
     { m: f, cx: p, sw: w, gate: [p, 5] }
    );
   })(31, 23, s.seed, s.wall, s.floor, s.sw, s.loops || 0.07);
   s.deco && o(i.m, s.deco, 0.18, s.seed, (t, e, a) => t === s.wall && n(i.m, e, a, [s.floor]) && a > 5);
   const c = !!s.flip;
   let d = i.m;
   const f = i.sw.slice();
   let p = i.gate,
    h = [i.cx, 2],
    m = [
     [i.cx + 2, 21],
     [i.cx - 4, 2],
    ],
    u = [i.cx, 22];
   if (c) {
    d = d.slice().reverse();
    const t = (t) => [t[0], 22 - t[1]];
    (f.forEach((e, a) => {
     f[a] = t(e);
    }),
     (p = t(p)),
     (h = t(h)),
     (m = m.map(t)),
     (u = t(u)));
   }
   (m.forEach(([t, e]) => {
    d[e][t] = "C";
   }),
    (l[e] = Object.assign(
     {
      rows: r(d),
      start: [u[0], c ? 1 : 21],
      ranks: [35, 45, 20],
      seals: { from: s.sw, to: s.to, at: f, gates: [p], floor: s.floor, msg: s.msg, open: s.open, hint: s.hint },
      npcs: [],
      myths: [],
      spawns: [{ ids: s.mobs, n: 7, rect: [1, 7, 30, 20].map((t, e) => (c && e % 2 ? (1 === e ? 2 : 15) : t)) }],
      objs: [{ id: s.boss, x: h[0], y: h[1], type: "trigger", scene: s.boss }],
     },
     s.def,
    )));
  };
  c("altar", {"seed": 4242, "wall": "R", "floor": "G", "sw": "l", "to": "L", "boss": "boss1", "mobs": ["blamefog", "ashcrow", "blamefog"], "msg": "祈福燈亮了！不同的信仰，祈求的都是平安。", "open": "三盞祈福燈都亮了！祭壇的石門慢慢打開。", "hint": "石門被噤聲結界封住。找到迷宮裡三盞熄滅的「祈福燈」，走到燈旁點一下，把它們點亮。", "def": {"name": "噤聲祭壇", "lowWall": 0.6, "theme": "altar", "music": "cave", "bg": "altar", "ch": 1, "warps": [{"x": 15, "y": 22, "to": "plaza", "tx": 22, "ty": 9}]}});
  c("demolish", {"seed": 777, "wall": "H", "floor": "=", "sw": "l", "to": "L", "boss": "boss2", "mobs": ["wallfog", "crane", "wallfog"], "flip": 1, "msg": "老屋的燈重新亮了：有人住、有生意，老街就是活的。", "open": "三間老屋都亮起燈！拆除工地的鐵門被推開了。", "hint": "鐵門鎖著。找到工地裡三間「熄燈的老屋」，走到門前點一下，把燈點亮。", "def": {"name": "拆除工地", "lowWall": 1.0, "theme": "oldtown", "music": "mine", "bg": "demolish", "ch": 2, "warps": [{"x": 15, "y": 0, "to": "street", "tx": 24, "ty": 2}]}});
  c("noontower", {"seed": 9001, "wall": "R", "floor": ",", "sw": "l", "to": "L", "boss": "boss3", "mobs": ["noonfog", "glaremoth", "noonfog"], "msg": "日晷的影子動了一格！時間跟著太陽走。", "open": "三座日晷的影子都動了！鐘臺的門打開了。", "hint": "鐘臺的門卡在正午。找到迷宮裡三座「影子不動的日晷」，走到旁邊點一下，讓影子重新移動。", "def": {"name": "正午鐘臺", "lowWall": 0.7, "theme": "noon", "music": "twin", "bg": "noontower", "ch": 3, "warps": [{"x": 15, "y": 22, "to": "mount", "tx": 22, "ty": 6}]}});
  c("nightmaze", {"seed": 31337, "wall": "W", "floor": "G", "sw": "e", "to": "E", "boss": "boss4", "mobs": ["samefog", "dimlantern", "samefog"], "flip": 1, "msg": "一盞節慶燈籠亮了！每一個夜晚都可以不一樣。", "open": "三盞燈籠都亮了！長夜迴廊的盡頭，傳來燈燈的聲音。", "hint": "迴廊深處被長夜封住。找到三盞「熄滅的節慶燈籠」，走到旁邊點一下，把它們點亮；門前還有三道謎題門。", "def": {"name": "長夜迴廊", "lowWall": 1.0, "theme": "night", "dark": 1, "music": "cave", "bg": "nightmaze", "ch": 4, "warps": [{"x": 15, "y": 0, "to": "museum", "tx": 20, "ty": 3}]}});
  c("tower", {"seed": 2026, "wall": "W", "floor": "G", "sw": "l", "to": "L", "boss": "boss5", "mobs": ["forgetfog", "stopgear", "forgetfog"], "msg": "一座停住的鐘重新走了起來！滴答、滴答。", "open": "三座鐘都走起來了！通往鐘塔頂層的大門打開。", "hint": "頂層的門被停住的時間鎖住。找到塔裡三座「停住的鐘」，走到旁邊點一下，讓它們重新走動。", "def": {"name": "四時鐘塔", "lowWall": 1.0, "theme": "tower", "music": "finale", "bg": "tower", "ch": 5, "warps": [{"x": 15, "y": 22, "to": "city", "tx": 13, "ty": 1}]}});
  // 長夜迴廊：三道謎題門擺在首領前（燈燈被關在裡面）
  (() => {
   const t = l.nightmaze;
   const gx = t.objs[0].x, gy = t.objs[0].y;
   t.objs.push(
    { id: "p1", x: gx - 3, y: gy - 1, type: "station", scene: "puzzle1", label: "第一道謎題門" },
    { id: "p2", x: gx + 3, y: gy - 1, type: "station", scene: "puzzle2", label: "第二道謎題門" },
    { id: "p3", x: gx + 2, y: gy + 1, type: "station", scene: "puzzle3", label: "燈燈的籠子" },
   );
  })();
  window.MAPGEN = { blank: t, border: e, rect: a, line: s, scatter: o, near: n, house: i, S: r, lair: c };
  return l;
 })();
