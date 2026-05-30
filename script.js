// Navbar background change on scroll

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if(window.scrollY > 50){
        nav.style.background = "#0f172a";
        nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
    }
    else{
        nav.style.background = "#111827";
        nav.style.boxShadow = "none";
    }

});


// Typing Effect

const text = "Software Developer | AI Enthusiast";
let index = 0;

function typeEffect(){

    const heading =
    document.getElementById("typing");

    if(index < text.length){

        heading.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}

window.onload = typeEffect;