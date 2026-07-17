// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){

        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        },600);

    }

});

// ==========================
// STICKY HEADER
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        header.style.background="rgba(0,0,0,.75)";
        header.style.padding="15px 8%";

    }

    else{

        header.style.background="rgba(0,0,0,.30)";
        header.style.padding="20px 8%";

    }

});

// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('nav a').forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ==========================
// FADE ANIMATION
// ==========================

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

sections.forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});

// ==========================
// PROFILE EFFECT
// ==========================

const profile=document.querySelector(".profile");

if(profile){

profile.addEventListener("mousemove",()=>{

profile.style.transform="scale(1.05)";

});

profile.addEventListener("mouseleave",()=>{

profile.style.transform="scale(1)";

});

}