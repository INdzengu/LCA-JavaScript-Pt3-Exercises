const form = document.querySelector("form");
const { username, email, password, confirmPassword } = form.elements;
const usernameError = document.querySelector("#usernameError");
const emailError = document.querySelector("#emailError");
const passwordError = document.querySelector("#passwordError");
const confirmPasswordError = document.querySelector("#confirmPasswordError");
const formMessage = document.querySelector("#formMessage");

form.addEventListener("submit", function (submitEvent) {
  submitEvent.preventDefault();
  let booleanUsername = false;
  let booleanEmail = false;
  let booleanPassword = false;
  let booleanConfirmPassword = false;
  if (username.value == "") {
    usernameError.textContent = "Username cannot be empty";
    username.style.borderColor = "red";
  } else {
    usernameError.textContent = "";
    username.style.borderColor = "";
    booleanUsername = true;
  }

  if (email.value == "" || !email.value.includes("@")) {
    emailError.textContent = "Please enter a valid email address";
    email.style.borderColor = "red";
  } else {
    emailError.textContent = "";
    email.style.borderColor = "";
    booleanEmail = true;
  }
  if (password.value == "" || password.value.length < 6) {
    passwordError.textContent =
      "Password cannot be empty and must be at least 6 characters long";
    password.style.borderColor = "red";
  } else {
    passwordError.textContent = "";
    password.style.borderColor = "";
    booleanPassword = true;
  }
  if (confirmPassword.value == "") {
    confirmPasswordError.innerText = "Confirm Password cannot be empty";
    confirmPassword.style.borderColor = "red";
  } else {
    confirmPasswordError.textContent = "";
    confirmPassword.style.borderColor = "";
    booleanConfirmPassword = true;
  }
  if (password.value !== confirmPassword.value) {
    confirmPasswordError.textContent += " Passwords do not match";
  } else {
    booleanConfirmPassword = true;
  }
  if (
    booleanUsername === true &&
    booleanEmail === true &&
    booleanPassword === true &&
    booleanConfirmPassword === true
  ) {
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";
    username.style.borderColor = "";
    email.style.borderColor = "";
    password.style.borderColor = "";
    confirmPassword.style.borderColor = "";
    formMessage.textContent = "Registration successful!";
    console.log("Username:", username.value);
    console.log("Email:", email.value);
    console.log("Password:", password.value);
  } else {
    formMessage.textContent = "";
  }
});
