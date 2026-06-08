/* ================================================================
   script.js — مقهى ديسكفري | الشريك الأدبي
   ================================================================ */

/* السنة في الفوتر */
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

/* الهيدر يصبح معتماً عند التمرير */
window.addEventListener('scroll', () => {
  document.getElementById('gnav').classList.toggle('scrolled', scrollY > 60);
});

/* تمرير سلس */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id === '#' || id === '#home') {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const target = document.querySelector(id);
  if (target) {
    e.preventDefault();
    const off = document.getElementById('gnav').offsetHeight + 20;
    window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - off, behavior: 'smooth' });
  }
});

/* زر الهيرو */
const heroBtn = document.getElementById('heroBtn');
if (heroBtn) {
  heroBtn.addEventListener('click', e => {
    e.preventDefault();
    const t = document.getElementById('about');
    const off = document.getElementById('gnav').offsetHeight + 20;
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - off, behavior: 'smooth' });
  });
}

/* الهامبرغر */
function toggleMob() {
  document.getElementById('hbg').classList.toggle('open');
  document.getElementById('mnav').classList.toggle('open');
}
function closeMob() {
  document.getElementById('hbg').classList.remove('open');
  document.getElementById('mnav').classList.remove('open');
}

/* عداد الأرقام */
function animateEl(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const target = +el.dataset.target;
  const plus = el.dataset.plus || '';
  const inc = target / (1800 / 16);
  let cur = 0;
  const t = setInterval(() => {
    cur = Math.min(cur + inc, target);
    el.textContent = cur >= target ? plus + target : Math.round(cur);
    if (cur >= target) clearInterval(t);
  }, 16);
}
const statsEl = document.querySelector('.about-stats');
if (statsEl) {
  new IntersectionObserver(en => {
    if (en[0].isIntersecting) document.querySelectorAll('.a-stat-n[data-target]').forEach(animateEl);
  }, { threshold: 0.3 }).observe(statsEl);
}


/* ════════════════════════════════════════════════════════════════
   بيانات الفعاليات
   ════════════════════════════════════════════════════════════════

   كيف تعدّل فعالية:
   ─────────────────
   ابحث عن السنة المطلوبة مثلاً: 2022
   ثم ابحث عن رقم الفعالية مثلاً: { tag:'جلسة قراءة', title:'...', ...}
   وغيّر:
     tag   → نوع الفعالية
     title → اسم الفعالية
     desc  → الوصف المختصر
     img   → مسار الصورة (مثال: 'events/2022-e1.jpg')

   كيف تضيف صور الفعاليات:
   ─────────────────────────
   1. أنشئ مجلد باسم  events  بجانب index.html
   2. ضع الصور فيه بأسماء مثل: 2022-e1.jpg, 2022-e2.jpg ...
   3. في كل فعالية غيّر img إلى: 'events/2022-e1.jpg'
   ملاحظة: كل فعالية لها صورتها المستقلة — لا مشاركة بين السنوات

   ════════════════════════════════════════════════════════════════ */

const YEARS = ['2024','2025','2026'];
const BATCH = 4;

const DATA = {

  /* ─────── 2024 ─────── */
  '2024': { events: [
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 1 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e1.jpg'  },
    { tag:'ندوة',         title:'[ اسم الفعالية 2 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e2.jpg'  },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 3 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e3.jpg'  },
    { tag:'لقاء أدبي',    title:'[ اسم الفعالية 4 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e4.jpg'  },
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 5 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e5.jpg'  },
    { tag:'ورشة كتابة',   title:'[ اسم الفعالية 6 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e6.jpg'  },
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 7 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e7.jpg'  },
    { tag:'ندوة',         title:'[ اسم الفعالية 8 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e8.jpg'  },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 9 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e9.jpg'  },
    { tag:'لقاء أدبي',    title:'[ اسم الفعالية 10 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e10.jpg' },
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 11 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e11.jpg' },
    { tag:'ورشة كتابة',   title:'[ اسم الفعالية 12 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e12.jpg' },
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 13 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e13.jpg' },
    { tag:'ندوة',         title:'[ اسم الفعالية 14 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e14.jpg' },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 15 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2024-e15.jpg' },
  ]},

  /* ─────── 2025 ─────── */
  '2025': { events: [
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 1 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e1.jpg'  },
    { tag:'مسابقة أدبية', title:'[ اسم الفعالية 2 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e2.jpg'  },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 3 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e3.jpg'  },
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 4 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e4.jpg'  },
    { tag:'ندوة',         title:'[ اسم الفعالية 5 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e5.jpg'  },
    { tag:'لقاء أدبي',    title:'[ اسم الفعالية 6 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e6.jpg'  },
    { tag:'ورشة كتابة',   title:'[ اسم الفعالية 7 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e7.jpg'  },
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 8 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e8.jpg'  },
    { tag:'مسابقة أدبية', title:'[ اسم الفعالية 9 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e9.jpg'  },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 10 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e10.jpg' },
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 11 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e11.jpg' },
    { tag:'ندوة',         title:'[ اسم الفعالية 12 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e12.jpg' },
    { tag:'لقاء أدبي',    title:'[ اسم الفعالية 13 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e13.jpg' },
    { tag:'ورشة كتابة',   title:'[ اسم الفعالية 14 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e14.jpg' },
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 15 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2025-e15.jpg' },
  ]},

  /* ─────── 2026 ─────── */
  '2026': { events: [
    { tag:'إطلاق كتاب',   title:'[ اسم الفعالية 1 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e1.jpg'  },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 2 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e2.jpg'  },
    { tag:'لقاء أدبي',    title:'[ اسم الفعالية 3 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e3.jpg'  },
    { tag:'ورشة كتابة',   title:'[ اسم الفعالية 4 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e4.jpg'  },
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 5 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e5.jpg'  },
    { tag:'ندوة',         title:'[ اسم الفعالية 6 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e6.jpg'  },
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 7 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e7.jpg'  },
    { tag:'إطلاق كتاب',   title:'[ اسم الفعالية 8 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e8.jpg'  },
    { tag:'جلسة قراءة',   title:'[ اسم الفعالية 9 ]',  desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e9.jpg'  },
    { tag:'لقاء أدبي',    title:'[ اسم الفعالية 10 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e10.jpg' },
    { tag:'ورشة كتابة',   title:'[ اسم الفعالية 11 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e11.jpg' },
    { tag:'أمسية ثقافية', title:'[ اسم الفعالية 12 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e12.jpg' },
    { tag:'ندوة',         title:'[ اسم الفعالية 13 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e13.jpg' },
    { tag:'حفل توقيع',    title:'[ اسم الفعالية 14 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e14.jpg' },
    { tag:'إطلاق كتاب',   title:'[ اسم الفعالية 15 ]', desc:'أضف وصفاً مختصراً للفعالية.', img:'events/2026-e15.jpg' },
  ]},

};


/* بناء البطاقات */
const shown = {};
YEARS.forEach(y => { shown[y] = { events: BATCH }; });

function makeCard(item) {
  const d = document.createElement('div');
  d.className = 'c-card';
  d.innerHTML = `
    <div class="c-img">
      <img src="${item.img}" alt="${item.title}"
           onerror="this.parentElement.style.background='var(--bw)';this.style.display='none'"/>
    </div>
    <div class="c-body">
      <span class="c-tag">${item.tag}</span>
      <div class="c-title">${item.title}</div>
      <p class="c-desc">${item.desc}</p>
    </div>`;
  return d;
}

function renderCards(year) {
  const grid = document.getElementById('g-' + year + '-events');
  const btn  = document.getElementById('more-' + year + '-events');
  if (!grid || !btn) return;
  const items = DATA[year] ? DATA[year].events : [];
  const n = shown[year].events;
  grid.innerHTML = '';
  items.slice(0, n).forEach(item => grid.appendChild(makeCard(item)));
  btn.classList.toggle('hidden', n >= items.length);
}

function showMore(year) {
  shown[year].events = Math.min(shown[year].events + BATCH, DATA[year].events.length);
  renderCards(year);
}

const panelsEl = document.getElementById('yearPanels');
YEARS.forEach(y => {
  const div = document.createElement('div');
  div.className = 'yc' + (y === '2024' ? ' on' : '');
  div.id = 'yp-' + y;
  div.innerHTML =
    '<div class="c-grid" id="g-' + y + '-events"></div>' +
    '<div class="show-more-wrap">' +
    '<button class="show-more" id="more-' + y + '-events" onclick="showMore(\'' + y + '\')">عرض المزيد</button>' +
    '</div>';
  panelsEl.appendChild(div);
  renderCards(y);
});

function showYear(y, btn) {
  if (btn.classList.contains('on')) return;
  document.querySelectorAll('.y-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  const cur = document.querySelector('.yc.on');
  const nxt = document.getElementById('yp-' + y);
  if (!nxt) return;
  if (cur && cur !== nxt) {
    cur.style.opacity = '0';
    cur.style.transform = 'translateY(-6px)';
    cur.style.transition = 'opacity .18s ease, transform .18s ease';
    setTimeout(() => {
      cur.classList.remove('on');
      cur.style.cssText = '';
      nxt.classList.add('on');
    }, 180);
  } else {
    nxt.classList.add('on');
  }
}


/* ════════════════════════════════════════════════════════════════
   شريط الجهات المشاركة
   ════════════════════════════════════════════════════════════════

   كيف تضيف شعارات الجهات:
   ─────────────────────────
   الطريقة الأسهل:
   فقط ضع الصور بجانب index.html بأسماء:
     partner1.png
     partner2.png
     partner3.png
     ... وهكذا

   وغيّر PARTNER_COUNT أدناه ليساوي عدد الشعارات التي عندك
   ════════════════════════════════════════════════════════════════ */

(function () {
  const PARTNER_COUNT = 18;   /* ← غيّر هذا الرقم حسب عدد شعاراتك */
  const GAP = 14;

  const outer = document.getElementById('dragOuter');
  const inner = document.getElementById('dragInner');

  function buildSet() {
    const f = document.createDocumentFragment();
    for (let i = 1; i <= PARTNER_COUNT; i++) {
      const s = document.createElement('div');
      s.className = 'p-slot';
      s.innerHTML = '<img src="partner' + i + '.png" alt="شريك ' + i + '" onerror="this.style.display=\'none\'"/>';
      f.appendChild(s);
    }
    return f;
  }

  inner.appendChild(buildSet());
  inner.appendChild(buildSet());
  inner.appendChild(buildSet());

  function getSetWidth() {
    const s = inner.querySelector('.p-slot');
    return ((s ? s.offsetWidth : 200) + GAP) * PARTNER_COUNT;
  }

  let pos = 0, dragging = false, dX = 0, pD = 0;

  function loop() {
    if (!dragging) pos += 0.5;
    const w = getSetWidth();
    if (pos >= w) pos -= w;
    if (pos < 0)  pos += w;
    inner.style.transform = 'translateX(' + pos + 'px)';
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  outer.addEventListener('mousedown', e => { dragging=true; dX=e.clientX; pD=pos; outer.style.cursor='grabbing'; });
  window.addEventListener('mouseup',  () => { dragging=false; outer.style.cursor='grab'; });
  window.addEventListener('mousemove',e => { if(dragging) pos=pD+(e.clientX-dX); });

  let tX=0, tP=0;
  outer.addEventListener('touchstart', e=>{ dragging=true; tX=e.touches[0].clientX; tP=pos; },{passive:true});
  outer.addEventListener('touchend',   ()=>{ dragging=false; });
  outer.addEventListener('touchmove',  e=>{ if(dragging) pos=tP+(e.touches[0].clientX-tX); },{passive:true});
})();