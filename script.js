const words = ["Freelancer", "Designer", "Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
function typeEffect() {
    const typingElement = document.getElementById("typing");
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typingElement.innerText = currentWord.substring(0, charIndex--);
    } else {
        typingElement.innerText = currentWord.substring(0, charIndex++);
    }
    let speed = 300;
    if (!isDeleting && charIndex === currentWord.length) {
        speed = 200; // pause setelah selesai ngetik
        isDeleting = true;
    } 
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500; // pause sebelum kata baru
    }
    setTimeout(typeEffect, speed);
}
typeEffect();
document.addEventListener("DOMContentLoaded", function () {
  let index = 0;
  const slides = document.getElementById("slides");
  const cards = document.querySelectorAll(".testimonial");
  const totalCards = cards.length;
  const visibleCards = 3;
  const totalSlides = totalCards - visibleCards + 1;
  const dotsContainer = document.getElementById("dots");
  // bikin dots
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("span");
    dot.classList.add("dot");

    dot.addEventListener("click", () => {
      index = i;
      updateSlider();
    });
    dotsContainer.appendChild(dot);
  }
  const dots = document.querySelectorAll("#dots span");
  function updateDots() {
    dots.forEach(dot => dot.classList.remove("active"));
    if (dots[index]) dots[index].classList.add("active");
  }
  function getCardWidth() {
    return cards[0].offsetWidth + 30; // gap
  }
  function updateSlider() {
    slides.style.transform =
      `translateX(-${index * getCardWidth()}px)`;
    updateDots();
  }
  function autoSlide() {
    index++;
    if (index >= totalSlides) {
      index = 0;
    }
    updateSlider();
  }
  setInterval(autoSlide, 2000);
  updateSlider();

});

// chatgpt javascript 