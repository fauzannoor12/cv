// script.js

/* OPEN IMAGE */
function openImage(src){

  document.getElementById("imgModal")
  .style.display = "block";

  document.getElementById("modalImage")
  .src = src;
}

/* CLOSE IMAGE */
function closeModal(){

  document.getElementById("imgModal")
  .style.display = "none";
}

/* FADE IN ANIMATION */
const fadeElements =
document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {

  fadeElements.forEach(el => {

    const position =
    el.getBoundingClientRect().top;

    const screenPosition =
    window.innerHeight / 1.2;

    if(position < screenPosition){
      el.classList.add('show');
    }

  });

});

/* SHOW FIRST LOAD */
window.addEventListener('load', () => {

  fadeElements.forEach(el => {

    el.classList.add('show');

  });

});