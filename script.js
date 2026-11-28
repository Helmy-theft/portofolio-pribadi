const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        darkModeToggle.textContent = "☀️ Light Mode";
    } else {
        darkModeToggle.textContent = "🌙 Dark Mode";
    }

});

const contactForm = document.getElementById("contactForm");

const confirmationMessage = document.getElementById("confirmationMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value;

    confirmationMessage.textContent =
        `Halo ${nama}, pesan Anda berhasil terkirim!`;

    contactForm.reset();

});

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const targetId = link.getAttribute("href");

        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });

    });

});