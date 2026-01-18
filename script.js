document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Header shadow & shrink
        if (window.scrollY > 100) {
            header.classList.add('scrolled', 'scrolled-small');
        } else {
            header.classList.remove('scrolled', 'scrolled-small');
        }

        // Active nav link
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
});

AOS.init({
    duration: 800,
    once: true,
    easing: 'ease-out',
    offset: 80
});