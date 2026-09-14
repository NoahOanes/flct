// Menu mobile toggle
document.getElementById('select-bar').addEventListener('click', function() {
    document.querySelector('nav ul').classList.toggle('active');
});

// Fechar menu ao clicar em um item
document.querySelectorAll('nav ul li a').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelector('nav ul').classList.remove('active');
    });
});