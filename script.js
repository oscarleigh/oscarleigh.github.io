const projects = [
    {
        title: "Find My Toilet",
        category: "ios",
        tags: "Swift · SwiftUI · Node.js",
        description: `An iOS app for finding, rating and reviewing nearby public
            toilets, built in 24 hours at Bath Hack 2026 in a team of three.
            <br>With no prior Swift experience, I built the onboarding, sign-in,
            toilet list and add-toilet screens using MVVM. I used mock data so I
            could build the UI while my teammates connected the backend.`,
        image: "image/find-my-toilet-new.jpg",
        links: [
            { text: "See Repository", url: "https://github.com/Daetrail/BathHack2026" }
        ]
    },
    {
        title: "Portal Panic",
        category: "games",
        tags: "Unity · C#",
        description: `A top-down bullet-hell roguelite with five worlds,
            weapon evolutions and boss fights, made in Unity for Bath
            Game Jam 2026.
            <br>I led planning for a team of four and programmed gameplay
            features in C#, including the upgrade screens and new enemy types
            using AI to prototype quickly.`,
        image: "image/portal-panic.png",
        links: [
            { text: "See Repository", url: "https://github.com/oscarleigh/BathGameJam2026" },
            { text: "Download on itch.io", url: "https://oscarleigh.itch.io/portal-panic" }
        ]
    },
    {
        title: "Homework Helper",
        category: "python",
        tags: "Python · NumPy · OpenCV · Tkinter · OpenAI API",
        description: `A tool that reads handwritten maths problems through a camera
            and explains how to solve them, built during my A Levels.
            <br>I wrote the neural network from scratch using only NumPy, training
            it on the MNIST dataset with backpropagation. OpenCV finds the digits
            in the camera image, and the OpenAI API explains the problem.`,
        image: "image/homework-helper.jpg",
        links: []
    },
    {
        title: "Greenhouse Manager",
        category: "arduino",
        tags: "C++ · Arduino · PlatformIO",
        description: `A greenhouse monitoring system built from two Arduinos,
            built as a University pair project.
            <br>I programmed the control unit, which requests sensor readings
            over a serial link and turns the water pump and grow light on and
            off. I also built its LCD interface with interrupt driven buttons.`,
        image: "image/greenhouse-manager.jpg",
        links: []
    },
    {
        title: "100 Days Of SwiftUI",
        category: "ios",
        tags: "Swift · SwiftUI · Core ML",
        description: `My projects from Paul Hudson's 100 Days of SwiftUI course,
            with a new iOS app for each one.
            <br>Highlights include BetterRest, which uses a Core ML model to
            suggest a bedtime.`,
        image: "image/100-days-of-swiftui.jpg",
        links: [
            { text: "See Repository", url: "https://github.com/oscarleigh/100-days-of-swiftui" }
        ]
    }
];

function createCard(project) {
    const hasLink = project.links.length > 0;
    return `
        <div class="card" data-category="${project.category}">
            ${hasLink ? `
                <a href="${project.links[0].url}" tabindex="-1" aria-hidden="true">
                    <img src="${project.image}">
                </a>`
                :   `<img src="${project.image}">`
            }
            
                <div class="card-content">
                    <h3>${project.title}</h3>
                    <p class="tags">${project.tags}</p>
                    <p>${project.description}</p>
                    
                    <div class="card-links">
                        ${project.links.map(link => `<a href="${link.url}" class="btn">${link.text}</a>`).join("")}
                    </div>
                </div>
        </div>
        `;
}

const container = document.querySelector(".card-container")
container.innerHTML = projects.map(project => createCard(project)).join("");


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