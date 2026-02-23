// Smooth scroll for nav links
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Simple fade-in on scroll
const sections = document.querySelectorAll("section");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });
};

// Initial styles for animation
sections.forEach((section) => {
  section.style.opacity = 0;
  section.style.transform = "translateY(40px)";
  section.style.transition = "all 0.6s ease";
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Floating WhatsApp pulse (subtle)
const whatsappBtn = document.querySelector(".whatsapp-float");

setInterval(() => {
  whatsappBtn.style.transform = "scale(1.1)";
  setTimeout(() => {
    whatsappBtn.style.transform = "scale(1)";
  }, 300);
}, 3000);

// Video click play/pause
document.querySelectorAll(".video-card").forEach((card) => {
  const video = card.querySelector("video");
  const overlay = card.querySelector(".play-overlay");

  card.addEventListener("click", () => {
    if (video.paused) {
      video.play();
      overlay.style.display = "none";
    } else {
      video.pause();
      overlay.style.display = "flex";
    }
  });
});
