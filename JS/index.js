// =========================
// THEME TOGGLE
// =========================
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');
const themeText = themeToggle.querySelector('.theme-text');

const savedTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', savedTheme);
updateThemeButton(savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeButton(currentTheme);
});

function updateThemeButton(theme) {
  themeIcon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
  themeText.textContent = theme === 'light' ? 'Light' : 'Dark';
}

// =========================
// SECTION SCROLL ANIMATION
// =========================
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
sections.forEach(section => observer.observe(section));

// =========================
// BACK TO TOP BUTTON + PROGRESS BAR
// =========================
const backToTopBtn = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }

  let scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  let scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let progress = (scrollTop / scrollHeight) * 100;
  document.getElementById('progress-bar').style.width = progress + "%";
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================
// SMOOTH SCROLL FOR NAV
// =========================
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    window.scrollTo({
      top: targetSection.offsetTop - 70,
      behavior: 'smooth'
    });
  });
});


const typingElement = document.querySelector(".typing");
const phrases = ["Muhammad Hannan Hafeez", "Software Engineer", "Full Stack Developer"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingElement.textContent = currentPhrase.substring(0, charIndex);

  // When typing completes
  if (!isDeleting && charIndex === currentPhrase.length) {
    isDeleting = true;
    setTimeout(typeEffect, phraseIndex === 0 ? 2500 : 1500); // Pause at full text
    return;
  }

  // When deleting completes
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length; // Next phrase
  }

  setTimeout(typeEffect, isDeleting ? 80 : 120);
}

typeEffect();



// =========================
// PROJECT CARD TILT EFFECT
// =========================
const cards = document.querySelectorAll(".project-card-inner");
cards.forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `rotateX(${-y / 20}deg) rotateY(${x / 20}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
  });
});

// =========================
// CONTACT FORM WITH EMAILJS
// =========================
(function() {
  emailjs.init("9vbOhyCu59m-E4vE4"); // ⚠️ Replace with your actual EmailJS Public Key
})();

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(e) {
  e.preventDefault();

  emailjs.sendForm("service_i027aga", "template_3cdzuug", this)
    .then(() => {
      alert("✅ Message sent successfully!");
      contactForm.reset();
    }, (err) => {
      alert("❌ Failed to send message: " + JSON.stringify(err));
    });
});
