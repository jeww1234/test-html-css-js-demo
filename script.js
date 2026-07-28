document.querySelectorAll(".buttons button").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert(`You clicked: ${btn.textContent}`);
  });
});

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});
