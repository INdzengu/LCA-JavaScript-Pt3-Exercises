// Update Name and Role
// Name
const updateNameBtn = document.getElementById("updateNameBtn");
const nameInput = document.getElementById("nameInput");
const profileName = document.getElementById("profileName");
updateNameBtn.addEventListener("click", () => {
  const newName = prompt("Enter the new name:");
  if (newName === "text" || newName.length < 3) {
    alert("Name must be at least 3 characters long.");
  } else {
    profileName.textContent = newName;
  }
});
// Role
const updateRoleBtn = document.getElementById("updateRoleBtn");
const profileRole = document.getElementById("profileRole");
updateRoleBtn.addEventListener("click", () => {
  const newRole = prompt("Enter the new role:");
  if (newRole === "text" || newRole.length < 3) {
    alert("Role must be at least 3 characters long.");
  } else {
    profileRole.textContent = newRole;
  }
});

// Toggle Active Status
const toggleButton = document.getElementById("toggleStatusBtn");
const profileCard = document.getElementById("profileCard");

toggleButton.addEventListener("click", () => {
  profileCard.classList.toggle("active-status");
});

// Change Profile Image
let buttonChangeImage = document.createElement("button");
buttonChangeImage.innerHTML =
  '<button id="changeImageBtn">Change Image</button>';
document.body.append(buttonChangeImage);
buttonChangeImage.addEventListener("click", () => {
  let NewImageURL = prompt("Enter the new image URL:");
  if (NewImageURL) {
    let profileImage = document.getElementById("profileImage");
    profileImage.src = NewImageURL;
  } else {
    alert("Please enter a valid image URL.");
  }
});
