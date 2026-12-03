const themeBtn = document.getElementById("themeBtn");
const saved = localStorage.getItem("yuta-theme");
if (saved === "light") document.body.classList.add("light");

function updateIcon(){
  themeBtn.textContent = document.body.classList.contains("light") ? "☀" : "☾";
}
updateIcon();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("yuta-theme", document.body.classList.contains("light") ? "light" : "dark");
  updateIcon();
});

document.getElementById("year").textContent = new Date().getFullYear();

// Небольшая анимация появления секций при прокрутке.
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});

document.querySelectorAll(".section").forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(22px)";
  section.style.transition = "opacity .7s ease, transform .7s ease";
  observer.observe(section);
});
