// Mobile menu
const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', () => {
  menu.classList.toggle('open');
  links.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  menu.classList.remove('open');
  links.classList.remove('open');
}));

// Room links preselect the room in the inquiry form
const roomSelect = document.getElementById('roomSelect');
document.querySelectorAll('.room-link').forEach(a => {
  a.addEventListener('click', () => { roomSelect.value = a.dataset.room; });
});

// Dates: no past dates, checkout after checkin
const form = document.getElementById('bookForm');
const today = new Date().toISOString().split('T')[0];
form.checkin.min = today;
form.checkout.min = today;
form.checkin.addEventListener('change', () => {
  form.checkout.min = form.checkin.value;
  if (form.checkout.value && form.checkout.value <= form.checkin.value) form.checkout.value = '';
});

// Inquiry form opens a prefilled email
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const subject = `Room inquiry: ${d.checkin} to ${d.checkout}`;
  const body =
`Hi Beehive El Nido!

I'd like to ask about a room.

Name: ${d.name}
Check-in: ${d.checkin}
Check-out: ${d.checkout}
Guests: ${d.guests}
Room: ${d.room}

${d.message || ''}

Thank you!`;
  window.location.href = `mailto:beehiveelnido@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Fade-in on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.intro, .room, .gallery img, .amenity, .house, .review, .loc-grid > *, .book-form')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });
