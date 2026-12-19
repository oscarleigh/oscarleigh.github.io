const toggle = document.querySelector("#theme-toggle");
console.log(toggle);

const body = document.querySelector("body");

toggle.addEventListener("click", () => {
    var isDark = body.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light")

    console.log(localStorage.getItem("theme"))
})