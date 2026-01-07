document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // Input fields
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");

    // Error fields
    const errors = document.querySelectorAll(".error");
    errors.forEach(error => error.innerText = "");

    // Name validation
    if (name.value.trim() === "") {
        name.nextElementSibling.innerText = "Name is required";
        isValid = false;
    }

    // Email validation
    if (!email.value.includes("@")) {
        email.nextElementSibling.innerText = "Enter a valid email";
        isValid = false;
    }

    // Phone validation
    if (phone.value.length !== 10 || isNaN(phone.value)) {
        phone.nextElementSibling.innerText = "Enter 10 digit phone number";
        isValid = false;
    }

    // Password validation
    if (password.value.length < 6) {
        password.nextElementSibling.innerText = "Password must be at least 6 characters";
        isValid = false;
    }

    // Success message
    if (isValid) {
        document.getElementById("success").innerText =
            "Form submitted successfully!";
        document.getElementById("myForm").reset();
    }
});