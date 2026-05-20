const images = [
  "assets/image/bg1.jpg",
  "assets/image/bg2.jpg",
  "assets/image/bg3.jpg",
  "assets/image/bg4.jpg"
];

let currentIndex = 0;

const bgBack = document.querySelector(".bg-back");
const bgFront = document.querySelector(".bg-front");


bgBack.style.backgroundImage = `url('${images[0]}')`;
bgFront.style.opacity = "0";
bgFront.style.transition = "opacity 1s ease";

function changeBackground() {
  const nextIndex = (currentIndex + 1) % images.length;


  bgFront.style.backgroundImage = `url('${images[nextIndex]}')`;
  bgFront.style.opacity = "1"; 

  setTimeout(() => {
 
    bgBack.style.backgroundImage = `url('${images[nextIndex]}')`;

    
    bgFront.style.transition = "none";
    bgFront.style.opacity = "0";

    setTimeout(() => {
      bgFront.style.transition = "opacity 1s ease";
    }, 50);

    currentIndex = nextIndex;
  }, 1000);
}

setInterval(changeBackground, 3000);


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = menuToggle.querySelector("i");
  if (navLinks.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-times");
  } else {
    icon.classList.replace("fa-times", "fa-bars");
  }
});