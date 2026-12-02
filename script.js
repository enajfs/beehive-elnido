// Mobile menu
const toggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  navLinks.classList.toggle('open', open);
}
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
form.checkin.min = today;
form.checkout.min = today;
form.checkin.addEventListener('change', () => {
  form.checkout.min = form.checkin.value;
  if (form.checkout.value && form.checkout.value <= form.checkin.value) form.checkout.value = '';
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
