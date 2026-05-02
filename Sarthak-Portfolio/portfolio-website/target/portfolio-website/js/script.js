window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    setTimeout(function () {
        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }
    }, 2000);
});

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", function (e) {
    if (cursorGlow) {
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
    }
});

document.querySelectorAll("a, button, .card").forEach(function (item) {
    item.addEventListener("mouseenter", function () {
        if (cursorGlow) cursorGlow.classList.add("active");
    });

    item.addEventListener("mouseleave", function () {
        if (cursorGlow) cursorGlow.classList.remove("active");
    });
});

function validateContactForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("All fields are required.");
        return false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return false;
    }

    alert("Message submitted successfully!");
    return true;
}

function searchProjects() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let projects = document.getElementsByClassName("project-card");

    for (let i = 0; i < projects.length; i++) {
        let text = projects[i].innerText.toLowerCase();
        projects[i].style.display = text.includes(input) ? "block" : "none";
    }
}
document.querySelectorAll("nav a, .btn").forEach(function (link) {
    link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        if (href && href.startsWith("#")) {
            e.preventDefault();

            document.querySelector(href).scrollIntoView({
                behavior: "smooth"
            });

            return;
        }

        if (href && href !== "#" && !href.startsWith("javascript")) {
            e.preventDefault();

            const transition = document.getElementById("pageTransition");

            if (transition) {
                transition.classList.add("active");

                setTimeout(function () {
                    window.location.href = href;
                }, 700);
            } else {
                window.location.href = href;
            }
        }
    });
});
const revealItems = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const revealItems = document.querySelectorAll(".reveal");

    revealItems.forEach(function (item) {
        const windowHeight = window.innerHeight;
        const itemTop = item.getBoundingClientRect().top;

        if (itemTop < windowHeight - 100) {
            item.classList.add("show");
        } else {
            item.classList.remove("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const clickSound = document.getElementById("clickSound");

document.querySelectorAll("a, button").forEach(function (item) {
    item.addEventListener("click", function () {
        if (clickSound) {
            clickSound.currentTime = 0;
            clickSound.play();
        }
    });
});

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 160) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function (link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});