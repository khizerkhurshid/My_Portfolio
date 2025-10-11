// ====== EmailJS Initialization ======


// ====== Typing Animation ======
const typingText = document.querySelector(".typing");
const textArray = ["Muhammad Hannan Hafeez", "Full Stack Developer", "Software Engineer"];
let textIndex = 0, charIndex = 0, currentText = "", typingSpeed = 120;

function type() {
  if (charIndex < textArray[textIndex].length) {
    currentText += textArray[textIndex].charAt(charIndex);
    typingText.textContent = currentText;
    charIndex++;
    setTimeout(type, typingSpeed);
  } else setTimeout(erase, 1500);
}

function erase() {
  if (charIndex > 0) {
    currentText = currentText.slice(0, -1);
    typingText.textContent = currentText;
    charIndex--;
    setTimeout(erase, 60);
  } else {
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(type, 400);
  }
}

document.addEventListener("DOMContentLoaded", () => setTimeout(type, 500));

// ====== Theme Toggle ======
const themeToggle = document.querySelector(".theme-toggle");
const themeText = document.querySelector(".theme-text");
const body = document.body;

function setTheme(theme) {
  body.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  if (themeText) themeText.textContent = theme === "dark" ? "Dark" : "Light";
}

themeToggle?.addEventListener("click", () => {
  const newTheme = body.dataset.theme === "dark" ? "light" : "dark";
  setTheme(newTheme);
});

document.addEventListener("DOMContentLoaded", () => setTheme(localStorage.getItem("theme") || "light"));

// ====== Scroll Progress Bar ======
const progressBar = document.getElementById("progress-bar");
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  if (progressBar) progressBar.style.width = `${scrollPercent}%`;
});

// ====== Reveal Sections on Scroll ======
const sections = document.querySelectorAll("section");
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
sections.forEach(section => observer.observe(section));

// ====== Back to Top Button ======
const backToTop = document.querySelector(".back-to-top");
window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("show", window.scrollY > 500);
});
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));


// ------------------- Web3Forms Contact Form Handler -------------------
// ------------------- Web3Forms Contact Form with Button Loader -------------------
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const spinner = document.getElementById("spinner");
  const btnText = document.getElementById("btnText");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Show loader inside button
    submitBtn.classList.add("loading");
    btnText.textContent = "Sending...";
    spinner.style.display = "inline-block";

    const formData = new FormData(form);
    formData.append("access_key", "9e27be24-4d33-4a38-8f43-325e4c25fc87"); // Replace this with your actual key

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const result = await response.json();

      if (result.success) {
        alert("✅ Your message has been sent successfully!");
        form.reset();
      } else {
        alert("❌ Something went wrong. Please try again later.");
      }
    } catch (error) {
      alert("⚠️ Network error. Please check your connection.");
    } finally {
      // Hide loader and reset button
      submitBtn.classList.remove("loading");
      btnText.textContent = "Send Message";
      spinner.style.display = "none";
    }
  });
});


