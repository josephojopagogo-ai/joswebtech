/*=====================================
  JOSWEBTECH PORTFOLIO
  HERO JAVASCRIPT
======================================*/

// ================================
// Typing Animation
// ================================

const typingElement = document.getElementById("typing");

const words = [
    "Frontend Developer",
    "AI Builder",
    "Website Designer",
    "JavaScript Developer",
    "Robotics Enthusiast",
    "Founder of Joswebtech"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {
            deleting = true;

            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {
                wordIndex = 0;
            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 120);

}

typeEffect();


// ================================
// Sticky Navbar
// ================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.style.background = "rgba(15,23,42,.92)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.25)";

    } else {

        navbar.style.background = "rgba(255,255,255,.05)";
        navbar.style.boxShadow = "none";

    }

});


// ================================
// Mobile Menu
// ================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    if (menuBtn.innerHTML === "☰") {

        menuBtn.innerHTML = "✕";

    } else {

        menuBtn.innerHTML = "☰";

    }

});


// ================================
// Scroll Animation
// ================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("animate");

        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".hero-text,.profile-card")
.forEach(item => {

    observer.observe(item);

});


// ================================
// Hero Counter Animation
// ================================

const stats = document.querySelectorAll(".stat h3");

stats.forEach(stat => {

    const target = stat.innerText;

    if (target.includes("+")) {

        let end = parseInt(target);

        let start = 0;

        let speed = Math.ceil(end / 50);

        let interval = setInterval(() => {

            start += speed;

            if (start >= end) {

                stat.innerHTML = end + "+";

                clearInterval(interval);

            } else {

                stat.innerHTML = start + "+";

            }

        }, 40);

    }

});


// ================================
// Console Welcome
// ================================

console.log("%cWelcome to Joswebtech Portfolio",
"color:#3b82f6;font-size:18px;font-weight:bold;");
/*==============================
    Skill Progress Animation
==============================*/

const skillBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const progress = entry.target.dataset.progress;

            entry.target.style.width = progress + "%";

        }

    });

},{
    threshold:0.4
});

skillBars.forEach(bar=>{
    skillObserver.observe(bar);
});
/*==============================
    CONTACT FORM
==============================*/

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you! Your message has been received. I'll get back to you soon.");

    contactForm.reset();

});
/*==============================
        FOOTER
==============================*/

document.getElementById("year").textContent =
new Date().getFullYear();

/*==============================
            LOADER
==============================*/

window.addEventListener("load",()=>{

setTimeout(()=>{

document
.getElementById("loader")
.classList.add("hide");

},1200);

});

/*==================================
        DARK / LIGHT MODE
==================================*/

const themeToggle =
document.getElementById("themeToggle");

const body =
document.body;

if(localStorage.getItem("theme") === "light"){

    body.classList.add("light");

    themeToggle.innerHTML =
    '<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    body.classList.toggle("light");

    if(body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeToggle.innerHTML =
        '<i class="fas fa-sun"></i>';

    }else{

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML =
        '<i class="fas fa-moon"></i>';

    }

});
/*==================================
        SCROLL PROGRESS BAR
==================================*/

window.addEventListener("scroll",()=>{

    const scrollTop =
    document.documentElement.scrollTop;

    const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const progress =
    (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar")
        .style.width = progress + "%";

});
/*==================================
      BACK TO TOP BUTTON
===================================*/

const backToTop =
document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        backToTop.classList.add("show");

    }else{

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
/*==============================
        PROJECT MODAL
==============================*/

const projectData = {

nextchat:{

title:"NextChat",

image:"assets/images/nextchat.png",

description:
"A modern AI-powered messaging platform with private chats, group chats, file sharing, voice notes and intelligent assistance.",

tech:[
"HTML",
"CSS",
"JavaScript",
"Node.js",
"Socket.IO"
]

},

buildwise:{

title:"BuildWise AI",

image:"assets/images/buildwise.jpg",

description:
"An AI startup planner that transforms business ideas into product roadmaps and launch strategies.",

tech:[
"AI",
"Prompt Engineering",
"JavaScript"
]

},

admission:{

title:"Admission Compass NG",

image:"assets/images/admission.jpg",

description:
"Helping Nigerian students discover courses and universities using AI-powered admission guidance.",

tech:[
"AI",
"Education",
"Web App"
]

},

floodguard:{

title:"FloodGuard AI",

image:"assets/images/floodguard.jpg",

description:
"An AI-powered flood monitoring and early warning system designed for safer communities.",

tech:[
"AI",
"Dashboard",
"Maps"
]

}

};

const modal =
document.getElementById("projectModal");

const modalImage =
document.getElementById("modalImage");

const modalTitle =
document.getElementById("modalTitle");

const modalDescription =
document.getElementById("modalDescription");

const modalTech =
document.getElementById("modalTech");

document.querySelectorAll(".open-modal")
.forEach(button=>{

button.onclick=(e)=>{

e.preventDefault();

const project =
projectData[
button.dataset.project
];

modalImage.src =
project.image;

modalTitle.textContent =
project.title;

modalDescription.textContent =
project.description;

modalTech.innerHTML="";

project.tech.forEach(item=>{

modalTech.innerHTML +=
`<span>${item}</span>`;

});

modal.classList.add("show");

};

});

document
.getElementById("closeModal")
.onclick=()=>{

modal.classList.remove("show");

};

modal.onclick=(e)=>{

if(e.target===modal){

modal.classList.remove("show");

}

};
/*==============================
      SERVICE WORKER
==============================*/

if("serviceWorker" in navigator){

window.addEventListener("load",()=>{

navigator.serviceWorker.register("sw.js")

.then(()=>{

console.log("Service Worker Registered");

})

.catch(err=>{

console.log(err);

});

});

}

