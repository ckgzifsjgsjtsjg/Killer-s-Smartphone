const clock = document.querySelector("#clock");
const date = document.querySelector("#date");
const statusTime = document.querySelector("#status-time");
const emergencyDialog = document.querySelector("#emergency-dialog");
const callDialog = document.querySelector("#call-dialog");
const callTitle = document.querySelector("#call-title");
const callMessage = document.querySelector("#call-message");

function updateClock() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("ru-RU", { hour: "2-digit", minute: "2-digit" }).format(now);
  clock.textContent = time;
  statusTime.textContent = time;
  date.textContent = new Intl.DateTimeFormat("ru-RU", {
    weekday: "long", day: "numeric", month: "long"
  }).format(now);
}

document.querySelector("#emergency-open").addEventListener("click", () => {
  emergencyDialog.showModal();
});

document.querySelectorAll("[data-number]").forEach((button) => {
  button.addEventListener("click", () => {
    const number = button.dataset.number;
    emergencyDialog.close();
    callTitle.textContent = `Вызов ${number}`;
    callMessage.textContent = "Соединение не установлено. Это только демонстрация интерфейса внутри игры.";
    callDialog.showModal();
  });
});

updateClock();
setInterval(updateClock, 1000);