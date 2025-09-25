// Image Slider
let slideIndex = 0;
const slides = document.querySelectorAll(".slides img");

function showSlides() {
  slides.forEach((slide, index) => {
    slide.classList.remove("active");
    if (index === slideIndex) {
      slide.classList.add("active");
    }
  });
  slideIndex = (slideIndex + 1) % slides.length;
}

setInterval(showSlides, 3000); // change every 3 seconds

// Contact Form Validation
const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("formMessage");

    if (!name || !email || !message) {
      formMessage.style.color = "red";
      formMessage.textContent = "All fields are required!";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formMessage.style.color = "red";
      formMessage.textContent = "Please enter a valid email!";
      return;
    }

    formMessage.style.color = "green";
    formMessage.textContent = "Message sent successfully!";
    form.reset();
  });
}
