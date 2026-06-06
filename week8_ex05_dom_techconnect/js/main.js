// Data array
var data = [];

// A developer directory that displays 15 developers
async function fetchData() {
  try {
    let response = await fetch("developers.json");
    data = await response.json();
    console.log("Data loaded successfully:", data);

    renderGridView();
    updateCounter();
  } catch (error) {
    console.error("Error fetching data:", error);
    alert("Something went wrong while fetching data. Check the console!");
  }
}

// Render grid view
function renderGridView() {
  let container = document.getElementById("directory-container");
  if (!container) return;
  container.innerHTML = "";

  for (let i = 0; i < data.length; i++) {
    let currentDev = data[i];

    let devCard = document.createElement("div");
    devCard.className = currentDev.availableForHire
      ? "developer-card show-badge"
      : "developer-card";

    let skillsArray = Array.isArray(currentDev.skills)
      ? currentDev.skills
      : currentDev.skills.split(",");
    let skillsHtml = skillsArray
      .map((skill) => `<span class="skill-chip">${skill.trim()}</span>`)
      .join("");

    devCard.innerHTML = `
      <div class="card">
        <img src="${currentDev.avatar}" alt="${currentDev.name}'s avatar">
        <span class="availability-badge">Available for Hire</span>
        <h2 class="dev-name">${currentDev.name}</h2>
        <p class="card-text mb-1"><strong>Role:</strong> <span class="dev-role">${currentDev.role}</span></p>
        <p class="card-text mb-2"><strong>Location:</strong> ${currentDev.location}</p>
        
        <p class="card-text mb-1"><strong>Skills:</strong></p>
        <div class="dev-skills pb-2 px-3">
          ${skillsHtml}
        </div>

        <label class="switch-container">
          <input type="checkbox" class="status-toggle" ${currentDev.availableForHire ? "checked" : ""}>
          <span>Toggle Status</span>
        </label>
      </div>
    `;

    let statusToggle = devCard.querySelector(".status-toggle");
    statusToggle.addEventListener("change", (e) => {
      handleAvailabilityToggle(e, currentDev, devCard);
    });

    container.appendChild(devCard);
  }
}

// Render table view
function renderTableView() {
  let tableView = document.querySelector("#tableContainer");
  if (!tableView) return;
  tableView.innerHTML = "";

  let table = document.createElement("table");
  table.className = "table";

  table.innerHTML = `
    <thead>
      <tr>
        <th>Avatar</th>
        <th>Name</th>
        <th>Role</th>
        <th>Skills</th>
        <th>Status Badge</th>
        <th>Toggle Actions</th>
      </tr>
    </thead>
    <tbody></tbody>
  `;

  let tbody = table.querySelector("tbody");

  for (let i = 0; i < data.length; i++) {
    let currentDev = data[i];

    let devRow = document.createElement("tr");
    devRow.className = currentDev.availableForHire
      ? "developer-row show-badge"
      : "developer-row";

    let skillsArray = Array.isArray(currentDev.skills)
      ? currentDev.skills
      : currentDev.skills.split(",");
    let skillsHtml = skillsArray
      .map((skill) => `<span class="skill-chip">${skill.trim()}</span>`)
      .join("");

    devRow.innerHTML = `
      <td><img src="${currentDev.avatar}" alt="${currentDev.name}'s avatar" style="width:40px; height:40px; border-radius:50%;"></td>
      <td class="dev-name fw-bold">${currentDev.name}</td>
      <td class="dev-role">${currentDev.role}</td>
      <td class="dev-skills">${skillsHtml}</td>
      <td><span class="availability-badge">Available for Hire</span></td>
      <td>
        <label class="switch-container">
          <input type="checkbox" class="status-toggle" ${currentDev.availableForHire ? "checked" : ""}>
          <span>Toggle Status</span>
        </label>
      </td>
    `;

    let statusToggle = devRow.querySelector(".status-toggle");
    statusToggle.addEventListener("change", (e) => {
      handleAvailabilityToggle(e, currentDev, devRow);
    });

    tbody.appendChild(devRow);
  }

  tableView.appendChild(table);
}

// Layout view toggle
const toggleButton = document.getElementById("toggleButtonID");
if (toggleButton) {
  toggleButton.addEventListener("click", () => {
    let gridView = document.querySelector("#directory-container");
    let tableView = document.querySelector("#tableContainer");

    if (gridView && tableView) {
      gridView.classList.toggle("d-none");
      tableView.classList.toggle("d-none");

      if (gridView.classList.contains("d-none")) {
        toggleButton.textContent = "Switch to Grid View";
        renderTableView();
      } else {
        toggleButton.textContent = "Switch to Table View";
        renderGridView();
      }
      updateCounter();
    }
  });
}

// Search filter
const searchInput = document.getElementById("search-input");
if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    let searchTerm = e.target.value.toLowerCase().trim();

    const cards = document.querySelectorAll(".developer-card");
    const rows = document.querySelectorAll(".developer-row");

    for (let i = 0; i < data.length; i++) {
      let currentDev = data[i];

      let matchesName = currentDev.name.toLowerCase().includes(searchTerm);
      let matchesRole = currentDev.role.toLowerCase().includes(searchTerm);

      let matchesSkills = currentDev.skills.some((skill) =>
        skill.toLowerCase().includes(searchTerm),
      );

      let isMatch = matchesName || matchesRole || matchesSkills;

      if (cards[i]) cards[i].style.display = isMatch ? "" : "none";
      if (rows[i]) rows[i].style.display = isMatch ? "" : "none";
    }

    updateCounter();
  });
}

// Badge status toggle
function handleAvailabilityToggle(event, developer, domElement) {
  developer.availableForHire = event.target.checked;
  domElement.classList.toggle("show-badge", developer.availableForHire);

  let gridView = document.querySelector("#directory-container");
  let isGridViewActive = gridView && !gridView.classList.contains("d-none");

  if (isGridViewActive) {
    renderTableView();
  } else {
    renderGridView();
  }
}

// Form submission
let textWithSpacesPattern = /^[A-Za-z\s]+$/;
let rolePattern = /^[A-Za-z\s\/]+$/;
let skillsPattern = /^[A-Za-z0-9\s,.\/]+$/;

const addDevForm = document.getElementById("addNewDev");

if (addDevForm) {
  addDevForm.addEventListener("submit", function (submitEvent) {
    submitEvent.preventDefault();

    const {
      "dev-name": devName,
      "dev-role": devRole,
      "dev-location": devLocation,
      "dev-skills": devSkills,
    } = addDevForm.elements;

    let booleanName = false;
    let booleanRole = false;
    let booleanLocation = false;
    let booleanSkills = false;

    if (
      devName.value.trim() == "" ||
      !textWithSpacesPattern.test(devName.value.trim())
    ) {
      devName.style.borderColor = "red";
      devName.style.backgroundColor = "#fff5f5";
    } else {
      devName.style.borderColor = "";
      devName.style.backgroundColor = "";
      booleanName = true;
    }

    if (devRole.value.trim() == "" || !rolePattern.test(devRole.value.trim())) {
      devRole.style.borderColor = "red";
      devRole.style.backgroundColor = "#fff5f5";
    } else {
      devRole.style.borderColor = "";
      devRole.style.backgroundColor = "";
      booleanRole = true;
    }

    if (
      devLocation.value.trim() == "" ||
      !textWithSpacesPattern.test(devLocation.value.trim())
    ) {
      devLocation.style.borderColor = "red";
      devLocation.style.backgroundColor = "#fff5f5";
    } else {
      devLocation.style.borderColor = "";
      devLocation.style.backgroundColor = "";
      booleanLocation = true;
    }

    if (
      devSkills.value.trim() == "" ||
      !skillsPattern.test(devSkills.value.trim())
    ) {
      devSkills.style.borderColor = "red";
      devSkills.style.backgroundColor = "#fff5f5";
    } else {
      devSkills.style.borderColor = "";
      devSkills.style.backgroundColor = "";
      booleanSkills = true;
    }

    if (
      booleanName === true &&
      booleanRole === true &&
      booleanLocation === true &&
      booleanSkills === true
    ) {
      devName.style.borderColor = "";
      devRole.style.borderColor = "";
      devLocation.style.borderColor = "";
      devSkills.style.borderColor = "";

      devName.style.backgroundColor = "";
      devRole.style.backgroundColor = "";
      devLocation.style.backgroundColor = "";
      devSkills.style.backgroundColor = "";

      let newDev = {
        name: devName.value.trim(),
        role: devRole.value.trim(),
        location: devLocation.value.trim(),
        skills: devSkills.value.split(",").map((s) => s.trim()),
        avatar: "https://placehold.co/100x100/7F7F7F/ffffff",
        availableForHire: true,
      };

      data.push(newDev);

      renderGridView();
      renderTableView();
      updateCounter();

      addDevForm.reset();

      console.log("Developer added successfully:", newDev);
    } else {
      console.log(
        "Validation failed. Please correct the fields highlighted in red.",
      );
    }
  });
}

// Update live counter
function updateCounter() {
  const counterElement = document.getElementById("developer-count-number");
  if (!counterElement) return;

  let visibleCount = 0;

  const cards = document.querySelectorAll(".developer-card");
  const rows = document.querySelectorAll(".developer-row");

  let gridView = document.querySelector("#directory-container");
  let isGridViewActive = gridView && !gridView.classList.contains("d-none");

  if (isGridViewActive) {
    cards.forEach((card) => {
      if (card.style.display !== "none") {
        visibleCount++;
      }
    });
  } else {
    rows.forEach((row) => {
      if (row.style.display !== "none") {
        visibleCount++;
      }
    });
  }

  counterElement.textContent = visibleCount;
}

// Search link focus
const navSearchLink = document.querySelector('a[href="#search-section"]');

if (navSearchLink) {
  navSearchLink.addEventListener("click", function (event) {
    setTimeout(() => {
      const searchBox = document.getElementById("search-input");
      if (searchBox) {
        searchBox.focus();
      }
    }, 400);
  });
}

fetchData();
