const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// Alternar la clase "active" para mostrar/ocultar el menú
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});