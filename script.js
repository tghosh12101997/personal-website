// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.header');

if (menuToggle && header) {
  menuToggle.addEventListener('click', () => {
    header.classList.toggle('nav-open');
    menuToggle.setAttribute('aria-expanded', header.classList.contains('nav-open'));
  });

  // Close menu when clicking a nav link (smooth scroll still works)
  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      header.classList.remove('nav-open');
    });
  });
}

// Optional: subtle fade-in on scroll for sections
const observerOptions = { threshold: 0.05, rootMargin: '0px 0px -30px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(14px)';
  section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(section);
});
