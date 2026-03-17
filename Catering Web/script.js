function goTo(id){
    document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

window.addEventListener("scroll", ()=>{
    document.getElementById("nav").style.background =
        window.scrollY > 120 ? "#490404c3" : "rgba(0,0,0,.35)";
});

const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", ()=>{
    reveals.forEach(el=>{
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            el.classList.add("active");
        }
    });
});