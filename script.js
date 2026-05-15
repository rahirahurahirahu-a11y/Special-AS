// LOADER

window.onload = () => {

  gsap.to("#loader",{
    opacity:0,
    duration:2,
    delay:2,
    onComplete:()=>{
      document.getElementById("loader").style.display="none";
    }
  });

};

// CURSOR GLOW

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

});

// MUSIC

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click",()=>{

  if(music.paused){
    music.play();
    musicBtn.innerHTML = "🎶";
  }else{
    music.pause();
    musicBtn.innerHTML = "🎵";
  }

});

// HERO → PASSWORD

document.getElementById("beginBtn").addEventListener("click",()=>{

  document.querySelector(".hero").style.display="none";

  document.querySelector(".password-section").style.display="flex";

});

// PASSWORD

document.getElementById("unlockBtn").addEventListener("click",()=>{

  const pass = document.getElementById("passwordInput").value;

  if(pass === "Jas-2705"){

    document.querySelector(".password-section").style.display="none";

    document.querySelector(".question-section").style.display="flex";

    createHearts();

  }else{

    document.getElementById("wrongPass").innerHTML =
    "Wrong Password 💔";

    gsap.from(".password-card",{
      x:-20,
      duration:0.1,
      repeat:5,
      yoyo:true
    });

  }

});

// YES BUTTON

document.getElementById("yesBtn").addEventListener("click",()=>{

  document.querySelector(".question-section").style.display="none";

  document.querySelector(".timeline-section").style.display="flex";

  setTimeout(()=>{
    document.querySelector(".gallery-section").style.display="flex";
  },3000);

  setTimeout(()=>{
    document.querySelector(".nickname-section").style.display="flex";
  },6000);

  setTimeout(()=>{
    document.querySelector(".reason-section").style.display="flex";
  },9000);

setTimeout(()=>{
  document.querySelector(".timer-section").style.display="flex";
},10500);

  setTimeout(()=>{
    document.querySelector(".letter-section").style.display="flex";
    typeWriter();
  },12000);

  setTimeout(()=>{
    document.querySelector(".final-section").style.display="flex";
  },15000);

});

// NO BUTTON

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

  noBtn.style.position = "absolute";

  noBtn.style.left = Math.random()*80 + "%";

  noBtn.style.top = Math.random()*80 + "%";

});

// HEARTS

function createHearts(){

  for(let i=0;i<25;i++){

    const heart = document.createElement("div");

    heart.innerHTML = "💖";

    heart.style.position = "fixed";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.top = "100vh";
    heart.style.fontSize = Math.random()*30 + 20 + "px";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    gsap.to(heart,{
      y:-window.innerHeight-200,
      opacity:0,
      duration:10,
      delay:Math.random()*2,
      onComplete:()=>{
        heart.remove();
      }
    });

  }

}

// TYPEWRITER

const message = `
You genuinely became one of the most beautiful parts of my life.
Talking to you feels peaceful.
Your smile changes my mood instantly.
And no matter what happens,
you will always remain special to me.
`;

let i = 0;

function typeWriter(){

  if(i < message.length){

    document.getElementById("typewriter").innerHTML +=
    message.charAt(i);

    i++;

    setTimeout(typeWriter,40);

  }

}

// THREE JS STARS

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth/window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({
  canvas:document.getElementById("bg"),
  alpha:true
});

renderer.setSize(window.innerWidth,window.innerHeight);

camera.position.z = 5;

const starsGeometry = new THREE.BufferGeometry();

const starsCount = 3000;

const posArray = new Float32Array(starsCount * 3);

for(let i=0;i<starsCount * 3;i++){

  posArray[i] = (Math.random()-0.5) * 20;

}

starsGeometry.setAttribute(
  'position',
  new THREE.BufferAttribute(posArray,3)
);

const starsMaterial = new THREE.PointsMaterial({
  size:0.02
});

const starsMesh = new THREE.Points(
  starsGeometry,
  starsMaterial
);

scene.add(starsMesh);

function animate(){

  requestAnimationFrame(animate);

  starsMesh.rotation.y += 0.0005;

  renderer.render(scene,camera);

}

animate();

window.addEventListener("resize",()=>{

  renderer.setSize(window.innerWidth,window.innerHeight);

  camera.aspect =
  window.innerWidth/window.innerHeight;

  camera.updateProjectionMatrix();

});

// FINAL BUTTON

document.getElementById("finalBtn").addEventListener("click",()=>{

  alert("Will You Stay With Me Forever? ❤️");

});
// LOVE TIMER

const loveDate = new Date("2026-05-07 00:00:00").getTime();

setInterval(()=>{

  const now = new Date().getTime();

  const distance = now - loveDate;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));

  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24))
    / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60))
    / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60))
    / 1000
  );

  document.getElementById("days").innerHTML = days;

  document.getElementById("hours").innerHTML = hours;

  document.getElementById("minutes").innerHTML = minutes;

  document.getElementById("seconds").innerHTML = seconds;

},1000);