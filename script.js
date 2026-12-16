const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#nav-links");
const sessionButton = document.querySelector("#start-session");
const timer = document.querySelector(".timer");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
});

navigation.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

let timerId;
let seconds = 25 * 60;

sessionButton.addEventListener("click", () => {
  if (timerId) return;

  sessionButton.textContent = "Session started";
  timerId = window.setInterval(() => {
    seconds -= 1;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    timer.textContent = `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;

    if (seconds === 0) {
      window.clearInterval(timerId);
      timerId = null;
      sessionButton.textContent = "Start session";
    }
  }, 1000);
});

document.getElementById("year").textContent = new Date().getFullYear();
