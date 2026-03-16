document.getElementById("emailForm").addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const errorMessage = document.getElementById("error-message");

    const pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

    if (pattern.test(email)) {
        errorMessage.style.display = "none";
        alert("Email is valid! Form Submitted.");
        document.getElementById("emailForm").reset();
    } else {
        errorMessage.style.display = "block";
        errorMessage.textContent = "Please enter a valid email address.";
    }
});