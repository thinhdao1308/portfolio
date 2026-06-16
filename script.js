// time-based greeting (Vietnamese)
(function () {
  const h = new Date().getHours();
  let msg = 'Chào buổi tối!';
  if (h >= 5 && h < 12) msg = 'Chào buổi sáng!';
  else if (h >= 12 && h < 18) msg = 'Chào buổi chiều!';
  const el = document.getElementById('greet');
  if (el) el.textContent = msg;
})();

// year
document.getElementById('year').textContent = new Date().getFullYear();

// nav scroll style
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 30);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// mobile menu
const burger = document.getElementById('burger');
const links = document.getElementById('navLinks');
burger.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => links.classList.remove('open'))
);

// reveal on scroll
const io = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('show'); io.unobserve(e.target); }
  }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
