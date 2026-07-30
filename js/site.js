// Rotating status line (fixed-height crossfade, no layout shift)
const statuses = [
  'BUILDING FOR FC27',
  'TRAINING AI PRICE MODEL',
  'FUT 27 — COMING SOON',
  'JOIN DISCORD FOR ACCESS'
];
const statusEl = document.getElementById('status');
if (statusEl){
  let si = 0;
  setInterval(() => {
    si = (si + 1) % statuses.length;
    statusEl.style.opacity = 0;
    setTimeout(() => {
      statusEl.textContent = statuses[si];
      statusEl.style.opacity = 1;
    }, 250);
  }, 3200);
  statusEl.style.transition = 'opacity .25s ease';
}

// Reveal on scroll
const ro = new IntersectionObserver((entries) => {
  entries.forEach(ent => {
    if (ent.isIntersecting){
      ent.target.classList.add('revealed');
      ro.unobserve(ent.target);
    }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal, .faq').forEach(el => ro.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();
