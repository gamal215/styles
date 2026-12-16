/* GroundKit — style #105 «أرض وحيطان لعبة» (أيزومترك ٢:١)
   مرة واحدة: GroundKit.bake(...) → canvas. بعدها كل فريم: drawImage واحدة.
   الخيارات: W,H (مقاس الشاشة بـ CSS px) · horizon (خط قاعدة الحيطة) ·
   tiles,wall,tower (صور) · tileW,tileH (٦٤×٣٢) · K (كثافة الصور: ١ أو ٢) ·
   low (الوضع الخفيف) · seed (نفس البذرة = نفس الأرضية كل مرة)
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

    g.fillStyle = SAND;
    g.fillRect(0, 0, W, H);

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
    cv.meta = { W: W, H: H, K: K, horizon: horizon, tileW: tileW, tileH: tileH, low: low, tilesDrawn: drawn };
    return cv;
  }

  root.GroundKit = { bake: bake, TONES: TONES, SAND: SAND };
})(window);
