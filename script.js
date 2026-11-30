
document.addEventListener("DOMContentLoaded", () => {

    // Reveal sections while scrolling
    const revealElements = document.querySelectorAll(
        ".section-heading, .about-card, .education-card, .skill-card, .project-card, .resume-card, .contact-item"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

});
