// ===============================
// ENTER PORTFOLIO
// ===============================

function enterPortfolio() {

    const intro = document.getElementById("intro-screen");
    const home = document.querySelector(".home-page");

    if (intro) {
        intro.classList.add("hide");
    }

    document.body.classList.remove("intro-active");

    setTimeout(() => {

        if (home) {
            home.classList.add("home-show");
        }

    }, 300);

}

// ===============================
// SKILL BAR ANIMATION
// ===============================

function animateSkills() {

    document.querySelectorAll(".fill").forEach(fill => {

        const position = fill.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            fill.style.width = fill.dataset.width;
        }

    });

}

window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);


// ===============================
// CONTACT FORM
// ===============================

function sendMsg() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("msg").value.trim();

    if (name === "" || email === "" || message === "") {

        alert("Please fill all fields!");

        return;
    }

    document.getElementById("popup").style.display = "block";

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("msg").value = "";

}


// ===============================
// CLOSE POPUP OUTSIDE
// ===============================

window.addEventListener("click", function(event) {

    const popup = document.getElementById("popup");

    if (event.target === popup) {
        popup.style.display = "none";
    }

});


// ===============================
// CLOSE POPUP BUTTON
// ===============================

function closePopup() {

    document.getElementById("popup").style.display = "none";

}


// =================================================
// ABOUT SCROLL ANIMATION
// =================================================

const aboutText = document.querySelector(".about-text");

if (aboutText) {

    const aboutObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    // About screen par aate hi animation
                    aboutText.classList.add("show");

                } else {

                    // About se bahar jaate hi reset
                    aboutText.classList.remove("show");

                }

            });

        },

        {
            threshold: 0.25
        }

    );

    aboutObserver.observe(aboutText);

}
// ===============================
// CERTIFICATE SCROLL ANIMATION
// ===============================

const certificateCards = document.querySelectorAll(".certificate-card");

const certificateObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });
    },
    {
        threshold: 0.2
    }
);

certificateCards.forEach((card) => {
    certificateObserver.observe(card);
});
// ===============================
// HOME PAGE ANIMATION
// ===============================

function showHomeAnimation() {

    const homePage = document.querySelector(".home-page");

    if (homePage) {
        homePage.classList.add("home-show");
    }

}

// Page load hone par Home animation
window.addEventListener("load", () => {

    setTimeout(() => {
        showHomeAnimation();
    }, 300);

});