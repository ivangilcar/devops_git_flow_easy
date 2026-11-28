console.log("JS is connected! 🚀");

const toggleButton = document.getElementById("theme-toggle");

toggleButton.addEventListener("click", () => {
  const isDark = document.body.getAttribute("data-theme") === "dark";

  if (isDark) {
    document.body.removeAttribute("data-theme");
    toggleButton.textContent = "🌙 Dark mode";
  } else {
    document.body.setAttribute("data-theme", "dark");
    toggleButton.textContent = "☀️ Light mode";
  }
});
