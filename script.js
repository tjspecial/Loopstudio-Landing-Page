const hamburgerIcon = document.getElementById('hamburger-icon');
const closeIcon = document.getElementById('close-icon');
const mobileMenu = document.querySelector('.mobile-menu');
const desktopMenu = document.querySelector('.desktop-menu');

hamburgerIcon.addEventListener('click', () => {
    mobileMenu.style.display = 'block';
    desktopMenu.style.display = 'none';
})

closeIcon.addEventListener('click',() => {
    mobileMenu.style.display = 'none';
    desktopMenu.style.display = 'block';
})