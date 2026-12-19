// 網頁圖鑑：圖在 sprites.js（build_web.py 產生），介紹在 info.json，存檔碼在 savecode.js
(function () {
  "use strict";
  var S = window.SPRITES, C = window.SaveCode;
  var TIER_COLOR = ["#AAAAAA", "#55AAFF", "#AA55FF", "#FFAA00", "#FF55AA", "#FF5500", "#55FFAA"];
  var UNSEEN = "#0055AA";

  // ---------------------------------------------------------------- 文字
  var T = {
    zh: {
      title: "像素小貓咪：海洋圖鑑",
      subtitle: "Garmin 錶面上的貓咪咪幾，每天陪你達成目標、出海釣魚。這裡是他的海洋圖鑑。",
      codeHead: "我的圖鑑",
      codeHow: "在手錶上長按海面打開狀態頁，一直往右翻過圖鑑最後一頁，就會看到 35 個字的存檔碼。貼在這裡就能看自己的收集；不貼的話，下面是完整的圖鑑。存檔碼只在你的瀏覽器裡解讀，不會上傳。",
      codeGo: "看我的圖鑑",
      codeClear: "清除",
      codeBad: "存檔碼讀不懂，請檢查有沒有打錯（0 和 O、1 和 I 都可以）。",
      codeOk: "讀到了！",
      spoiler: "還沒遇到的也顯示（劇透）",
      tiers: ["普通", "少見", "稀有", "傳說", "好吃的魚", "沉沒的東西", "奇景"],
      notes: [
        "每個達標日釣到一隻。最常見的一群，60% 的機會從這裡出現。",
        "28% 的機會。衝浪日會多釣一隻少見的生物。",
        "10% 的機會。潛水日會多釣一隻稀有生物。",
        "只有 2% 的機會；連續 45 個達標日沒遇到，下一個達標日一定出現。",
        "每 3 個達標日，咪幾會多釣一條好吃的魚，另外收在這一頁。",
        "每 7 個達標日，咪幾會在海底發現一樣東西。這一頁是沉在海裡的交通工具和傳奇。",
        "海底發現的另一半：遺跡、自然奇觀和說不出來歷的東西。全部 24 個要 168 個達標日。"
      ],
      lv: "等級", xpTo: "升級還要", streak: "連續達標", best: "最長連續", days: "總達標天數", tickets: "休息券",
      dexN: "海洋生物", tastyN: "好吃的魚", findN: "海底發現", allN: "收集總數", dayUnit: " 天", xpUnit: " 經驗",
      nextFind: function (n) { return "再 " + n + " 個達標日有新的發現"; },
      nextTasty: function (n) { return n === 0 ? "下一個達標日會多釣一條好吃的魚" : "再 " + (n + 1) + " 個達標日多釣一條好吃的魚"; },
      gearHead: "目前的裝備",
      unknown: "？？？",
      sci: "學名", where: "棲息", size: "大小", dish: "吃法", miji: "咪幾說",
      gotIt: "已收集", notYet: "還沒遇到", tapHint: "點卡片看介紹。",
      support: "☕ 喜歡咪幾嗎？請作者喝杯咖啡",
      footer: "像素小貓咪：海洋圖鑑（Pixel Cat Ocean Collection）是 Garmin Connect IQ 錶面。介紹文字為一般科普，數字取常見的約略值。",
      guideHead: "怎麼玩",
      storyHead: "咪幾與海",
      store: "在 Garmin Connect IQ 商店下載錶面", storeUrl: "https://apps.garmin.com/zh-TW/apps/7665a144-d006-4748-bb80-b93f9edf7bf1",
      liteNote: "Descent Mk2 / Mk2i、fēnix 6X Pro：", lite: "海洋圖鑑 Lite",
      liteUrl: "https://apps.garmin.com/zh-TW/apps/96dbb715-24d1-444e-b546-09a6ef3d0e50",
      miniNote: "fēnix 5 Plus、fēnix 6、Forerunner 245 / 945、Venu Sq 等錶面記憶體較小的手錶：", mini: "海洋圖鑑 Mini", miniSub: "Mini 只有釣魚場景。完整版、Lite、Mini 的存檔碼通用，換錶可以接著玩，這裡也都能讀",
      miniUrl: "https://apps.garmin.com/zh-TW/apps/23778149-5c02-4229-8f16-e35c070be7a6"
    },
    en: {
      title: "Pixel Cat Ocean Collection",
      subtitle: "Miji the pixel cat lives on your Garmin watch face, cheers you on toward your daily goals and goes fishing. This is Miji's ocean collection.",
      codeHead: "My collection",
      codeHow: "On the watch, long-press the sea to open the status page, then keep turning right past the last collection page to see your 35-character save code. Paste it here to see your own collection; without it you see the full collection below. The code is read only in your browser and never uploaded.",
      codeGo: "Show my collection",
      codeClear: "Clear",
      codeBad: "That code doesn't read right. Please check for typos (0/O and 1/I are both fine).",
      codeOk: "Got it!",
      spoiler: "Also show what I haven't met yet (spoilers)",
      tiers: ["Common", "Special", "Rare", "Legend", "Tasty", "Wrecks", "Wonders"],
      notes: [
        "Every goal day Miji catches one creature. The everyday crowd: a 60% chance.",
        "A 28% chance. Surf days add an extra catch from this page.",
        "A 10% chance. Dive days add an extra rare catch.",
        "Only 2%. After 45 goal days without one, the next goal day brings a legend for sure.",
        "Every 3rd goal day Miji catches a tasty fish as a bonus. They are kept on this page.",
        "Every 7th goal day Miji finds something on the seabed. This page holds sunken vehicles and legends.",
        "The other half of the seabed finds: ruins, natural wonders and things nobody can explain. All 24 take 168 goal days."
      ],
      lv: "Level", xpTo: "XP to next level", streak: "Streak", best: "Best streak", days: "Goal days", tickets: "Rest tickets",
      dexN: "Sea life", tastyN: "Tasty fish", findN: "Seabed finds", allN: "Collected", dayUnit: " d", xpUnit: " XP",
      nextFind: function (n) { return "Next find in " + n + " goal day" + (n > 1 ? "s" : ""); },
      nextTasty: function (n) { return n === 0 ? "Next goal day brings a tasty fish" : "A tasty fish in " + (n + 1) + " goal days"; },
      gearHead: "Current gear",
      unknown: "???",
      sci: "Scientific name", where: "Lives in", size: "Size", dish: "On the table", miji: "Miji says",
      gotIt: "Collected", notYet: "Not met yet", tapHint: "Tap a card to read about it.",
      support: "☕ Like Miji? Buy the author a coffee",
      footer: "Pixel Cat Ocean Collection is a Garmin Connect IQ watch face. The notes are general science; numbers are typical, rounded values.",
      guideHead: "How it works",
      storyHead: "Miji and the Sea",
      store: "Get the watch face on the Garmin Connect IQ Store", storeUrl: "https://apps.garmin.com/en-US/apps/7665a144-d006-4748-bb80-b93f9edf7bf1",
      liteNote: "Descent Mk2 / Mk2i, fēnix 6X Pro:", lite: "Pixel Cat Ocean Lite",
      liteUrl: "https://apps.garmin.com/en-US/apps/96dbb715-24d1-444e-b546-09a6ef3d0e50",
      miniNote: "For watches with less watch face memory (fēnix 5 Plus, fēnix 6, Forerunner 245 / 945, Venu Sq and more):", mini: "Pixel Cat Ocean Mini", miniSub: "Mini has the fishing scene only. All three share one save code: switch watches and keep playing, and this page reads any of them",
      miniUrl: "https://apps.garmin.com/en-US/apps/23778149-5c02-4229-8f16-e35c070be7a6"
    }
  };

  // 解鎖（和 0_develop/pixel-cat-ocean/source/Rules.mc 一樣的門檻）
  var GEAR = [
    { by: "lv", need: [0, 2, 3, 5, 7, 10, 12, 15, 18, 20, 23, 26, 29, 32, 35, 38, 41, 44, 47, 50, 53, 56, 59, 62, 65, 68, 71, 74, 77, 80, 83, 86, 89, 92, 95, 100, 0, 0],
      zh: ["沒有", "樹葉", "紅蝴蝶結", "花圈", "草帽", "水手帽", "斗笠", "漁夫帽", "雨衣帽", "沙灘帽", "毛線帽", "鴨舌帽", "頭盔", "雪帽", "貝雷帽", "生日帽", "鹿角帽", "聖誕帽", "安全帽", "廚師帽", "警察帽", "偵探帽", "飛行帽", "軍帽", "博士帽", "清朝官帽", "古代官帽", "牛仔帽", "女巫帽", "原住民帽", "酋長帽", "紳士帽", "熊皮帽", "財神帽", "高帽", "皇冠", "耳機", "墨鏡"],
      en: ["None", "Leaf", "Red bow", "Flower crown", "Straw hat", "Sailor cap", "Bamboo hat", "Bucket hat", "Rain hat", "Sun hat", "Beanie", "Baseball cap", "Bike helmet", "Snow hat", "Beret", "Party hat", "Antlers", "Santa hat", "Hard hat", "Chef's hat", "Police cap", "Detective hat", "Aviator hat", "Army cap", "Graduation cap", "Qing official hat", "Official's hat", "Cowboy hat", "Witch hat", "Feather headband", "Chief headdress", "Fedora", "Bearskin hat", "Fortune god hat", "Top hat", "Crown", "Headphones", "Sunglasses"], head: { zh: "頭飾", en: "Hat" } },
    { by: "days", need: [0, 7, 30, 60, 100], zh: ["竹竿", "玻璃纖維竿", "碳纖維竿", "銀釣竿", "金釣竿"], en: ["Bamboo rod", "Glass rod", "Carbon rod", "Silver rod", "Gold rod"], head: { zh: "釣竿", en: "Rod" } },
    { by: "best", need: [0, 2, 3, 5, 7, 10, 14, 18, 21, 30, 40, 45, 60, 100, 150],
      zh: ["竹筏", "木船", "SUP 立槳", "橡皮艇", "輕艇", "獨木舟", "漁船", "風帆", "快艇", "海盜船", "帆船", "海盜大帆船", "潛水船", "郵輪", "潛水艇"],
      en: ["Bamboo raft", "Wooden boat", "SUP", "Dinghy", "Kayak", "Canoe", "Fishing boat", "Windsurf", "Speedboat", "Pirate ship", "Sailboat", "Pirate galleon", "Dive boat", "Cruise ship", "Submarine"], head: { zh: "船", en: "Boat" } },
    { by: "tasty", need: [0, 1, 2, 4, 6, 8, 10, 12], zh: ["還沒有", "衝浪場景", "藍色衝浪板", "粉紅衝浪板", "白色衝浪板", "綠色衝浪板", "銀色衝浪板", "黃金衝浪板"],
      en: ["Not yet", "Surf scene", "Blue board", "Pink board", "White board", "Green board", "Silver board", "Gold board"], head: { zh: "衝浪", en: "Surf" } },
    { by: "dex", need: [0, 5, 10, 15, 20, 30, 36, 40, 42, 43], zh: ["還沒有", "潛水場景＋面鏡", "呼吸管", "短蛙鞋", "防寒衣", "氣瓶", "潛水電腦錶", "高氧氣瓶", "銀氣瓶", "金氣瓶"],
      en: ["Not yet", "Dive scene + mask", "Snorkel", "Fins", "Wetsuit", "Scuba tank", "Dive computer", "Nitrox tank", "Silver tank", "Gold tank"], head: { zh: "潛水", en: "Dive" } }
  ];

  // 玩法說明的「解鎖」：從 GEAR 產生，一類一張卡片，每個造型一個標籤（門檻在前）
  var UNLOCK = {
    cond: { zh: ["等級", "總達標天數", "最長連續達標", "吃過幾種好吃的魚", "圖鑑種類數"], en: ["level", "goal days", "best streak", "tasty fish eaten", "species"] },
    unit: { lv: ["Lv", ""], days: ["", { zh: " 天", en: " days" }], best: ["", { zh: " 天", en: " days" }], dex: ["", { zh: " 種", en: " species" }], tasty: ["", { zh: " 種", en: " kinds" }] },
    note: { zh: ["耳機、墨鏡一開始就有，在設定裡選；自動時照等級戴帽子。達標日的白天，咪幾還會戴上墨鏡（帽子照戴），一閃一閃地戴上又拿下；設定把「貓咪動畫」關掉就不戴", "碳纖維起，釣到重複的會多抽一次；銀釣竿只換外觀；金釣竿把傳說保底從 45 天縮短成 40 天", "選潛水艇時換成海底場景：咪幾坐在潛水艇裡，照今天的進度從左上開到中間，達標時和今天的生物碰面", null, null],
            en: ["Headphones and sunglasses are there from the start: pick them in the settings (automatic still goes by level). On goal days Miji also puts on sunglasses while the sun is up, hat and all, blinking them on and off; turn off Cat animation in the settings to skip them", "From the carbon rod on, a duplicate gets one more roll; the silver rod is just a look; the gold rod cuts the legend guarantee from 45 to 40 goal days", "The submarine moves the scene underwater: Miji rides it from the top left toward the middle as the day goes on, and meets today's creature at the goal", null, null] },
    fins: { zh: { head: "蛙鞋", cond: "圖鑑種類數", items: [["25 種", "長蛙鞋"], ["28 種", "玻纖長蛙"], ["31 種", "碳纖長蛙"], ["35 種", "單蹼"], ["釣到美人魚", "美人魚尾"]] },
            en: { head: "Fins", cond: "species", items: [["25 species", "Long fins"], ["28 species", "Fiberglass long fins"], ["31 species", "Carbon long fins"], ["35 species", "Monofin"], ["Catch the mermaid", "Mermaid tail"]] } }
  };
  function unlockCard(head, cond, chips, note) {
    return '<section class="ul"><h4>' + esc(head) + "<small>" + esc(cond) + '</small></h4><div class="chips">' +
      chips.map(function (c) { return '<span class="chip">' + (c[0] ? "<b>" + esc(c[0]) + "</b>" : "") + esc(c[1]) + "</span>"; }).join("") +
      "</div>" + (note ? '<p class="note">' + esc(note) + "</p>" : "") + "</section>";
  }
  function unlocks() {
    var h = GEAR.map(function (g, i) {
      var u = UNLOCK.unit[g.by], chips = [];
      g[lang].forEach(function (name, j) {
        if (g.need[j] === 0 && j === 0 && g.by !== "days" && g.by !== "best") return;   // 「沒有」「還沒有」不列
        var at = g.need[j] === 0 ? (lang === "zh" ? "一開始" : "Start") : u[0] + g.need[j] + (u[1] ? u[1][lang] : "");
        chips.push([at, name]);
      });
      return unlockCard(g.head[lang], UNLOCK.cond[lang][i], chips, UNLOCK.note[lang][i]);
    }).join("");
    var f = UNLOCK.fins[lang];
    return h + unlockCard(f.head, f.cond, f.items, null);
  }

  var GUIDE = {
    zh: '<h3>每天的目標</h3>' +
      '<p>錶面看三項目標：<b>步數</b>（權重 2）、<b>活動分鐘</b>（看最近 7 天的總和，權重 1）、<b>休息</b>（睡眠分數或晚上身體能量的回充，權重 1），也可以設定加上<b>爬樓層數</b>。每項最多算 100%，平均起來就是當天的分數；手錶拿不到的項目直接略過，不會吃虧。</p>' +
      '<p><b>分數 60 以上就是「達標日」</b>：咪幾會釣到一隻海洋生物。三項全部完成再加 20 分。</p>' +
      '<h3>經驗值和等級</h3>' +
      '<p>每天的經驗值 =（分數 + 全部完成的 20）× 連續倍率，一天最多 180。升到下一級需要 80 + 12 ×（等級 − 1）。外圈的弧線就是經驗值，暗一點的那段是今天到目前為止的預估。</p>' +
      '<div class="wrap"><table><tr><th>連續達標</th><td>3 天</td><td>7 天</td><td>14 天</td><td>30 天</td></tr><tr><th>經驗值倍率</th><td>×1.15</td><td>×1.3</td><td>×1.4</td><td>×1.5</td></tr></table></div>' +
      '<p><b>休息券</b>：每連續達標 7 天存一張，最多兩張。哪天沒達標會自動用掉一張，連續天數不中斷（但也不會增加）。生病、出差不用怕整個歸零。</p>' +
      '<h3>釣魚的機率</h3>' +
      '<p>普通 60%、少見 28%、稀有 10%、傳說 2%。連續天數越長，稀有和傳說越容易出現，連續 30 天時變成兩倍。釣到重複的會在同一個稀有度再抽一次；換了更好的釣竿還會再多抽一次。連續 45 個達標日沒出傳說，下一個達標日一定出現（金釣竿是 40 天），而且優先給還沒有的。</p>' +
      '<p>每天釣到什麼，由日期和存檔裡的隨機種子決定：重開錶面或補算前幾天，結果都一樣，沒辦法靠重來重抽。</p>' +
      '<h3>衝浪日、潛水日</h3>' +
      '<p>手錶的活動紀錄裡，同一天衝浪（SUP、風浪板、風箏衝浪也算）或潛水合計 30 分鐘，那天就是衝浪日或潛水日：<b>一定算達標</b>、經驗值 ×1.5，還會<b>多釣一隻</b>（衝浪是少見、潛水是稀有）。場景設成自動時，畫面也會換成衝浪或潛水。</p>' +
      '<p>解鎖衝浪場景之後，天氣的風速達 6 級（強風）時，自動場景也會換成衝浪，天空吹起一陣陣風。</p>' +
      '<p><b>衝浪小知識</b>：畫面上的浪往左打，風卻往右吹，不是畫錯喔！衝浪客最喜歡的就是這種從岸上吹向海的「離岸風」：它迎著浪頂吹，把浪面撐得又高又平滑，浪頂還會被吹起一道水花。風如果跟浪同方向從海上吹過來，浪反而容易被吹亂、提早崩掉。</p>' +
      '<h3>好吃的魚、海底的發現</h3>' +
      '<p>每 3 個達標日多釣一條好吃的魚（12 種）；每 7 個達標日在海底發現一樣東西（24 種，不重複，順序每個人不同）。這兩頁不算在 43 種海洋生物裡；錶面最下面的圖鑑數資料欄是三類一起算，共 79。</p>' +
      '<p>發現日那天，釣魚場景左邊（潛水時是左下的海底）會出現今天要發現的東西，達標前是剪影加問號，達標就看得清楚；已經發現的東西，平常也會輪流出現在左邊。Mini 版的錶面不畫發現，但一樣會累積、算進圖鑑數。</p>' +
      '<h3>解鎖</h3>' +
      '<div class="unlocks"></div>' +
      '<p>設定裡可以選自動（用最新的）或指定喜歡的造型。</p>' +
      '<h3>存檔碼</h3>' +
      '<p>換手錶、重新安裝錶面之前，先抄下存檔碼。裝好之後在手機 Garmin Connect 的錶面設定「存檔碼」貼上，進度就會接回來（會取代手錶上現在的進度）。存檔碼記得等級、經驗值、連續天數、休息券、圖鑑和好吃的魚；海底的發現由達標天數算出來，也會一起回來。</p>' +
      '<h3>咪幾的表情</h3>' +
      '<p>心率偏高或剛運動完會流汗；壓力大會生氣冒 💢；全部完成或達標會開心；身體能量低會累得打瞌睡；放鬆時頭上有小音符。長按咪幾的頭可以摸摸他。</p>',
    en: '<h3>Daily goals</h3>' +
      '<p>The face tracks three goals: <b>steps</b> (weight 2), <b>active minutes</b> (the total of the last 7 days, weight 1) and <b>rest</b> (sleep score, or overnight Body Battery recharge, weight 1). You can also add <b>floors</b> in the settings. Each goal counts up to 100% and the weighted average is the day\'s score. Anything your watch can\'t measure is simply left out, so no watch is at a disadvantage.</p>' +
      '<p><b>A score of 60 or more makes a goal day</b>, and Miji catches a sea creature. Finishing every goal adds a 20-point bonus.</p>' +
      '<h3>XP and levels</h3>' +
      '<p>Daily XP = (score + the 20 bonus) × streak multiplier, at most 180 a day. The next level needs 80 + 12 × (level − 1) XP. The outer ring shows your XP; the darker part is today\'s estimate so far.</p>' +
      '<div class="wrap"><table><tr><th>Streak</th><td>3 days</td><td>7 days</td><td>14 days</td><td>30 days</td></tr><tr><th>XP multiplier</th><td>×1.15</td><td>×1.3</td><td>×1.4</td><td>×1.5</td></tr></table></div>' +
      '<p><b>Rest tickets</b>: every 7 goal days in a row earns one, up to two. A missed day uses one up automatically, so your streak survives (it just doesn\'t grow). A sick day or a trip won\'t wipe it out.</p>' +
      '<h3>Catch odds</h3>' +
      '<p>Common 60%, Special 28%, Rare 10%, Legend 2%. Longer streaks make rare and legendary catches more likely, up to double at a 30-day streak. A duplicate gets a second roll within the same tier, and better rods add another. After 45 goal days without a legend, the next goal day brings one for sure (40 with the gold rod), and one you don\'t have yet comes first.</p>' +
      '<p>Each catch is decided by the date and a random seed in your save, so restarting the face or catching up on missed days never changes the result. No re-rolling!</p>' +
      '<h3>Surf and dive days</h3>' +
      '<p>If your watch logs 30 minutes of surfing (SUP, windsurfing and kitesurfing count too) or diving in one day, it\'s a surf or dive day: <b>always a goal day</b>, XP ×1.5 and <b>an extra catch</b> (Special for surfing, Rare for diving). With the scene set to automatic, the face switches to the surf or dive scene too.</p>' +
      '<p>Once the surf scene is unlocked, a strong wind (Beaufort 6 or more) in the weather also switches the automatic scene to surfing, with gusts blowing across the sky.</p>' +
      '<p><b>Surf tip</b>: the wave breaks to the left while the wind blows to the right. That\'s on purpose! Surfers love this "offshore" wind, blowing from the land out to sea. It pushes against the wave, holding the face up tall and smooth, and blows a plume of spray off the top. Wind blowing in from the sea, the same way as the waves, tends to chop them up and make them break early.</p>' +
      '<h3>Tasty fish and seabed finds</h3>' +
      '<p>Every 3rd goal day brings a bonus tasty fish (12 kinds). Every 7th goal day Miji finds something on the seabed (24 finds, no repeats, in an order unique to each player). Neither counts toward the 43 sea creatures; the collection count field at the bottom of the face counts all three, out of 79.</p>' +
      '<p>On a find day, today\'s find waits on the left of the fishing scene (on the seabed at lower left while diving): a silhouette with a question mark until you reach your goals, then in full color. Finds you\'ve already made also take turns on the left on other days. The Mini face doesn\'t draw finds, but they still count toward your collection.</p>' +
      '<h3>Unlocks</h3>' +
      '<div class="unlocks"></div>' +
      '<p>In the settings you can pick automatic (the newest) or any look you like.</p>' +
      '<h3>Save code</h3>' +
      '<p>Before you change watches or reinstall the face, write down your save code. Afterwards, paste it into the face\'s "Save code" setting in Garmin Connect on your phone and your progress comes back (it replaces the progress on the watch). The code keeps your level, XP, streaks, rest tickets, sea creatures and tasty fish; seabed finds follow from your goal days, so they come back too.</p>' +
      '<h3>Miji\'s moods</h3>' +
      '<p>A high heart rate or a fresh workout makes Miji sweat; high stress makes Miji grumpy 💢; finishing goals makes Miji happy; low Body Battery makes Miji sleepy; when you\'re relaxed a little note floats by. Long-press Miji\'s head to give a pet.</p>'
  };

  // ---------------------------------------------------------------- 狀態
  var lang = localStorage.getItem("lang") || ((navigator.language || "").toLowerCase().indexOf("zh") === 0 ? "zh" : "en");
  var info = null, st = null, page = 0, spoil = false;

  function $(id) { return document.getElementById(id); }
  function t(k) { return T[lang][k]; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---------------------------------------------------------------- 畫圖
  function draw(sp, scale, color) {
    var cv = document.createElement("canvas");
    cv.width = sp.w * scale;
    cv.height = sp.h * scale;
    var g = cv.getContext("2d");
    for (var y = 0; y < sp.h; y++) {
      var row = sp.rows[y];
      for (var x = 0; x < sp.w; x++) {
        var ch = row[x];
        if (ch === ".") continue;
        g.fillStyle = color || sp.pal[ch];
        g.fillRect(x * scale, y * scale, scale, scale);
      }
    }
    return cv;
  }

  function fitScale(sp, box) { return Math.max(1, Math.floor(box / Math.max(sp.w, sp.h))); }

  function drawMiji() {
    var cv = $("miji"), g = cv.getContext("2d"), f = 0;
    function frame() {
      var sp = f % 2 ? S.miji2 : S.miji;
      g.clearRect(0, 0, cv.width, cv.height);
      var x0 = Math.floor((cv.width - sp.w * 2) / 2), y0 = cv.height - sp.h * 2;
      for (var y = 0; y < sp.h; y++) for (var x = 0; x < sp.w; x++) {
        var ch = sp.rows[y][x];
        if (ch !== ".") { g.fillStyle = sp.pal[ch]; g.fillRect(x0 + x * 2, y0 + y * 2, 2, 2); }
      }
      f++;
    }
    frame();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(frame, 1000);
  }

  function bubbles() {
    var b = document.querySelector(".bubbles");
    for (var i = 0; i < 14; i++) {
      var e = document.createElement("i");
      var s = 4 + (i * 7) % 10;
      e.style.left = ((i * 37) % 100) + "%";
      e.style.width = e.style.height = s + "px";
      e.style.animationDuration = (12 + (i * 5) % 14) + "s";
      e.style.animationDelay = (-(i * 3) % 20) + "s";
      b.appendChild(e);
    }
  }

  // ---------------------------------------------------------------- 資料
  // 第 p 頁的格子：[{sprite, info, got}]
  function cells(p) {
    var out = [];
    if (p < 4) {
      S.creatures.forEach(function (c) {
        if (c.tier === p) out.push({ sp: c, inf: info && info.creatures.filter(function (x) { return x.id === c.id; })[0], got: st ? st.dex[c.id] : 1, no: c.id + 1 });
      });
    } else if (p === 4) {
      S.tasty.forEach(function (c) { out.push({ sp: c, inf: info && info.tasty[c.id], got: st ? st.tasty[c.id] : 1, no: c.id + 1 }); });
    } else {
      var fd = st ? C.finds(st) : null;
      S.finds.forEach(function (c) {
        if ((c.id < 12) === (p === 5)) out.push({ sp: c, inf: info && info.finds[c.id], got: fd ? fd[c.id] : 1, no: c.id + 1 });
      });
    }
    return out;
  }

  function name(inf, sp) { return inf ? inf[lang] : sp.key; }

  // ---------------------------------------------------------------- 畫面
  function applyText() {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
    document.title = T.zh.title + " · " + T.en.title;
    document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = t(e.getAttribute("data-t")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
    $("guide").innerHTML = GUIDE[lang];
    $("guide").querySelector(".unlocks").innerHTML = unlocks();
    $("storeLink").textContent = t("store");
    $("storeLink").href = t("storeUrl");
    $("liteLink").textContent = t("lite");
    $("liteLink").href = t("liteUrl");
    $("miniLink").textContent = t("mini");   // 小記憶體的錶（2026-12-19 上架）
    $("miniLink").href = t("miniUrl");
    $("story").innerHTML = window.STORY ? window.STORY[lang] : "";
    pickFilm(true);
  }

  // 短片：觸控螢幕直拿（手機、平板）播 9:16，其他（含電腦視窗拉成直的）播 16:9。換語言一定換；轉螢幕只在還沒開始看或看完時換，免得看到一半跳回開頭
  var tall = window.matchMedia("(orientation: portrait) and (pointer: coarse)");
  function pickFilm(force) {
    var film = $("film");
    var src = "miji-and-the-sea-" + lang + (tall.matches ? "-9x16" : "") + ".mp4#t=2";   // #t=2：還沒播放時顯示片名那一格
    if (film.getAttribute("src") === src) return;
    if (force !== true && film.getAttribute("src") && !film.ended && (!film.paused || film.currentTime > 2.1)) return;
    film.setAttribute("src", src);
  }
  if (tall.addEventListener) tall.addEventListener("change", pickFilm);
  $("film").addEventListener("ended", pickFilm);

  function renderTabs() {
    var nav = $("tabs");
    nav.innerHTML = "";
    t("tiers").forEach(function (n, i) {
      var b = document.createElement("button");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === page ? "true" : "false");
      b.style.setProperty("--c", TIER_COLOR[i]);
      var cs = cells(i), have = cs.filter(function (c) { return c.got; }).length;
      b.innerHTML = esc(n) + (st ? "<small>" + have + "/" + cs.length + "</small>" : "<small>" + cs.length + "</small>");
      b.onclick = function () { page = i; render(); };
      nav.appendChild(b);
    });
  }

  function renderGrid() {
    var grid = $("grid");
    grid.innerHTML = "";
    grid.style.setProperty("--tier", TIER_COLOR[page]);
    document.documentElement.style.setProperty("--tier", TIER_COLOR[page]);
    $("pageNote").textContent = t("notes")[page] + " " + t("tapHint");
    $("spoilerWrap").hidden = !st;
    cells(page).forEach(function (c) {
      var show = c.got || spoil;
      var b = document.createElement("button");
      b.className = "cell" + (c.got ? " got" : "");
      var ring = document.createElement("div");
      ring.className = "ring";
      ring.appendChild(draw(c.sp, fitScale(c.sp, 84), c.got ? null : UNSEEN));
      if (!c.got) {
        var q = document.createElement("span");
        q.className = "q";
        q.textContent = "?";
        ring.appendChild(q);
      }
      b.appendChild(ring);
      var nm = document.createElement("span");
      nm.className = "nm";
      nm.textContent = show ? name(c.inf, c.sp) : t("unknown");
      b.appendChild(nm);
      var no = document.createElement("span");
      no.className = "no";
      no.textContent = "No." + String(c.no).padStart(2, "0");
      b.appendChild(no);
      b.onclick = function () { openDetail(c, show); };
      grid.appendChild(b);
    });
  }

  function openDetail(c, show) {
    var inf = c.inf || {}, L = lang, body = $("detailBody");
    body.innerHTML = "";
    var big = document.createElement("div");
    big.className = "big";
    big.appendChild(draw(c.sp, fitScale(c.sp, 220), c.got ? null : UNSEEN));
    body.appendChild(big);
    var h = "";
    h += '<p class="dname">' + esc(show ? name(c.inf, c.sp) : t("unknown")) + "</p>";
    h += '<p class="dsub"><span class="tag">' + esc(t("tiers")[page]) + "</span>" + esc(c.got ? t("gotIt") : t("notYet")) +
      (show && L === "zh" && inf.en ? " · " + esc(inf.en) : "") + (show && L === "en" && inf.zh ? " · " + esc(inf.zh) : "") + "</p>";
    if (show) {
      var rows = [];
      if (inf.sci) rows.push([t("sci"), "<i>" + esc(inf.sci) + "</i>"]);
      if (inf["where_" + L]) rows.push([t("where"), esc(inf["where_" + L])]);
      if (inf["size_" + L]) rows.push([t("size"), esc(inf["size_" + L])]);
      if (inf["dish_" + L]) rows.push([t("dish"), esc(inf["dish_" + L])]);
      if (rows.length) h += '<dl class="facts">' + rows.map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + r[1] + "</dd>"; }).join("") + "</dl>";
      if (inf["fact_" + L]) h += "<p>" + esc(inf["fact_" + L]) + "</p>";
    } else {
      h += "<p>" + esc(t("notes")[page]) + "</p>";
    }
    var wrap = document.createElement("div");
    wrap.innerHTML = h;
    body.appendChild(wrap);
    if (show && inf["miji_" + L]) {
      var say = document.createElement("div");
      say.className = "miji-says";
      say.appendChild(draw(S.mijiNormal, 2));
      var p = document.createElement("p");
      p.style.margin = "0";
      p.innerHTML = "<b>" + esc(t("miji")) + "</b><br>" + esc(inf["miji_" + L]);
      say.appendChild(p);
      body.appendChild(say);
    }
    var dlg = $("detail");
    dlg.style.setProperty("--tier", TIER_COLOR[page]);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }

  function level(arr, v) { var n = 0; while (n + 1 < arr.length && arr[n + 1] > 0 && v >= arr[n + 1]) n++; return n; }   // 門檻 0 的（耳機、墨鏡）不看等級，自動不會選到

  function renderPlayer() {
    var box = $("player");
    if (!st) { box.hidden = true; $("codeClear").hidden = true; return; }
    box.hidden = false;
    $("codeClear").hidden = false;
    var need = 80 + 12 * (st.lv - 1);
    var dexN = st.dex.reduce(function (a, b) { return a + b; }, 0);
    var tastyN = st.tasty.reduce(function (a, b) { return a + b; }, 0);
    var findN = Math.min(24, Math.floor(st.days / 7));
    var stat = function (v, k) { return '<div class="stat"><b>' + v + "</b><span>" + esc(k) + "</span></div>"; };
    var h = '<div class="stats">' + stat("Lv" + st.lv, t("lv")) + stat(st.streak + t("dayUnit"), t("streak")) + stat(st.best + t("dayUnit"), t("best")) +
      stat(st.days + t("dayUnit"), t("days")) + stat(st.tickets, t("tickets")) + stat(dexN + "/43", t("dexN")) + stat(tastyN + "/12", t("tastyN")) +
      stat(findN + "/24", t("findN")) + stat((dexN + tastyN + findN) + "/79", t("allN")) + "</div>";   // 和錶面的圖鑑數資料欄一樣（2.0.1）
    h += '<div class="xp"><i style="width:' + Math.min(100, st.xp * 100 / need).toFixed(1) + '%"></i></div>';
    h += '<p class="note">' + esc(t("xpTo")) + " " + (need - st.xp) + t("xpUnit") + " · " +
      (findN < 24 ? esc(t("nextFind")(7 - st.days % 7)) + " · " : "") + esc(t("nextTasty")(2 - st.days % 3)) + "</p>";
    var v = { lv: st.lv, days: st.days, best: st.best, dex: dexN, tasty: tastyN };
    h += '<p class="note" style="margin-top:10px">' + esc(t("gearHead")) + '</p><div class="gear">' + GEAR.map(function (g) {
      return "<span>" + esc(g.head[lang]) + " <b>" + esc(g[lang][level(g.need, v[g.by])]) + "</b></span>";
    }).join("") + (dexN >= 25 ? "<span>" + (lang === "zh" ? "蛙鞋 <b>" : "Fins <b>") + esc(st.dex[40] && dexN >= 35 ? (lang === "zh" ? "美人魚尾" : "Mermaid tail") : dexN >= 35 ? (lang === "zh" ? "單蹼" : "Monofin") : dexN >= 31 ? (lang === "zh" ? "碳纖長蛙" : "Carbon long fins") : dexN >= 28 ? (lang === "zh" ? "玻纖長蛙" : "Fiberglass long fins") : (lang === "zh" ? "長蛙鞋" : "Long fins")) + "</b></span>" : "") + "</div>";
    box.innerHTML = h;
  }

  function render() {
    applyText();
    renderPlayer();
    renderTabs();
    renderGrid();
  }

  // ---------------------------------------------------------------- 存檔碼
  function useCode(code, quiet) {
    var d = C.decode(code);
    var msg = $("codeMsg");
    if (!d) {
      if (!quiet) { msg.textContent = t("codeBad"); msg.className = "msg bad"; }
      return;
    }
    st = d;
    spoil = false;
    $("spoiler").checked = false;
    var flat = code.toUpperCase().replace(/[^0-9A-Z]/g, "");
    $("codeIn").value = flat.replace(/(.{5})(?=.)/g, "$1-");
    localStorage.setItem("code", code);
    history.replaceState(null, "", "#c=" + code.toUpperCase().replace(/[^0-9A-Z]/g, ""));
    msg.textContent = quiet ? "" : t("codeOk");
    msg.className = "msg good";
    render();
  }

  function init() {
    bubbles();
    drawMiji();
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.onclick = function () { lang = b.getAttribute("data-lang"); localStorage.setItem("lang", lang); render(); };
    });
    $("codeForm").onsubmit = function (e) { e.preventDefault(); useCode($("codeIn").value, false); };
    $("codeClear").onclick = function () {
      st = null; localStorage.removeItem("code"); $("codeIn").value = ""; $("codeMsg").textContent = "";
      history.replaceState(null, "", location.pathname); render();
    };
    $("spoiler").onchange = function () { spoil = this.checked; renderGrid(); };
    var dlg = $("detail");
    dlg.querySelector(".close").onclick = function () { dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
    dlg.addEventListener("click", function (e) { if (e.target === dlg && dlg.close) dlg.close(); });
    var m = /[#&]c=([0-9A-Za-z\-]+)/.exec(location.hash);
    var saved = m ? m[1] : localStorage.getItem("code");
    render();
    fetch("info.json").then(function (r) { return r.json(); }).then(function (j) { info = j; render(); }).catch(function () {});
    if (saved) { $("codeIn").value = saved; useCode(saved, true); }
  }

  init();
})();
