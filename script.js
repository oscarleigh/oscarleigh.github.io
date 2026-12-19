const toggle = document.querySelector("#theme-toggle");
// console.log(toggle);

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
    
    // console.log(localStorage.getItem("theme"));
})