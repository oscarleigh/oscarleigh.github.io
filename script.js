//dark mode toggle
const toggle = document.querySelector("#theme-toggle");

const body = document.querySelector("body");

const theme = localStorage.getItem("theme");
const isDarkDefault = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (theme === "dark") {
    body.classList.add("dark");
} else if (theme === null && isDarkDefault) {
    body.classList.add("dark");
}

toggle.textContent = (body.classList.contains("dark")) ? "Light Mode" : "Dark Mode";

toggle.addEventListener("click", () => {
    const isDark = body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");

    toggle.textContent = isDark ? "Light Mode" : "Dark Mode";
})


// filter buttons
const filterButtons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;

        cards.forEach(card => {
            if (card.dataset.category !== filter && filter !== "all") {
                card.hidden = true;
            } else {
                card.hidden = false;
            }
        })

        filterButtons.forEach(button => {
            button.classList.remove("active")
        })
        btn.classList.add("active")
    })
});