const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
let currentIndex = 0;
let interval;

// Function to show a slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

// Auto-play function
function startCarousel() {
  interval = setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }, 3000); // every 3 seconds
}

// Pause carousel
function pauseCarousel() {
  clearInterval(interval);
}

// Resume carousel
function resumeCarousel() {
  startCarousel();
}

// Initialize
showSlide(currentIndex);
startCarousel();

// Pause on hover
const carouselContainer = document.querySelector(".carousel-container");
carouselContainer.addEventListener("mouseenter", pauseCarousel);
carouselContainer.addEventListener("mouseleave", resumeCarousel);

// Optional: Click dots to navigate
dots.forEach((dot, idx) => {
  dot.addEventListener("click", () => {
    currentIndex = idx;
    showSlide(currentIndex);
  });
});
