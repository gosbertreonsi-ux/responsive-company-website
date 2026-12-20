const toogleBtn = document.getElementById("modeToggle");
const body = document.body;

const readTheme = () => { try { return localStorage.getItem("theme"); } catch { return null; } };
const saveTheme = value => { try { localStorage.setItem("theme", value); } catch {} };
if(readTheme() === "dark"){
    body.classList.add("dark");
    toogleBtn.textContent = "☀️";
}

toogleBtn.addEventListener("click",()=>{

    body.classList.toggle("dark");

    if(body.classList.contains("dark")){
        saveTheme("dark");
        toogleBtn.textContent = "☀️";
    } else{
        saveTheme("light");
        toogleBtn.textContent = "🌙";
    }
});

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const navBar = document.getElementById("navBar");

menuBtn.addEventListener("click",()=>{
    menuBtn.setAttribute("aria-expanded", String(navMenu.classList.toggle("open")));
});

menuBtn.setAttribute("aria-expanded", "false");
navMenu.addEventListener("click", event => { if (event.target.closest("a")) { navMenu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); } });
document.addEventListener("keydown", event => { if (event.key === "Escape" && navMenu.classList.contains("open")) { navMenu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); } });
window.addEventListener("scroll",()=>{
    if(window.scrollY > 20){
        navBar.classList.add("scrolled");
    }else{
        navBar.classList.remove("scrolled");
    }
});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealSections);

function revealSections(){

  reveals.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;

    const triggerPoint = window.innerHeight - 100;

    if(sectionTop < triggerPoint){
      section.classList.add("active");
    }

  });

}

revealSections();