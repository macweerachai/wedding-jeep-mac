/* =========================================================
   v3.js — ทำหน้าเว็บให้หน้าตาเหมือนการ์ด FINAL 5.4 (โหลดหลัง v2.js)
   ========================================================= */
(function () {
  'use strict';
  var LOGO = 'img/image.png';      // โลโก้ WW สีทอง (โปร่งใส)
  var PEONY = 'img/peony-corner.webp';     // ดอกโบตั๋นลายเส้นทอง (โปร่งใส)

  // ฟอนต์แบบเดียวกับการ์ด
  var lk = document.createElement('link'); lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Corinthia:wght@700&family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600&family=Sarabun:wght@300;400;500&display=swap';
  document.head.appendChild(lk);

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function peony(side) { var i = el('img', 'v3-peony ' + side); i.alt = ''; i.setAttribute('aria-hidden', 'true'); i.onerror = function () { i.remove(); }; i.src = PEONY; return i; }

  // รูปหน้าแรกใหม่ (ชุดเจ้าสาว + สูทน้ำตาล ริมหน้าต่าง)
  var HERO_IMG = 'photos/image.jpg?v=3';
  var hb = document.querySelector('.hero-bg img');
  if (hb) { hb.src = HERO_IMG; hb.style.objectPosition = window.matchMedia('(max-width:899px)').matches ? '58% 40%' : '58% 42%'; }
  document.querySelectorAll('.hero-bg source').forEach(function (s) { s.remove(); });

  // มือถือ: THE WEDDING OF ขึ้นก่อนบนรูป
  var heroEl = document.querySelector('.hero');
  if (heroEl) heroEl.appendChild(el('p', 'v3-topkick', 'The Wedding of'));

  // เปลี่ยนโลโก้ทุกจุดเป็นโลโก้ทอง
  document.querySelectorAll('img[src*="ww-monogram"]').forEach(function (im) { im.src = LOGO; });

  // ---------- Hero แบบการ์ด ----------
  var inner = document.querySelector('.hero-inner');
  if (inner) {
    inner.classList.add('v3-card');
    inner.insertBefore(peony('l'), inner.firstChild);
    inner.insertBefore(peony('r'), inner.firstChild);
    inner.insertBefore(peony('bl'), inner.firstChild);
    inner.insertBefore(peony('br'), inner.firstChild);
    var kick = inner.querySelector('.kicker-en');
    var logo = el('img', 'v3-logo'); logo.src = LOGO; logo.alt = 'WW';
    if (kick) kick.insertAdjacentElement('afterend', logo);
    var names = inner.querySelector('.hero-names');
    if (names) names.innerHTML = '<span>WANPEN</span><span class="amp v3-gold">&amp;</span><span>WEERACHAI</span>';
    var th = inner.querySelector('.hero-th');
    var after = th || names;
    if (after) {
      var orn = el('div', 'v3-orn', '<i>✦</i>');
      var std = el('div', '', '<span class="v3-std v3-gold">Save the Date</span>');
      var dt = el('div', 'v3-date', '<span>FEBRUARY</span><b>19</b><span>2027</span>');
      after.insertAdjacentElement('afterend', orn);
      orn.insertAdjacentElement('afterend', std);
      std.insertAdjacentElement('afterend', dt);
    }
  }

  // ---------- รูปวงกลมบ่าวสาว: รูปเดี่ยวครอปหน้า ----------
  var FACES = ['img/face-bride.jpg?v=1', 'img/face-groom.jpg?v=1'];   // [เจ้าสาว, เจ้าบ่าว]
  document.querySelectorAll('.p-photo img').forEach(function (im, i) {
    if (!FACES[i]) return;
    var f = el('span', 'v3-face'); f.setAttribute('role', 'img'); f.setAttribute('aria-label', i ? 'เจ้าบ่าว' : 'เจ้าสาว');
    f.style.backgroundImage = 'url(' + FACES[i] + ')'; f.style.backgroundPosition = '50% 58%'; f.style.backgroundSize = '155%';
    im.replaceWith(f);
  });

  // ---------- Our Gallery: ชุดรูปใหม่ 14 รูป ----------
  var GAL = [
    // ชุดสูทน้ำตาล
    ['14', 'rect', '50% 35%'],
    ['10', 'rect third tilt-l', '45% 30%'], ['11', 'rect third', '55% 40%'], ['15', 'rect third tilt-r', '45% 45%'],
    ['16', 'rect third tilt-l', '58% 40%'], ['12', 'rect third', '45% 50%'], ['13', 'rect third tilt-r', '60% 40%'],
    ['33', 'rect', '50% 30%'], ['34', 'rect', '50% 30%'], ['35', 'rect', '50% 30%'], ['36', 'rect', '50% 30%'], ['37', 'rect', '50% 30%'], ['38', 'rect', '50% 30%'], ['39', 'rect', '50% 30%'], ['40', 'rect', '50% 30%'], ['41', 'rect', '50% 30%'], ['42', 'rect', '50% 30%'], ['43', 'rect', '50% 30%'], ['44', 'rect', '50% 30%'], ['45', 'rect', '50% 30%'], ['46', 'rect', '50% 30%'],
    // ชุดสูทดำ
    ['08', 'circle hero8', '50% 50%'],
    ['06', 'circle third', '50% 10%'], ['07', 'circle third', '55% 15%'], ['09', 'circle third', '50% 12%'],
    ['17', 'circle', '50% 22%'], ['18', 'circle', '50% 22%'], ['19', 'circle', '50% 22%'], ['20', 'circle', '50% 22%'], ['21', 'circle', '50% 22%'], ['22', 'circle', '50% 22%'], ['23', 'circle', '50% 22%'], ['24', 'circle', '50% 22%'], ['25', 'circle', '50% 22%'], ['26', 'circle', '50% 22%'], ['27', 'circle', '50% 22%'], ['28', 'circle', '50% 22%'], ['29', 'circle', '50% 22%'], ['30', 'circle', '50% 22%'], ['31', 'circle', '50% 22%'], ['32', 'circle', '50% 22%'],
    // ชุดแดง (ล้านนา)
    ['02', 'arch big', '50% 50%'],
    ['01', 'arch q', '40% 40%'], ['03', 'arch q drop', '62% 75%'],
    ['04', 'arch q', '45% 60%'], ['05', 'arch q drop', '68% 80%']
  ];
  // แยก 3 ชุด (สูทน้ำตาล / สูทดำ / ชุดแดง) แต่ละชุดเป็นแถวเดียว เลื่อนซ้าย-ขวาได้
  var SETS = [['Classic Brown', 'ชุดสูทน้ำตาล', 0, 21], ['Black & White', 'ชุดสูทดำ', 21, 41], ['Lanna Red', 'ชุดล้านนา', 41, 46]];
  var col = document.querySelector('#v2-gallery .v2-collage');
  if (col) {
    var host = col.parentNode, after = col.nextSibling;
    SETS.forEach(function (st, si) {
      var sec = el('div', 'v3-gal-set s' + si);
      sec.appendChild(el('p', 'v3-gal-label', '<span>' + st[0] + '</span><small>' + st[1] + '</small>'));
      var c = si === 0 ? col : el('div', 'v2-collage');
      c.innerHTML = GAL.slice(st[2], st[3]).map(function (g, i) {
        var src = 'photos/gal-' + g[0] + '.jpg?v=1';
        return '<button type="button" class="v2-ph v2-pop in ' + g[1] + '" style="--d:' + ((i % 3) * .12) + 's" data-src="' + src + '" aria-label="ดูรูป">' +
          '<img src="' + src + '" alt="" loading="' + (i < 3 ? 'eager' : 'lazy') + '" style="object-position:' + g[2] + '"></button>';
      }).join('');
      var wrap = el('div', 'v3-gal-wrap'); wrap.appendChild(c);
      ['prev', 'next'].forEach(function (d) {
        var b = el('button', 'v3-gal-nav ' + d, d === 'prev' ? '&#8249;' : '&#8250;');
        b.type = 'button'; b.setAttribute('aria-label', d === 'prev' ? 'รูปก่อนหน้า' : 'รูปถัดไป');
        b.addEventListener('click', function (e) { e.stopPropagation(); c.scrollBy({ left: (d === 'prev' ? -1 : 1) * c.clientWidth * 0.8, behavior: 'smooth' }); });
        wrap.appendChild(b);
      });
      sec.appendChild(wrap);
      host.insertBefore(sec, after);
    });
  }

  // ---------- รูป "วันที่ฉันตอบตกลง": ซูมเข้าหาบ่าวสาว ----------
  var archImg = document.querySelector('.v2-arch img');
  if (archImg) { var clip = el('span', 'v3-archclip'); archImg.parentNode.insertBefore(clip, archImg); clip.appendChild(archImg); }

  // ---------- หน้าเปิดซอง ----------
  var cover = document.querySelector('.cover');
  if (cover) {
    var cvN = cover.querySelector('.cv-names');
    if (cvN) cvN.innerHTML = cvN.innerHTML.replace('&amp;', '<span class="v3-amp v3-gold">&amp;</span>');
    // วันที่แบบการ์ด
    var cvD = cover.querySelector('.cv-date');
    if (cvD) cvD.replaceWith(el('div', 'v3-date', '<span>FEBRUARY</span><b>19</b><span>2027</span>'));
    // ข้อความบอกให้แตะที่โลโก้
    var HINT = {
      th: ['แตะที่โลโก้ WW เพื่อเปิดการ์ดเชิญ', 'TAP TO OPEN'],
      en: ['Tap the WW seal to open', 'YOUR INVITATION'],
      ja: ['WWのシールをタップして開く', 'TAP TO OPEN']
    };
    var hz = HINT[window.WED_LANG] || HINT.th;
    var hint = cover.querySelector('.cv-hint');
    if (hint) hint.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>' +
      '<span>' + hz[0] + '</span><small>' + hz[1] + '</small>';
    cover.insertBefore(peony('l'), cover.firstChild);
    cover.insertBefore(peony('r'), cover.firstChild);
    cover.insertBefore(peony('bl'), cover.firstChild);
    cover.insertBefore(peony('br'), cover.firstChild);
  }
})();
