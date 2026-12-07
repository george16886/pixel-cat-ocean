// 存檔碼（和手錶的 0_develop/pixel-cat-ocean/source/SaveCode.mc、0_develop/pixel-cat-ocean/savecode.py 同一個格式）和海底發現的順序（Rules.findOrder）
(function () {
  "use strict";
  var ALPHA = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
  var VER = 1, BODY = 33, LEN = 35;
  var NAMES = ["ver", "seed", "lv", "xp", "streak", "best", "days", "run", "tickets", "pity"];
  var BITS = [4, 31, 11, 14, 13, 13, 13, 3, 2, 6];
  var COUNT = [12, 12, 12, 7];

  function mask(i) { return (i * 13 + 7 + (i * i) % 11) % 32; }

  function check(sym) {
    var h = 0;
    for (var i = 0; i < BODY; i++) h = (h * 33 + sym[i] + 1) % 1021;
    return h;
  }

  // 回傳 {seed, lv, xp, streak, best, days, run, tickets, pity, dex[48], tasty[12]}；讀不懂回傳 null
  function decode(code) {
    var sym = [];
    var s = String(code || "").toUpperCase();
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === "O") c = "0";
      else if (c === "I" || c === "L") c = "1";
      var v = ALPHA.indexOf(c);
      if (v >= 0) sym.push(v);
      else if (!/[\s\-]/.test(c)) return null;
    }
    if (sym.length !== LEN || check(sym) !== sym[BODY] * 32 + sym[BODY + 1]) return null;
    var bits = [];
    for (i = 0; i < BODY; i++) {
      var x = sym[i] ^ mask(i);
      for (var b = 4; b >= 0; b--) bits.push((x >> b) & 1);
    }
    var p = 0;
    function take(n) {
      var r = 0;
      for (var k = 0; k < n; k++) r = r * 2 + bits[p++];
      return r;
    }
    var out = {};
    for (i = 0; i < NAMES.length; i++) out[NAMES[i]] = take(BITS[i]);
    if (out.ver !== VER || out.lv < 1) return null;
    out.dex = [];
    for (var t = 0; t < 4; t++) for (i = 0; i < 12; i++) out.dex.push(i < COUNT[t] ? take(1) : 0);
    out.tasty = [];
    for (i = 0; i < 12; i++) out.tasty.push(take(1));
    return out;
  }

  // 手錶的 Rules.rnd：32 位元整數運算
  function rnd(seed, day, k) {
    var x = (seed ^ ((Math.imul(day, 40503) + Math.imul(k, 977) + 1) | 0)) | 0;
    if (x === 0) x = 1;
    for (var i = 0; i < 3; i++) {
      x = (x ^ (x << 13)) | 0;
      x = (x ^ ((x >> 17) & 0x7FFF)) | 0;
      x = (x ^ (x << 5)) | 0;
    }
    return x & 0x7FFFFFFF;
  }

  function findOrder(seed) {
    var a = [];
    for (var i = 0; i < 24; i++) a.push(i);
    for (i = 23; i > 0; i--) {
      var j = rnd(seed, i, 6) % (i + 1);
      var v = a[i]; a[i] = a[j]; a[j] = v;
    }
    return a;
  }

  // 每一個發現了沒有：每 7 個達標日一個，順序照種子洗牌
  function finds(st) {
    var n = Math.min(24, Math.floor(st.days / 7));
    var o = findOrder(st.seed), got = [];
    for (var i = 0; i < 24; i++) got.push(0);
    for (i = 0; i < n; i++) got[o[i]] = 1;
    return got;
  }

  window.SaveCode = { decode: decode, rnd: rnd, findOrder: findOrder, finds: finds };
})();
