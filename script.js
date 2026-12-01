
/*
    UniBoard demonstration authentication.

    This frontend stores accounts in browser localStorage.
    It is suitable for a school project demonstration only.
    A real public website needs secure server-side authentication
    and a database. Do not store real passwords in localStorage.
*/

const USERS_KEY = "uniboard_users";
const SESSION_KEY = "uniboard_session";

const announcements = [
    {
        title: "Enrollment for the New Semester",
        description: "Students are reminded to complete their enrollment before the official deadline.",
        category: "Academic",
        date: "December 5, 2026",
        icon: "📚"
    },
    {
        title: "University Library Schedule",
        description: "The university library will follow its updated operating schedule this week.",
        category: "General",
        date: "December 3, 2026",
        icon: "📖"
    },
    {
        title: "Important Examination Notice",
        description: "Please check your examination schedule and prepare the required documents.",
        category: "Important",
        date: "December 8, 2026",
        icon: "📢"
    }
];

const events = [
    {
        title: "University Foundation Day",
        description: "Join the university community in celebrating our foundation day.",
        date: "December 10, 2026",
        time: "8:00 AM",
        location: "University Campus",
        icon: "🎉"
    },
    {
        title: "Student Leadership Seminar",
        description: "A seminar focused on leadership, teamwork, and student development.",
        date: "December 15, 2026",
        time: "9:00 AM",
        location: "Main Auditorium",
        icon: "🎤"
    },
    {
        title: "Campus Christmas Celebration",
        description: "Celebrate the holiday season with music and student activities.",
        date: "December 18, 2026",
        time: "3:00 PM",
        location: "University Grounds",
        icon: "🎄"
    }
];

const news = [
    {
        title: "Students Participate in Community Outreach",
        description: "University students joined a community activity to support local residents.",
        date: "November 28, 2026",
        icon: "🤝"
    },
    {
        title: "University Launches Student Support Program",
        description: "A new program aims to help students improve their academic performance.",
        date: "November 25, 2026",
        icon: "🌟"
    },
    {
        title: "Campus Facilities Receive Improvements",
        description: "Several campus facilities have been improved for student convenience.",
        date: "November 20, 2026",
        icon: "🏫"
    }
];

const $ = (id) => document.getElementById(id);

function getUsers() {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
}

function getSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
}

function showMessage(message, success = false) {
    const messageElement = $("authMessage");

    if (!messageElement) return;

    messageElement.textContent = message;
    messageElement.style.color = success ? "#16a34a" : "#dc2626";
}

function showLogin() {
    $("loginForm")?.classList.remove("hidden");
    $("signupForm")?.classList.add("hidden");
    showMessage("");
}

function showSignup() {
    $("signupForm")?.classList.remove("hidden");
    $("loginForm")?.classList.add("hidden");
    showMessage("");
}

function openWebsite(user) {
    $("authPage")?.classList.add("hidden");
    $("website")?.classList.remove("hidden");

    if ($("userName")) {
        $("userName").textContent = user.name;
    }

    renderHome();
    renderProjects();
}

function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "index.html";
}

/* Sign up */

$("showSignup")?.addEventListener("click", (event) => {
    event.preventDefault();
    showSignup();
});

$("showLogin")?.addEventListener("click", (event) => {
    event.preventDefault();
    showLogin();
});

$("signupFormElement")?.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = $("signupName").value.trim();
    const email = $("signupEmail").value.trim().toLowerCase();
    const password = $("signupPassword").value;
    const confirmPassword = $("signupConfirmPassword").value;

    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.");
        return;
    }

    const users = getUsers();

    if (users.some((user) => user.email === email)) {
        showMessage("This email is already registered.");
        return;
    }

    const newUser = {
        name,
        email,
        password
    };

    users.push(newUser);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
            name: newUser.name,
            email: newUser.email
        })
    );

    openWebsite(newUser);
});

/* Sign in */

$("loginFormElement")?.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = $("loginEmail").value.trim().toLowerCase();
    const password = $("loginPassword").value;

    const users = getUsers();

    const user = users.find(
        (account) =>
            account.email === email &&
            account.password === password
    );

    if (!user) {
        showMessage("Incorrect email or password.");
        return;
    }

    localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
            name: user.name,
            email: user.email
        })
    );

    openWebsite(user);
});

/* Show and hide passwords */

document.querySelectorAll(".toggle-password").forEach((button) => {
    button.addEventListener("click", () => {
        const input = $(button.dataset.target);

        if (!input) return;

        const isPassword = input.type === "password";

        input.type = isPassword ? "text" : "password";
        button.textContent = isPassword ? "Hide" : "Show";
    });
});

/* Logout */

document.querySelectorAll(".logout-btn").forEach((button) => {
    button.addEventListener("click", logout);
});

/* Mobile navigation */

$("menuToggle")?.addEventListener("click", () => {
    $("navMenu")?.classList.toggle("open");
});

/* Create cards */

function createAnnouncementCard(item) {
    return `
        <article class="info-card">
            <div class="card-top">
                <div class="card-icon">${item.icon}</div>
                <span class="category">${item.category}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-date">📅 ${item.date}</div>
        </article>
    `;
}

function createEventCard(item) {
    return `
        <article class="info-card">
            <div class="card-top">
                <div class="card-icon">${item.icon}</div>
                <span class="category">Event</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-date">
                📅 ${item.date}<br>
                🕒 ${item.time}<br>
                📍 ${item.location}
            </div>
        </article>
    `;
}

function createNewsCard(item) {
    return `
        <article class="info-card">
            <div class="card-top">
                <div class="card-icon">${item.icon}</div>
                <span class="category">University News</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-date">📅 ${item.date}</div>
        </article>
    `;
}

function renderCards(containerId, items, cardFunction) {
    const container = $(containerId);

    if (!container) return;

    if (!items.length) {
        container.innerHTML = `
            <div class="empty-state">
                No information found.
            </div>
        `;
        return;
    }

    container.innerHTML = items.map(cardFunction).join("");
}

/* Homepage */

function renderHome() {
    renderCards(
        "homeAnnouncements",
        announcements.slice(0, 3),
        createAnnouncementCard
    );

    renderCards(
        "homeEvents",
        events.slice(0, 3),
        createEventCard
    );

    renderCards(
        "homeNews",
        news.slice(0, 3),
        createNewsCard
    );
}

/* Announcements filters */

let selectedCategory = "All";
let searchTerm = "";

function renderProjects() {
    const filteredAnnouncements = announcements.filter((item) => {
        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const text = (
            item.title + " " +
            item.description + " " +
            item.category
        ).toLowerCase();

        const matchesSearch = text.includes(searchTerm);

        return matchesCategory && matchesSearch;
    });

    const filteredEvents = events.filter((item) => {
        const text = (
            item.title + " " +
            item.description + " " +
            item.location
        ).toLowerCase();

        return text.includes(searchTerm);
    });

    const filteredNews = news.filter((item) => {
        const text = (
            item.title + " " +
            item.description
        ).toLowerCase();

        return text.includes(searchTerm);
    });

    renderCards(
        "announcementsList",
        filteredAnnouncements,
        createAnnouncementCard
    );

    renderCards(
        "eventsList",
        filteredEvents,
        createEventCard
    );

    renderCards(
        "newsList",
        filteredNews,
        createNewsCard
    );
}

/* Category buttons */

document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        renderProjects();
    });
});

/* Search */

function performSearch() {
    searchTerm = $("searchInput")?.value.trim().toLowerCase() || "";
    renderProjects();
}

$("searchBtn")?.addEventListener("click", performSearch);

$("searchInput")?.addEventListener("input", performSearch);

/* Protect website pages with sign-in */

document.addEventListener("DOMContentLoaded", () => {
    const session = getSession();

    if (session) {
        openWebsite(session);
    } else {
        $("authPage")?.classList.remove("hidden");
        $("website")?.classList.add("hidden");
    }
});
