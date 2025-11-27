// script.js
const toggle = document.getElementById('themeToggle');

toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    toggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
    localStorage.setItem('theme', 'dark');
  } else {
    toggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
    localStorage.setItem('theme', 'light');
  }
});

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  toggle.innerHTML = '<i class="bi bi-sun-fill"></i>';
} else {
  toggle.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
}
