
// Variables to track state
let userHasStarted = false;

const heroTitle = document.getElementById("hero-title");
const heroText = document.getElementById("hero-text");
const aboutText = document.getElementById("about-text");
const startBtn = document.getElementById("startBtn");
const projectList = document.getElementById("project-list");
const heroImage = document.querySelector(".hero-image img");
const typedText = document.getElementById("typed");
const heroTextBox = document.getElementById("textBox");
const fallBackAboutText = document.querySelector("#about .fallback");
const fallBackProjectText = document.querySelector("#projects .projectfallback");
const aboutImg = document.querySelector("#about img")
const footer = document.querySelector(".footer span")
const projectContainer = document.getElementById("project-container");

// Array of sample projects (Loops will use this)
const projects = [
  "Portfolio Website",
  "Landing Page",
  "Weather App",
  "Calculator App",
  "Todo Application"
];

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    if (window.Typed) {
      new Typed("#typed", {
        strings: [
          "Software Engineer",
          "Mobile Developer",
          "Fullstack Developer"
        ],
        typeSpeed: 60,
        backSpeed: 35,
        loop: true
      });
    }
  }, 500);
});

function startExperience() {
  userHasStarted = true; // update variable
  heroTitle.textContent = "Hi, I am Anderson";
  heroText.textContent = "You're now exploring the page using JavaScript.";
  aboutText.textContent = "I am Anderson, a passionate web developer with a knack for creating dynamic and responsive websites. With a strong foundation in HTML, CSS, and JavaScript, I strive to build user-friendly digital experiences that leave a lasting impression. When I'm not coding, you can find me exploring the latest tech trends or indulging in my love for photography.";
  aboutText.style.padding = "30px"
  aboutText.style.lineHeight = "30px"
  heroImage.style.display = "block"
  typedText.style.display = "inline-block"
    startBtn.style.display = "none";
    heroTextBox.style.width = "50%";
    fallBackAboutText.style.display = "none";
    fallBackProjectText.textContent = "My amazing projects";
    projectContainer.style.display = "flex"
    aboutImg.style.display = "block"
}

// Loop through the projects array
function loadProjects() {
  h = "efghjdkflghkjiujkuyjloplklkulhykhn"
  // Clear the list first
  projectList.innerHTML = "";

  // LOOP
  for (let i = 0; i < projects.length; i++) {
    const li = document.createElement("li");
    li.textContent = projects[i];
    projectList.appendChild(li);
  }
}

startBtn.addEventListener("click", startExperience);

// mobile responsive navbar

const hamburger = document.querySelector(".navbar");
const mobileMenu = document.querySelector(".mobile-menu");

hamburger.addEventListener("click", () => {
//   hamburger.classList.toggle("open");
  mobileMenu.classList.toggle("show");
});

// Close menu when clicking any link
document.querySelectorAll(".mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    // hamburger.classList.remove("open");
    mobileMenu.classList.remove("show");
  });
});

const d = new Date().getFullYear();
footer.innerText = d;



