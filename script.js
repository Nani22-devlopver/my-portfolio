
// Portfolio Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Smooth scrolling
    document.querySelectorAll('nav a, .btn').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Footer year update
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            "© " + new Date().getFullYear() +
            " KOLE NAGENDRA BABU. All Rights Reserved.";
    }

});
