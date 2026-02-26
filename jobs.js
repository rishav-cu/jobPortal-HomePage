// Search functionality
function searchJobs() {
    let input = document.getElementById("search-input").value.toLowerCase();
    let jobItems = document.getElementsByClassName("job-item");

    for (let i = 0; i < jobItems.length; i++) {
        let titleElement = jobItems[i].querySelector(".info h3");
        let companyLocationElement = jobItems[i].querySelector(".info p");

        let text = (titleElement.innerText + " " + companyLocationElement.innerText).toLowerCase();

        if (text.includes(input)) {
            jobItems[i].style.display = "flex";
        } else {
            jobItems[i].style.display = "none";
        }
    }
}

// Add Job functionality
function addJob() {
    let title = document.getElementById("new-job-title").value;
    let company = document.getElementById("new-job-company").value;
    let location = document.getElementById("new-job-location").value;

    if (title.trim() === "" || company.trim() === "" || location.trim() === "") {
        alert("Please fill in all fields to post a job.");
        return;
    }

    let jobList = document.getElementById("job-list");
    let newJob = document.createElement("div");
    newJob.className = "job-item";

    newJob.innerHTML = `
        <div class="info">
            <h3>${title}</h3>
            <p><span>${company}</span> • <span>${location}</span></p>
        </div>
        <div class="job-actions">
            <button class="apply-btn">Apply</button>
            <button class="update-btn employer-only" onclick="updateJob(this)" style="display: inline-block;">Update</button>
            <button class="delete-btn employer-only" onclick="deleteJob(this)" style="display: inline-block;">Delete</button>
        </div>
    `;

    jobList.prepend(newJob);

    // Clear input fields
    document.getElementById("new-job-title").value = "";
    document.getElementById("new-job-company").value = "";
    document.getElementById("new-job-location").value = "";
}

// Delete Job functionality
function deleteJob(button) {
    if (confirm("Are you sure you want to delete this job post?")) {
        let jobItem = button.closest(".job-item");
        jobItem.remove();
    }
}

// Update Job functionality
function updateJob(button) {
    let jobItem = button.closest(".job-item");
    let titleElement = jobItem.querySelector(".info h3");
    let pSpans = jobItem.querySelectorAll(".info p span");

    let companyElement = pSpans[0];
    let locationElement = pSpans[1];

    let newTitle = prompt("Update Job Title:", titleElement.innerText);
    if (newTitle === null) return; // User cancelled

    let newCompany = prompt("Update Company:", companyElement ? companyElement.innerText : "");
    if (newCompany === null) return;

    let newLocation = prompt("Update Location:", locationElement ? locationElement.innerText : "");
    if (newLocation === null) return;

    if (newTitle.trim() !== "") titleElement.innerText = newTitle;
    if (newCompany.trim() !== "") {
        if (companyElement) companyElement.innerText = newCompany;
    }
    if (newLocation.trim() !== "") {
        if (locationElement) locationElement.innerText = newLocation;
    }
}

// Role toggle functionality
function updateRoleView() {
    let currentUser = JSON.parse(localStorage.getItem("currentUser"));
    let addJobForm = document.getElementById("employer-add-job");
    let employerButtons = document.getElementsByClassName("employer-only");
    let authStatus = document.getElementById("auth-status");

    let isEmployer = currentUser && currentUser.role === "employer";

    // Manage employer UI
    if (isEmployer) {
        if (addJobForm) addJobForm.style.display = "block";
        for (let i = 0; i < employerButtons.length; i++) {
            employerButtons[i].style.display = "inline-block";
        }
    } else {
        if (addJobForm) addJobForm.style.display = "none";
        for (let i = 0; i < employerButtons.length; i++) {
            employerButtons[i].style.display = "none";
        }
    }

    // Manage auth status UI
    if (currentUser) {
        if (authStatus) authStatus.innerHTML = `Signed in as <strong>${currentUser.name}</strong> (${currentUser.role}) | <a href="#" onclick="logoutUser(event)" style="color: #e74c3c; text-decoration: none;">Logout</a>`;

        // Hide login/register nav links
        let navLinks = document.querySelectorAll("nav a");
        navLinks.forEach(link => {
            if (link.innerText === "Login" || link.innerText === "Register") {
                link.style.display = "none";
            }
        });
    } else {
        if (authStatus) authStatus.innerHTML = `<a href="login.html" style="color: #2c3e50; text-decoration: none;">Login to access more features</a>`;
    }
}

// Logout user
window.logoutUser = function (e) {
    e.preventDefault();
    localStorage.removeItem("currentUser");
    alert("You have been logged out.");
    window.location.reload();
}

// Initialize view on load
document.addEventListener("DOMContentLoaded", function () {
    updateRoleView();
});
