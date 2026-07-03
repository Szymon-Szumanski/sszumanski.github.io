document.addEventListener("DOMContentLoaded", function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('#navbar ul');
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    const links = document.querySelectorAll('#navbar a');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});

const zegarElement = document.getElementById('zegar');
function aktualizujZegar() {
    const teraz = new Date();
    const czas = teraz.toLocaleTimeString('pl-PL');
    zegarElement.textContent = czas;
}
aktualizujZegar();
setInterval(aktualizujZegar, 1000);

const reveals = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15
    };
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);
    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });