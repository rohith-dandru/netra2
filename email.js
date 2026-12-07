function validateForm() {
    const name = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    document.getElementById("error-name").textContent = "";
    document.getElementById("error-email").textContent = "";
    document.getElementById("error-password").textContent = "";

    let isValid = true;

    if (name === "") {
        document.getElementById("error-name").textContent = "User name is required.";
        isValid = false;
    }

    if (email === "") {
        document.getElementById("error-email").textContent = "Email is required.";
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("error-email").textContent = "Enter a valid email address.";
        isValid = false;
    }

    if (password.length < 6) {
        document.getElementById("error-password").textContent =
            "Password must be at least 6 characters.";
        isValid = false;
    }

    return isValid;
}