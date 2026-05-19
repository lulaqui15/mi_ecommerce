
document.addEventListener("DOMContentLoaded", () => {
    const menuContainer = document.querySelector('.mini-menu-container');
    const menuBtn = document.querySelector('.mini-menu-btn');

    // Verificamos que los elementos existan en la página actual para evitar errores
    if (menuBtn && menuContainer) {

        // Al hacer clic en el botón de Olivia, añadimos o quitamos la clase 'active'
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Evitamos que el clic se propague al resto del documento
            menuContainer.classList.toggle('active');
        });

        // Si el menú está abierto y el usuario hace clic afuera, se cierra automáticamente
        document.addEventListener('click', (e) => {
            if (!menuContainer.contains(e.target)) {
                menuContainer.classList.remove('active');
            }
        });
    }
});