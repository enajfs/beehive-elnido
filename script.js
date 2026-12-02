// Mobile menu
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const nav = document.getElementById('nav');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navLinks.classList.toggle('open', open);
  nav.classList.toggle('menu-open', open);
}

// Header: transparent over the hero, solid once you scroll
const hero = document.querySelector('.hero');
function updateNav() {
  nav.classList.toggle('is-over', window.scrollY < hero.offsetHeight - 120);
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

// "Ask about this room" preselects the room in the form
const roomSelect = document.getElementById('roomSelect');
document.querySelectorAll('.room-ask').forEach(a => {
  a.addEventListener('click', () => { roomSelect.value = a.dataset.room; });
});

// Dates: no past dates, check-out after check-in
const form = document.getElementById('bookForm');
const today = new Date().toISOString().split('T')[0];
const quick = document.getElementById('quickForm');
[form, quick].forEach(f => {
  f.checkin.min = today;
  f.checkout.min = today;
  f.checkin.addEventListener('change', () => {
    f.checkout.min = f.checkin.value;
    if (f.checkout.value && f.checkout.value <= f.checkin.value) f.checkout.value = '';
  });
});

// Quick bar in the hero fills the full form and jumps to it
quick.addEventListener('submit', e => {
  e.preventDefault();
  form.checkin.value = quick.checkin.value;
  form.checkout.min = quick.checkin.value;
  form.checkout.value = quick.checkout.value;
  form.guests.value = quick.guests.value;
  document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => form.name.focus({ preventScroll: true }), 600);
});

// Inquiry opens a prefilled email
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const subject = `Room inquiry: ${d.checkin} to ${d.checkout}`;
  const body = [
    'Hi Beehive El Nido!',
    '',
    "I'd like to ask about a room.",
    '',
    `Name: ${d.name}`,
    `Check-in: ${d.checkin}`,
    `Check-out: ${d.checkout}`,
    `Guests: ${d.guests}`,
    `Room: ${d.room}`,
    '',
    d.message || '',
    '',
    'Thank you!'
  ].join('\n');
  window.location.href = `mailto:beehiveelnido@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Photo viewer for the honeycomb gallery
const cells = [...document.querySelectorAll('.comb .cell')];
const viewer = document.getElementById('viewer');
const vImg = document.getElementById('viewerImg');
const vCap = document.getElementById('viewerCap');
let current = 0;
function show(i) {
  current = (i + cells.length) % cells.length;
  const img = cells[current].querySelector('img');
  vImg.src = img.src;
  vImg.alt = img.alt;
  vCap.textContent = `${img.alt}  (${current + 1} of ${cells.length})`;
}
cells.forEach((cell, i) => {
  cell.tabIndex = 0;
  cell.setAttribute('role', 'button');
  cell.setAttribute('aria-label', `View photo: ${cell.querySelector('img').alt}`);
  const open = () => { show(i); viewer.showModal(); };
  cell.addEventListener('click', open);
  cell.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
});
document.getElementById('viewerClose').addEventListener('click', () => viewer.close());
document.getElementById('viewerPrev').addEventListener('click', () => show(current - 1));
document.getElementById('viewerNext').addEventListener('click', () => show(current + 1));
viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});
let touchX = null;
viewer.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
viewer.addEventListener('touchend', e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
  touchX = null;
});
