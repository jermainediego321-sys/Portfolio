const navbar = document.querySelector(".navbar");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#main-nav-links");

function closeMenu() {
    navbar.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "Menu";
}

menuToggle.hidden = false;
navbar.classList.add("menu-ready");

menuToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("menu-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "Close" : "Menu";
});

navLinks.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
        closeMenu();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navbar.classList.contains("menu-open")) {
        closeMenu();
        menuToggle.focus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
        closeMenu();
    }
});

const projectExplorer = document.querySelector(".project-explorer");
const projectSearch = document.querySelector("#project-search");
const projectCards = Array.from(document.querySelectorAll("#featured-projects .project-card"));
const filterButtons = Array.from(document.querySelectorAll(".project-filters button"));
const projectResults = document.querySelector(".project-results");

function filterProjects() {
    const query = projectSearch.value.trim().toLowerCase().replace(/\s+/g, " ");
    let visibleCount = 0;

    projectCards.forEach((card) => {
        const content = card.textContent.toLowerCase().replace(/\s+/g, " ");
        card.hidden = !content.includes(query);
        if (!card.hidden) visibleCount += 1;
    });

    filterButtons.forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.search.toLowerCase() === query));
    });

    projectResults.textContent = visibleCount === 0
        ? "No projects found. Try a different search."
        : `Showing ${visibleCount} of ${projectCards.length} projects.`;
}

projectSearch.addEventListener("input", filterProjects);
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        projectSearch.value = button.dataset.search;
        filterProjects();
    });
});

filterProjects();
projectExplorer.hidden = false;