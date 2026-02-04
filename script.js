document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-nav');
    const navLinks = nav.querySelectorAll('a');

    // 1. Alternar a visibilidade do menu ao clicar no botão
    menuToggle.addEventListener('click', function() {
        nav.classList.toggle('active');
        // Alternar o ícone do botão (opcional)
        if (nav.classList.contains('active')) {
            menuToggle.innerHTML = '&times;'; // Ícone de fechar (X)
        } else {
            menuToggle.innerHTML = '&#9776;'; // Ícone Hambúrguer
        }
    });
    
    // 2. Fechar o menu ao clicar em um link (para navegação de âncora)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                menuToggle.innerHTML = '&#9776;'; 
            }
        });
    });
});