// ASSIGNING
let emailInput = document.getElementById("email");
let passwordBox = document.querySelector(".password-box input");
let showBtn = document.querySelector(".show");
let loginBtn = document.getElementById("btn");

let emailError = document.querySelectorAll(".error")[0];
let passwordError = document.querySelectorAll(".error")[1];
// HIDEPASSWORD
showBtn.addEventListener("click", function () {
    if (passwordBox.type === "password") {
        passwordBox.type = "text";
        showBtn.textContent = "Hide";
    } else {
        passwordBox.type = "password";
        showBtn.textContent = "Show";
    }
});

// VALIDATION
function validateEmail(value) {
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
}

// LOGIN_BUTTON
loginBtn.addEventListener("click", function () {
    let email = emailInput.value.trim();
    let password = passwordBox.value.trim();

    let isValid = true;

    // تحقق الإيميل
    if (!validateEmail(email)) {
        emailError.style.display = "block";
        isValid = false;
    } else {
        emailError.style.display = "none";
    }

    // password_VALIDATION
    if (password.length < 8) {
        passwordError.style.display = "block";
        isValid = false;
    } else {
        passwordError.style.display = "none";
    }

    // IFITALLRIGHT
    if (isValid) {
        alert("Login successful ✅");

        // rememberME
        let remember = document.getElementById("remember").checked;

        if (remember) {
            localStorage.setItem("email", email);
        }
    }
});