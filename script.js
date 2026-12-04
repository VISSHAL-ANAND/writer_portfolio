// ==========================================
// MIRA ELLIS — WRITER PORTFOLIO
// Website interactions
// ==========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navbar.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // Close the mobile menu after navigation.

    navbar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


// 2. IMAGE FALLBACK SYSTEM
// If a Pexels image cannot load, try its
// alternative image source automatically.

document.querySelectorAll(".image-shell img").forEach(function (img) {

    let fallbackUsed = false;

    img.addEventListener("error", function () {

        const fallback = img.dataset.fallback;

        if (!fallbackUsed && fallback) {

            fallbackUsed = true;

            img.src = fallback;

        } else {

            // Do not leave broken image icons visible.

            img.parentElement.classList.add("image-failed");

            img.style.display = "none";

        }

    });

});


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, " +
    ".story-card, " +
    ".featured-content, " +
    ".featured-image, " +
    ".about-content, " +
    ".about-image, " +
    ".interest-card, " +
    ".writing-details, " +
    ".media-card, " +
    ".reading-room"
);

revealElements.forEach(function (element) {

    element.classList.add("reveal");

});


if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.10
        }

    );


    revealElements.forEach(function (element) {

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {

        element.classList.add("visible");

    });

}


// 4. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value.trim();


        // Check required fields.

        if (!name || !email || !subject || !message) {

            formMessage.textContent =
                "Please complete all the fields.";

            return;

        }


        // Validate email format.

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            return;

        }


        // This is a frontend demo, not a connected email service.

        formMessage.textContent =
            "Thank you, " + name +
            ". This demo does not send or store messages.";

        contactForm.reset();

    });

}


// 5. SMOOTH INTERNAL NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });

});


// 6. PAGE LOAD

console.log("Mira Ellis Writer Portfolio loaded successfully.");
