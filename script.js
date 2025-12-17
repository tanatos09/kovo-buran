// Vybereme tlačítko a navigaci
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

// Přepínání viditelnosti menu
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('nav-menu-hidden'); // Skryje/zobrazí menu
    menuToggle.classList.toggle('active'); // Změní symbol hamburger tlačítka
});