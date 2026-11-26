
// Mobile Navigation Menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Scroll Animation
const sections = document.querySelectorAll(".section");

sections.forEach(function(section) {
    section.classList.add("reveal");
});

function revealSections() {

    sections.forEach(function(section) {

        let windowHeight = window.innerHeight;

        let sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {
            section.classList.add("show");
        }

    });
}

window.addEventListener("scroll", revealSections);

// Run animation when page loads
revealSections();

// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    if (name.trim() === "" ||
        email.trim() === "" ||
        message.trim() === "") {

        alert("Please fill all fields!");
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you, " + name +
        "! Your demo form was submitted successfully.";

    contactForm.reset();

});
