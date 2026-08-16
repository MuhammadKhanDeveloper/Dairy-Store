import './style.css'

function navbarfun() {
  gsap.from('.nav-bar', {
    y: 20,
    opacity: 0,
    duration: 1.5
  });
}
navbarfun();


function miniheading() {
  gsap.from('.miniheading', {
    x: -20,
    delay: 3,
    opacity: 0,
    duration: 1.5,
    ease: "back.inOut"
  });
}
miniheading();

function breakTheText() {
  const allHeadings = document.querySelectorAll(".tittle h1");

  allHeadings.forEach(centerH1 => {
    const h1Text = centerH1.textContent.trim();
    const splittedText = h1Text.split("");
    const halfValue = Math.floor(splittedText.length / 2);
    let clutter = "";

    splittedText.forEach((elem, idx) => {
      if (idx < halfValue) {
        clutter += `<span class="first">${elem}</span>`;
      } else {
        clutter += `<span class="second">${elem}</span>`;
      }
    });

    centerH1.innerHTML = clutter;
  });
}
breakTheText();


gsap.from("h1 .first", {
  y: 50,
  delay: 0.7,
  opacity: 0,
  stagger: 0.15,
  duration: 0.8
});
gsap.from("h1 .second", {
  y: 50,
  delay: 0.7,
  opacity: 0,
  stagger: -0.15,
  duration: 0.8
});


function choco() {
  if (window.innerWidth > 790) {
    let tl = gsap.timeline({
      repeat: -1,
      repeatDelay: 1
    });

    tl.from(".choco-images", {
      x: 500,
      delay: 2,
      opacity: 0,
      duration: 0.9
    }).to(".choco-images", {
      duration: 0.9,
      delay: 2,
      opacity: 0,
      x: -500
    });

  } else {
  
    gsap.set(".choco-images", {
      clearProps: "all",
      x: 0,
      opacity: 1
    });
  }
  if(window.innerWidth<=790){
    gsap.set(".choco-images",{
      height: "auto",
      duration:0,
      delay:0,
      x:0
    })
  }
}
choco();

function btn() {
  gsap.from('.actions', {
    y: 20,
    delay: 2,
    opacity: 0,
    duration: 1.5,
    ease: "back.inOut"
  });
}
btn();

function cards() {
  gsap.from('.card1', {
    y: 20,
    delay: 3,
    opacity: 0,
    duration: 1.5,
    ease: "back.inOut"
  });
}
cards();

let mains = document.querySelectorAll("section .main");
let tl = gsap.timeline({
  repeat: -1,
  paused: false
});

mains.forEach((main, i) => {
  tl.to(main, {
    display: "block",
    x: 10,
    opacity: 1,
    duration: 3,
    // from: { x: 100, opacity: 1 },
    
    onStart: () => {
      mains.forEach((m, j) => {
        if (j !== i)
         gsap.set(m, { display: "none" });
      });
    }
  })
    .to(main, {
      x: -500,
      opacity: 0,
      duration: 0,
      delay: 4,
      onComplete: () => gsap.set(main, { display: "none" })
    });
    if(window.innerWidth<=790){
      tl.to(mains,{
        height:"auto",
        duration:0,
        delay:0,
        x: 6,
        display:"none",
        opacity:0
      
      });
      
    }

   
});


mains.forEach(main => {
  main.addEventListener("mouseenter", () => tl.pause());
  main.addEventListener("mouseleave", () => tl.resume());
});

