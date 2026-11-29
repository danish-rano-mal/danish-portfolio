// Dark / light mode (remembered)
const root = document.documentElement;
try { const s = localStorage.getItem('theme'); if (s) root.dataset.theme = s; } catch (e) {}
document.getElementById('theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// Typing effect
const words = ['building full-stack apps', 'with JavaScript & PHP', 'open to internships'];
const typed = document.getElementById('typed');
let w = 0, c = 0, del = false;
(function tick() {
  const word = words[w];
  typed.textContent = '| ' + word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(tick, 1400); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1;
  setTimeout(tick, del ? 40 : 80);
})();

// 3D tilt on cards and skill tiles
document.querySelectorAll('.tilt').forEach(el => {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    el.style.transform = `perspective(800px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg) translateY(-6px)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
});

// Hero cube follows the mouse (pauses spin while hovering)
const scene = document.getElementById('scene'), cube = scene.querySelector('.cube');
scene.addEventListener('mousemove', e => {
  const r = scene.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  cube.style.animation = 'none';
  cube.style.transform = `rotateX(${-y * 120}deg) rotateY(${x * 180}deg)`;
});
scene.addEventListener('mouseleave', () => { cube.style.transform = ''; cube.style.animation = ''; });

// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Project GitHub links: replace the "#" values with your real repo URLs
const repos = {
  faculty: '#',   // e.g. https://github.com/your-username/faculty-website
  employee: '#',  // e.g. https://github.com/your-username/employee-management
  weather: '#'    // e.g. https://github.com/your-username/weather-dashboard
};
document.querySelectorAll('[data-repo]').forEach(a => { a.href = repos[a.dataset.repo]; });

// Toast
const toast = document.getElementById('toast');
function showToast(msg) { toast.textContent = msg; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3500); }

// Contact form: validates, then opens the visitor's email app addressed to you
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, err = document.getElementById('error');
  const name = f.name.value.trim(), email = f.email.value.trim(), message = f.message.value.trim();
  if (!name || !email || !message) { err.textContent = 'Please fill in your name, email and message.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Enter a valid email address.'; return; }
  err.textContent = '';
  const body = `${message}\n\nFrom: ${name} (${email})`;
  window.location.href = `mailto:danishbheel786@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(body)}`;
  showToast('Opening your email app…');
  f.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
