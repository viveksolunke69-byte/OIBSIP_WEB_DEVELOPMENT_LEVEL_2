// Register a new user
function register() {
    const username = document.getElementById("regUsername").value;
    const password = document.getElementById("regPassword").value;

    if (!username || !password) {
        alert("Please enter username and password.");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[username]) {
        alert("Username already exists. Please choose another.");
        return;
    }

    users[username] = password; // WARNING: storing password in plain text is insecure
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!");
}

// Login user
function login() {
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[username] && users[username] === password) {
        localStorage.setItem("loggedInUser", username);
        showSecuredPage(username);
    } else {
        alert("Invalid username or password.");
    }
}

// Show secured page
function showSecuredPage(username) {
    document.getElementById("welcomeMessage").textContent = `Welcome, ${username}!`;
    document.getElementById("welcomeMessage").classList.remove("hidden");
    document.getElementById("logoutBtn").classList.remove("hidden");
}

// Logout user
function logout() {
    localStorage.removeItem("loggedInUser");
    document.getElementById("welcomeMessage").classList.add("hidden");
    document.getElementById("logoutBtn").classList.add("hidden");
    alert("Logged out successfully.");
}

// Auto-login if already logged in
window.onload = function() {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
        showSecuredPage(loggedInUser);
    }
};