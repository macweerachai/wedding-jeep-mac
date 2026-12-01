/* =========================================================
   v3.js — ทำหน้าเว็บให้หน้าตาเหมือนการ์ด FINAL 5.4 (โหลดหลัง v2.js)
   ========================================================= */
(function () {
  'use strict';
  var LOGO = 'img/image.png';      // โลโก้ WW สีทอง (โปร่งใส)
  var PEONY = 'img/peony-corner.webp';     // ดอกโบตั๋นลายเส้นทอง (โปร่งใส)

  // ฟอนต์แบบเดียวกับการ์ด
  var lk = document.createElement('link'); lk.rel = 'stylesheet';
  lk.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Corinthia:wght@700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=Sarabun:wght@300;400;500&display=swap';
  document.head.appendChild(lk);

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function peony(side) { var i = el('img', 'v3-peony ' + side); i.alt = ''; i.setAttribute('aria-hidden', 'true'); i.onerror = function () { i.remove(); }; i.src = PEONY; return i; }

  // รูปหน้าแรกใหม่ (ชุดเจ้าสาว + สูทน้ำตาล ริมหน้าต่าง)
  var HERO_IMG = 'photos/image.jpg?v=3';
  var hb = document.querySelector('.hero-bg img');
  if (hb) { hb.src = HERO_IMG; hb.style.objectPosition = window.matchMedia('(max-width:899px)').matches ? '58% 40%' : '58% 42%'; }
  document.querySelectorAll('.hero-bg source').forEach(function (s) { s.remove(); });

  // เปลี่ยนโลโก้ทุกจุดเป็นโลโก้ทอง
  document.querySelectorAll('img[src*="ww-monogram"]').forEach(function (im) { im.src = LOGO; });

  // ---------- Hero แบบการ์ด ----------
  var inner = document.querySelector('.hero-inner');
  if (inner) {
    inner.classList.add('v3-card');
    inner.insertBefore(peony('l'), inner.firstChild);
    inner.insertBefore(peony('r'), inner.firstChild);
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

  // ---------- รูปวงกลมบ่าวสาว: ซูมหน้าจากรูปคู่เดียวกัน ----------
  var FACE_IMG = 'img/image.jpg?v=1';
  var FACE_POS = ['50.6% 52.2%', '49.1% 15.5%'];   // [เจ้าสาว, เจ้าบ่าว]
  document.querySelectorAll('.p-photo img').forEach(function (im, i) {
    if (!FACE_POS[i]) return;
    var f = el('span', 'v3-face'); f.setAttribute('role', 'img'); f.setAttribute('aria-label', i ? 'เจ้าบ่าว' : 'เจ้าสาว');
    f.style.backgroundImage = 'url(' + FACE_IMG + ')'; f.style.backgroundPosition = FACE_POS[i];
    im.replaceWith(f);
  });

  // ---------- หน้าเปิดซอง ----------
  var cover = document.querySelector('.cover');
  if (cover) {
    var cvN = cover.querySelector('.cv-names');
    if (cvN) cvN.innerHTML = cvN.innerHTML.replace('&amp;', '<span class="v3-amp v3-gold">&amp;</span>');
    cover.insertBefore(peony('l'), cover.firstChild);
    cover.insertBefore(peony('r'), cover.firstChild);
  }
})();
