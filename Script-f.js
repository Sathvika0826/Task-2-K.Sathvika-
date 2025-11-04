// using YOUR image names
const images = [
  "Kushi-Poster.jpeg",
  "ArjunReddy-Poster.jpeg",
  "DearComrade.jpeg",
  "PelliChoopulu.jpeg"
];

let index = 0;
const sliderImg = document.getElementById("slider");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateImage(){
  sliderImg.style.opacity = 0;
  setTimeout(()=>{
    sliderImg.src = images[index];
    sliderImg.style.opacity = 1;
  },300);
}

prevBtn.addEventListener("click",()=>{
  index = (index - 1 + images.length) % images.length;
  updateImage();
});

nextBtn.addEventListener("click",()=>{
  index = (index + 1) % images.length;
  updateImage();
});
