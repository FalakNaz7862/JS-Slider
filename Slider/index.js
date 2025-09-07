var slides = document.querySelectorAll(".slides");
var btns = document.querySelectorAll(".btn");
var currentSlide = 1;


// JavaScript Slides Manual Navigation //

var manualNav = function(manual){
  slides.forEach((slide) => {
    slide.classList.remove('active');

    btns.forEach((btn) => {
      btn.classList.remove('active');
    });
  });
    slides[manual].classList.add("active");
    btns[manual].classList.add("active");

}

btns.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    manualNav(i);
    currentSlide = i;
  });
});

 // JavaScript for Image Slider Autoplay Navigation //

 var repeat = function(activeClass){
  var active = document.getElementsByClassName('active')
  var i = 1;

  var repeater = () => {
   setTimeout(function(){
    [...active].forEach((activeSlide) =>{
      activeSlides.classList.remove('active')
    } )
    slides[i].classList.add('active');
    btns[i].classList.add('active');
    i++;

    if(slides.length == i){
      i = 0;
    }
    if(i >= slides.length){
      return;
    }
    repeater();
    
   }, 1000);
  }
  repeater();
 }
 repeat();