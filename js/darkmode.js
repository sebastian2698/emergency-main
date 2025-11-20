const html = document.querySelector("html");
const btn = document.querySelector("#toggle");

if (localStorage.getItem("darkmode")) {
  html.classList.toggle("light");
  btn.textContent = "☀️";
}

function toggleTheme() {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    btn.textContent = "🌙";
    localStorage.setItem("darkmode", true);
  } else {
    btn.textContent = "☀️";
    localStorage.setItem("darkmode", false);
  }
}

btn.addEventListener("click", toggleTheme);
