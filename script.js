// Simple fade-in animation on scroll
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

sections.forEach(sec => observer.observe(sec));
