// =============================================
// 1. DYNAMIC GREETING
// =============================================

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (greeting) {

    if (currentHour < 12) {
        greeting.textContent = "Good Morning!";
    }

    else if (currentHour < 17) {
        greeting.textContent = "Good Afternoon!";
    }

    else {
        greeting.textContent = "Good Evening!";
    }

}


// =============================================
// 2. DARK AND LIGHT MODE
// =============================================

const themeBtn = document.getElementById("themeBtn");

// Load previously saved theme

const savedTheme = localStorage.getItem("portfolioTheme");

// Apply saved theme

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// Update button appearance

function updateThemeButton() {

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️ Light Mode";

        themeBtn.setAttribute("aria-label", "Switch to light mode");

    }

    else {

        themeBtn.textContent = "🌙 Dark Mode";

        themeBtn.setAttribute("aria-label", "Switch to dark mode");

    }

}

updateThemeButton();


// Theme switching

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        // Check current theme

        if (document.body.classList.contains("dark")) {

            localStorage.setItem("portfolioTheme", "dark");

        }

        else {

            localStorage.setItem("portfolioTheme", "light");

        }

        updateThemeButton();

    });

}


// =============================================
// 3. AUTOMATIC COPYRIGHT YEAR
// =============================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


// =============================================
// 4. DYNAMIC SKILLS USING ARRAY AND LOOP
// =============================================

// Skills array

const skills = [

    "C Programming",
    "DBMS",
    "Python",
    "HTML5",
    "CSS3",
    "JavaScript",
    "SQL",
    "Data Structures",
    "Problem Solving"

];

// Select skills container

const skillsGrid = document.getElementById("skillsGrid");

// Generate skill cards

if (skillsGrid) {

    for (let i = 0; i < skills.length; i++) {

        const skillCard = document.createElement("li");

        skillCard.classList.add("skill-card");

        skillCard.textContent = skills[i];

        skillsGrid.appendChild(skillCard);

    }

}


// =============================================
// 5. PROJECT FILTERING
// =============================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons

        filterButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        // Add active class to clicked button

        button.classList.add("active");

        // Get selected category

        const selectedFilter = button.getAttribute("data-filter");

        // Filter project cards

        projectCards.forEach(function (card) {

            const category = card.getAttribute("data-category");

            if (selectedFilter === "all" || category === selectedFilter) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

});


// =============================================
// 6. CONTACT FORM VALIDATION
// =============================================

const contactForm = document.getElementById("contactForm");

const formMsg = document.getElementById("formMsg");


if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        // Prevent page refresh

        event.preventDefault();

        // Get input values

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("msg").value.trim();


        // Check empty fields

        if (name === "" || email === "" || message === "") {

            formMsg.textContent = "Please fill in all fields.";

            return;

        }


        // Email validation

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMsg.textContent = "Please enter a valid email address.";

            return;

        }


        // Name validation

        if (name.length < 2) {

            formMsg.textContent = "Name must contain at least 2 characters.";

            return;

        }


        // Message validation

        if (message.length < 10) {

            formMsg.textContent = "Message must contain at least 10 characters.";

            return;

        }


        // Successful validation

        formMsg.textContent = "Form validated successfully!";

        formMsg.style.color = "green";


        // Reset form

        contactForm.reset();

    });

}


// =============================================
// 7. BACK TO TOP BUTTON
// =============================================

const backToTop = document.getElementById("backToTop");


// Detect scrolling

window.addEventListener("scroll", function () {

    if (!backToTop) return;

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    }

    else {

        backToTop.classList.remove("show");

    }

});


// Scroll to top when clicked

if (backToTop) {

    backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// =============================================
// 8. PROJECT LINK CONFIRMATION
// =============================================

const projectLinks = document.querySelectorAll(".project-link");


projectLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const projectURL = link.getAttribute("href");

        // Check for placeholder links

        if (!projectURL || projectURL === "#") {

            event.preventDefault();

            alert("Project link will be updated soon!");

            return;

        }


        // Ask confirmation before opening

        const confirmation = confirm(
            "Do you want to visit this project?"
        );


        if (!confirmation) {

            event.preventDefault();

        }

    });

});


// =============================================
// 9. TYPING ANIMATION
// =============================================

const typingText = document.getElementById("typingText");

const phrases = [

    "Turning ideas into reality.",

   

    "Learning. Building. Growing.",

    "Exploring Artificial Intelligence.",

    "Passionate about technology."


];

let phraseIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeEffect() {

    if (!typingText) return;

    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {

        typingText.textContent = currentPhrase.substring(
            0,
            characterIndex + 1
        );

        characterIndex++;

        if (characterIndex === currentPhrase.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    }

    else {

        typingText.textContent = currentPhrase.substring(
            0,
            characterIndex - 1
        );

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            phraseIndex = (phraseIndex + 1) % phrases.length;

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}


// Start typing animation

if (typingText) {

    typeEffect();

}


// =============================================
// 10. CONSOLE MESSAGE
// =============================================

console.log("Portfolio website loaded successfully!");

// Welcome alert
window.addEventListener("load", function () {
    alert("Welcome to SAI SRIVALLI's Portfolio!");
});
