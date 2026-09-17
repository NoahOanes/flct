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

const links = document.querySelectorAll('nav ul li a[href^="#"]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(l => l.classList.remove('active'));
        document.querySelector(`nav ul li a[href="#${entry.target.id}"]`).classList.add('active');
    });
}, { rootMargin: '-20% 0px -70% 0px' });

links.forEach(link => {
    const secao = document.querySelector(link.getAttribute('href'));
    if (secao) observer.observe(secao);
});