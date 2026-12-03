const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  // Replace this with the email address where you want to receive messages.
  const recipient = "YOUR_EMAIL@example.com";
  const name = document.getElementById("name").value.trim();
  const sender = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (recipient === "YOUR_EMAIL@example.com") {
    document.getElementById("formFeedback").textContent =
      "Before publishing, replace YOUR_EMAIL@example.com in script.js with your email address.";
    return;
  }

  const subject = encodeURIComponent(`Portfolio message from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${sender})\n\n${message}`);
  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
