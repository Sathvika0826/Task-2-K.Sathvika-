const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", ()=>{
  const isShown = menu.classList.toggle("show");
  burger.setAttribute("aria-expanded", isShown ? "true" : "false");
});

// close menu when clicking outside (mobile)
document.addEventListener("click", (e)=>{
  if(!menu.contains(e.target) && !burger.contains(e.target)) {
    menu.classList.remove("show");
    burger.setAttribute("aria-expanded", "false");
  }
});
