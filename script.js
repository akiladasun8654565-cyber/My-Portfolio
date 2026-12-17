const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
document.getElementById("year").textContent = new Date().getFullYear();
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => observer.observe(section));


// Reveal the name one character at a time.
const animatedName = document.querySelector(".typewriter-name");
if (animatedName) {
  const fullName = animatedName.dataset.text || "Akila Dasun.";
  animatedName.textContent = "";
  [...fullName].forEach((character, index) => {
    const letter = document.createElement("span");
    letter.className = "name-letter";
    letter.style.setProperty("--letter-delay", `${index * 0.11}s`);
    letter.textContent = character === " " ? "\u00a0" : character;
    letter.setAttribute("aria-hidden", "true");
    animatedName.appendChild(letter);
  });
}

// The contact form prepares an email in the visitor's default mail app.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const senderName = String(formData.get("name")).trim();
    const senderEmail = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();
    const subject = encodeURIComponent(`Portfolio message from ${senderName}`);
    const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
    window.location.href = `mailto:akiladasun8654565@gamil.com?subject=${subject}&body=${body}`;
  });
}
