/*=========================================
      RDTC HOMEPAGE SCRIPT
==========================================*/

const hero = document.getElementById("hero");
const exploreBtn = document.getElementById("exploreBtn");

const svgLines = document.querySelectorAll("#svgLines path");
const cards = document.querySelectorAll(".card");

let opened = false;

// Hide all cards initially
cards.forEach(card => {
    card.style.opacity = "0";
    card.style.pointerEvents = "none";
});

// Hide all SVG lines initially
svgLines.forEach(line => {

    const length = line.getTotalLength();

    line.style.strokeDasharray = length;
    line.style.strokeDashoffset = length;

});

function openMenu(){

    if(opened) return;

    opened = true;

    document.body.classList.add("open");

    // Draw SVG lines
    svgLines.forEach((line,index)=>{

        line.style.transition = "stroke-dashoffset 5s ease";

        setTimeout(()=>{

            line.style.strokeDashoffset = "0";

        },index*250);

    });

    // Show cards one after another
    cards.forEach((card,index)=>{

        setTimeout(()=>{

            card.style.opacity = "1";
            card.style.pointerEvents = "auto";
            card.style.transform = "scale(1)";

        },5200 + (index*300));

    });

}

function closeMenu(){

    opened = false;

    document.body.classList.remove("open");

    svgLines.forEach(line=>{

        const length = line.getTotalLength();

        line.style.transition = "stroke-dashoffset .8s ease";

        line.style.strokeDashoffset = length;

    });

    cards.forEach(card=>{

        card.style.opacity="0";
        card.style.pointerEvents="none";

        if(card.classList.contains("registration")){

            card.style.transform="translateX(-50%) scale(.2)";

        }else{

            card.style.transform="scale(.2)";

        }

    });

}

// Click the hero or button
hero.addEventListener("click", openMenu);
exploreBtn.addEventListener("click", function(e){
    e.stopPropagation();
    openMenu();
});

// Optional: Double-click anywhere to reset
document.addEventListener("dblclick", closeMenu);