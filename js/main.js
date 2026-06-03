const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const modal = document.getElementsByClassName("modal")[0];

function validateLogin() {
  if (usernameInput && passwordInput && modal) {
    if (
      usernameInput.value === "admin" &&
      passwordInput.value === "password123"
    ) {
      window.location.href = "index.html";
    } else {
      alert("Invalid credentials");
      modal.style.display = "block";
    }
  }
}

function dismissModal() {
  if (modal) {
    modal.style.display = "none";
  }
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    validateLogin();
  });
}

const tryAgainBtn =
  document.querySelector(".modal .btn") ||
  document.querySelector(".modal input[type='button']");
if (tryAgainBtn) {
  tryAgainBtn.addEventListener("click", dismissModal);
}

const sideBar = document.querySelector(".nav-sidebar");

function toggleNav() {
  if (sideBar) {
    if (sideBar.style.width === "250px") {
      sideBar.style.width = "0px";
      sideBar.style.visibility = "hidden";
    } else {
      sideBar.style.width = "250px";
      sideBar.style.visibility = "visible";
    }
  }
}
