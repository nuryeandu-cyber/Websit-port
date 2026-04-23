const toggleButton = document.querySelector('.nav-toggle');
const mobileMenu = document.querySelector('.mobile-menu');

if (toggleButton && mobileMenu) {
  toggleButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('show');
  });
}

