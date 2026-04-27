// Menú hamburguesa
const hamburguesa = document.querySelector('.nav-hamburguesa');
const navLinks = document.querySelector('.nav-links');

hamburguesa.addEventListener('click', () => {
  hamburguesa.classList.toggle('activo');
  navLinks.classList.toggle('activo');
});

// Cerrar menú al hacer clic en un link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburguesa.classList.remove('activo');
    navLinks.classList.remove('activo');
  });
});

// Animaciones al hacer scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

// Elementos que queremos animar
document.querySelectorAll(
  '.section-header, .dato-card, .festival-valores li, .galeria-item, .footer-brand, .dato-card'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});