function toggleTheme() {
    document.body.classList.toggle("dark");
}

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

        if (text.includes(input)) {
            projects[i].style.display = "block";
        } else {
            projects[i].style.display = "none";
        }
    }
}