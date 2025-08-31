const header = document.querySelector(".header-img");
setInterval(animation, 5000);
function animation() {
  header.classList.toggle("header-animation");
}

window.addEventListener("load", ali());
function ali() {
  const perloader = document.querySelector(".preloader");
  perloader.classList.add("hidePreloader");
}
