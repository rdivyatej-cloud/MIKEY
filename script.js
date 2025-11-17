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
// Smooth scrolling for navbar links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        const target = document.querySelector(event.target.getAttribute("href"));
        window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
    });
});
