
document.addEventListener("DOMContentLoaded", function () {

    // 1. Hamburger Menu
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }

    // 2. Dark Mode with LocalStorage
    const themeButton = document.getElementById("theme-toggle");

    function applyTheme(theme) {
        if (theme === "dark") {
            document.body.classList.add("dark");
            if (themeButton) themeButton.textContent = "☀️ Light Mode";
        } else {
            document.body.classList.remove("dark");
            if (themeButton) themeButton.textContent = "🌙 Dark Mode";
        }
    }

    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme);

    if (themeButton) {
        themeButton.addEventListener("click", function () {
            const newTheme = document.body.classList.contains("dark")
                ? "light"
                : "dark";

            localStorage.setItem("theme", newTheme);
            applyTheme(newTheme);
        });
    }

    // 3. Projects Data
    const projects = [
        {
            title: "Portfolio Website",
            description: "My personal portfolio website.",
            tags: ["HTML", "CSS"],
            link: "#"
        },
        {
            title: "Calculator",
            description: "A simple calculator project.",
            tags: ["JavaScript"],
            link: "#"
        },
        {
            title: "Landing Page",
            description: "A responsive landing page design.",
            tags: ["HTML", "CSS"],
            link: "#"
        }
    ];

    // 4. Render Projects
    function renderProjects(projectList) {
        const container = document.getElementById("projects-container");

        if (!container) return;

        container.innerHTML = "";

        projectList.forEach(function (project) {
            const card = document.createElement("div");
            card.className = "project-card";

            card.innerHTML = `
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>${project.tags.join(", ")}</p>
                <a href="${project.link}">View Project</a>
            `;

            container.appendChild(card);
        });
    }

    renderProjects(projects);

    // 5. Filter Projects
    window.filterProjects = function (category) {
        if (category === "All") {
            renderProjects(projects);
        } else if (category === "HTML/CSS") {
            const filtered = projects.filter(function (project) {
                return project.tags.includes("HTML") ||
                       project.tags.includes("CSS");
            });
            renderProjects(filtered);
        } else {
            const filtered = projects.filter(function (project) {
                return project.tags.includes(category);
            });
            renderProjects(filtered);
        }
    };

    // 6. Load GitHub Repositories
    async function loadRepos() {
        const container = document.getElementById("repos-container");

        if (!container) {
            console.error("GitHub Repos container not found!");
            return;
        }

        try {
            container.innerHTML = "<p>Loading...</p>";

            const response = await fetch(
                "https://api.github.com/users/adityasahu2a-pixel/repos"
            );

            if (!response.ok) {
                throw new Error("Failed to load repositories");
            }

            const repos = await response.json();

            repos.sort(function (a, b) {
                return b.stargazers_count - a.stargazers_count;
            });

            container.innerHTML = "";

            if (repos.length === 0) {
                container.innerHTML = "<p>No public repositories found.</p>";
                return;
            }

            repos.forEach(function (repo) {
                const card = document.createElement("div");
                card.className = "project-card";

                const title = document.createElement("h3");
                title.textContent = repo.name;

                const description = document.createElement("p");
                description.textContent =
                    repo.description || "No description yet";

                const language = document.createElement("p");
                language.textContent =
                    "Language: " + (repo.language || "Not specified");

                const stars = document.createElement("p");
                stars.textContent =
                    "⭐ Stars: " + repo.stargazers_count;

                const link = document.createElement("a");
                link.href = repo.html_url;
                link.textContent = "View Repository";
                link.target = "_blank";
                link.rel = "noopener noreferrer";

                card.appendChild(title);
                card.appendChild(description);
                card.appendChild(language);
                card.appendChild(stars);
                card.appendChild(link);

                container.appendChild(card);
            });

        } catch (error) {
            console.error("GitHub API Error:", error);
            container.innerHTML =
                "<p>Sorry! Unable to load GitHub repositories. Please try again later.</p>";
        }
    }

    loadRepos();

    console.log("Week 3 JavaScript Loaded Successfully!");

});
