
const nav = document.querySelector('.site-nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();


if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('[data-reveal]').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}


(function () {
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
                 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const jam = document.getElementById('jam');
  const tanggal = document.getElementById('tanggal');
  if (!jam || !tanggal) return;
  const dua = n => String(n).padStart(2, '0');
  function perbaruiJam() {
    const t = new Date();
    jam.textContent = `${dua(t.getHours())}:${dua(t.getMinutes())}:${dua(t.getSeconds())}`;
    tanggal.textContent = `${HARI[t.getDay()]}, ${t.getDate()} ${BULAN[t.getMonth()]} ${t.getFullYear()}`;
    setTimeout(perbaruiJam, 1000 - t.getMilliseconds());
  }
  perbaruiJam();
})();


(function () {
  const TARGET = '.btn, .nav-link, .navbar-brand, .dropdown-item';
  const TERANG = '.btn-outline-primary, .btn-search, .dropdown-item, .nav-link.active, [aria-current="page"]';
  document.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    const el = e.target.closest(TARGET);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const box = document.createElement('span');
    box.className = 'ripple-box';
    Object.assign(box.style, {
      left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px',
      borderRadius: getComputedStyle(el).borderRadius,
      color: el.matches(TERANG) ? '#1d4ed8' : '#fff'
    });
    const size = Math.min(Math.max(r.width, r.height) * 2, 360);
    const wave = document.createElement('span');
    wave.className = 'ripple';
    Object.assign(wave.style, {
      width: size + 'px', height: size + 'px',
      left: (e.clientX - r.left - size / 2) + 'px', top: (e.clientY - r.top - size / 2) + 'px'
    });
    box.appendChild(wave);
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 650);
    el.classList.add('is-pressed');
    setTimeout(() => el.classList.remove('is-pressed'), 160);
  });
})();