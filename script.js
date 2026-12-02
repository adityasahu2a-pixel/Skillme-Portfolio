const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
    }
});
console.log("Week 2 JavaScript Loaded Successfully!");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});
// Projects Data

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
// Display Projects

function renderProjects(projectList) {
    const container = document.getElementById("projects-container");

    container.innerHTML = "";

    projectList.forEach(function(project) {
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
// Filter Projects

function filterProjects(category) {

    if (category === "All") {
        renderProjects(projects);
    } else {
        const filteredProjects = projects.filter(function(project) {
            return project.tags.includes(category);
        });

        renderProjects(filteredProjects);
    }
}
// Hamburger Menu

const menuButton = document.querySelector(".menu-toggle");
const menuLinks = document.querySelector(".nav-links");

menuButton.onclick = function () {
    menuLinks.classList.toggle("active");
};