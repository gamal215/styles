/* GroundKit — style #105 «أرض وحيطان لعبة» (أيزومترك ٢:١)
   مرة واحدة: GroundKit.bake(...) → canvas. بعدها كل فريم: drawImage واحدة.
   الخيارات: W,H (مقاس الشاشة بـ CSS px) · horizon (خط قاعدة الحيطة) ·
   tiles,wall,tower (صور) · tileW,tileH (٦٤×٣٢) · K (كثافة الصور: ١ أو ٢) ·
   low (الوضع الخفيف) · seed (نفس البذرة = نفس الأرضية كل مرة) ·
   silhouette ('city' افتراضي | 'hills' | 'none') — الشكل ثابت ببذرة مقفولة
   © جمال أيمن 2026 */
(function (root) {
  var TONES = ['#CBBA98', '#C4B28F', '#BCA986', '#B4A07C', '#AB9773', '#CFBE9D'];
  var SAND = '#E4C060';

  function bake(o) {
    o = o || {};
    var W = o.W || 360, H = o.H || 800;
    var tileW = o.tileW || 64, tileH = o.tileH || 32;
    var K = o.K || 1;                                   // كثافة صور الشيت (١ أو ٢)
    var horizon = o.horizon || Math.round(H * 0.285);
    var low = !!o.low;
    var s = o.seed || 20261216;
    var tiles = o.tiles, wall = o.wall, tower = o.tower;

    function rnd() { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }

    var cv = document.createElement('canvas');
    cv.width = W * K; cv.height = H * K;
    var g = cv.getContext('2d');
    g.scale(K, K);
    var t0 = (root.performance || Date).now();

    var BYs = horizon;
    // ---------- سماء ٣ شرايط مسطحة + سيلويت (بذرة ثابتة = نفس المدينة كل مرة) — o.silhouette: city | hills | none
    var SIL = o.silhouette || 'city';
    var SK = ['#D3A94A', '#E4C060', '#EBD08A'], FAR = '#CBA84F', NEAR = '#9E7F33';
    g.fillStyle = SK[0]; g.fillRect(0, 0, W, BYs * 0.30);
    g.fillStyle = SK[1]; g.fillRect(0, BYs * 0.30, W, BYs * 0.25);
    g.fillStyle = SK[2]; g.fillRect(0, BYs * 0.55, W, BYs * 0.45 + 1);
    if (SIL !== 'none') {
      var ss = 20010221;
      var sr = function () { ss = (ss * 1103515245 + 12345) % 2147483648; return ss / 2147483648; };
      var ridge = function (col, a, b, step, city) {
        var x = -24;
        while (x < W + 24) {
          var w = step + sr() * step * 1.5, hh = a + sr() * (b - a), kk = sr();
          g.fillStyle = col;
          if (city && kk < 0.7) {
            g.fillRect(x, BYs - hh, w, hh + 2);
            var k2 = sr();
            if (k2 < 0.55) {
              var n = Math.max(2, Math.round(w / 9)), cw = w / n;
              for (var i2 = 0; i2 < n; i2++) g.fillRect(x + i2 * cw, BYs - hh - 5, cw * 0.55, 6);
            } else if (sr() < 0.5) {
              g.beginPath(); g.moveTo(x, BYs - hh); g.quadraticCurveTo(x + w / 2, BYs - hh - w * 0.42, x + w, BYs - hh); g.closePath(); g.fill();
            }
          } else {
            g.beginPath(); g.moveTo(x, BYs); g.quadraticCurveTo(x + w / 2, BYs - hh * 1.35, x + w, BYs); g.closePath(); g.fill();
          }
          x += w;
        }
      };
      ridge(FAR, BYs * 0.50, BYs * 0.70, 34, SIL !== 'hills');
      ridge(NEAR, BYs * 0.30, BYs * 0.30, 46, SIL !== 'hills');
    }
    g.fillStyle = SAND;
    g.fillRect(0, BYs, W, H - BYs);

    // ---------- الأرضية: شبكة أيزومترك من الزاوية البعيدة، مقصوصة على الكادر
    var OX = W / 2, OY = horizon - tileH / 2;
    var N = Math.ceil((H - OY) / tileH) + 4;
    var plain = low ? 6 : 12;                           // ١٢ بلاطة في الشيت · ٦ في الوضع الخفيف
    var drawn = 0;
    for (var y = -20; y <= N; y++) {
      for (var x = -20; x <= N; x++) {
        var px = (x - y) * tileW / 2 + OX;
        var py = (x + y) * tileH / 2 + OY;
        if (py < OY - tileH || py > H + tileH || px < -tileW || px > W + tileW) continue;
        var i = Math.floor(rnd() * plain);
        g.drawImage(tiles,
          (i % 4) * tileW * K, Math.floor(i / 4) * tileH * K, tileW * K, tileH * K,
          Math.round(px - tileW / 2), Math.round(py), tileW, tileH);
        drawn++;
      }
    }

    // ---------- الحيطة الخلفية: شريط بيتكرر بعرض الكادر
    if (wall) {
      var bw = wall.width / K, bh = wall.height / K;
      for (var wx = 0; wx < W; wx += bw) g.drawImage(wall, wx, horizon - bh, bw, bh);
    }

    // ---------- برج البوابة فوق خط الأرض بالظبط
    if (tower) g.drawImage(tower, Math.round(OX - tower.width / K / 2), horizon - tower.height / K, tower.width / K, tower.height / K);

    try { g.getImageData(0, 0, 1, 1); } catch (e) {}   // flush: من غيرها القياس بيكدب (الرسم مؤجل على GPU) — محتاج same-origin
    cv.bakeMs = Math.round((root.performance || Date).now() - t0);
    cv.meta = { W: W, H: H, K: K, horizon: horizon, tileW: tileW, tileH: tileH, low: low, silhouette: SIL, tilesDrawn: drawn };
    return cv;
  }

  // ظل مسطح للشخصية: بيخليها «واقفة» مش «لازقة»
  function shadow(ctx, x, y, w, alpha) {
    w = w || 26;
    ctx.fillStyle = 'rgba(39,22,11,' + (alpha || 0.18) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, w / 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  root.GroundKit = { bake: bake, shadow: shadow, TONES: TONES, SAND: SAND, SILHOUETTES: ['city', 'hills', 'none'] };
})(window);
