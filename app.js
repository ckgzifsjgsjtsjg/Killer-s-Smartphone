const clock = document.querySelector("#clock");
const date = document.querySelector("#date");
const statusTime = document.querySelector("#status-time");
const emergencyDialog = document.querySelector("#emergency-dialog");
const callDialog = document.querySelector("#call-dialog");
const callTitle = document.querySelector("#call-title");
const callMessage = document.querySelector("#call-message");
const menu = document.querySelector("#main-menu");
const phone = document.querySelector("#story-phone");
const languageDialog = document.querySelector("#language-dialog");
const creditsDialog = document.querySelector("#credits-dialog");
const cluesDialog = document.querySelector("#clues-dialog");
const passcodeDialog = document.querySelector("#passcode-dialog");
const cluesList = document.querySelector("#clues-list");
const passcodeInput = document.querySelector("#passcode-input");
const passcodeFeedback = document.querySelector("#passcode-feedback");
const collectedClues = new Set();
let currentService = "";

let language = "en";
const translations = {
  en: {
    play:"PLAY STORY", language:"LANGUAGE", credits:"CREDITS",
    unknown:"UNKNOWN DEVICE", locked:"PHONE LOCKED",
    hint:"A password is required to access this device",
    emergency:"EMERGENCY CALL", caption:"Find the truth. Before it's too late.",
    dialogTitle:"Emergency call", dialogCopy:"Choose a number for the in-game simulation.",
    number112:"Universal emergency number", number911:"Emergency number",
    disclaimer:"This is a fictional game scene. No real call will be placed.",
    languageTitle:"Select language", creditsTitle:"Credits",
    creditsText:"Killer's Smartphone: Find And Stop!<br><br>Concept, story and development: Indie project<br>Built with HTML, CSS and JavaScript.",
    back:"BACK", callEnd:"End call",
    dispatcher:"Emergency operator", chooseService:"Which service do you need?", police:"Police", fire:"Fire service", medical:"Medical help", foundPhone:"I found an unknown phone", worryingMessage:"I received a worrying message", unsure:"I am not sure what happened", serviceSelected:"Your request has been recorded in this game simulation. The operator will guide the next step.", policeDetail:"You found an unknown device and want the situation checked", fireDetail:"There is a possible fire or smoke report", medicalDetail:"Someone may need medical assistance", finish:"Understood. Stay in a safe place. This fictional call is now ending.", cluesButton:"CLUES", passcodeButton:"ENTER CODE", cluesTitle:"Clue journal", cluesIntro:"Collected hints may help reconstruct the passcode.", noClues:"No clues yet. Talk to the emergency operators.", cluePolice:"A note in the report mentions that the owner repeatedly marked the number 17.", clueFire:"A photo from the apartment shows a calendar page for October.", clueMedical:"A personal note says: first write the day, then the month.", clueAdded:"New clue added to your journal.", passcodeTitle:"Enter passcode", passcodeHint:"Four digits. Look for hints in your clues.", passcodeSubmit:"UNLOCK", wrongCode:"Incorrect code. Review the clues and try again.", successTitle:"DEVICE UNLOCKED", successHint:"You accessed the phone. The investigation begins.",
  },
  ru: {
    play:"ИГРАТЬ", language:"ЯЗЫК", credits:"АВТОРЫ",
    unknown:"НЕИЗВЕСТНОЕ УСТРОЙСТВО", locked:"ТЕЛЕФОН ЗАБЛОКИРОВАН",
    hint:"Для доступа требуется пароль", emergency:"ЭКСТРЕННЫЙ ВЫЗОВ",
    caption:"Найди правду. Пока не стало слишком поздно.",
    dialogTitle:"Экстренный вызов", dialogCopy:"Выбери номер для игровой симуляции.",
    number112:"Единый номер экстренных служб", number911:"Экстренный номер",
    disclaimer:"Это вымышленная игровая сцена. Реальный звонок не совершается.",
    languageTitle:"Выбери язык", creditsTitle:"Авторы",
    creditsText:"Killer's Smartphone: Find And Stop!<br><br>Идея, сюжет и разработка: независимый проект<br>Создано на HTML, CSS и JavaScript.",
    back:"НАЗАД", callEnd:"Завершить",
    dispatcher:"Оператор экстренной службы", chooseService:"Какая помощь тебе нужна?", police:"Полиция", fire:"Пожарная служба", medical:"Медицинская помощь", foundPhone:"Я нашёл неизвестный телефон", worryingMessage:"Я получил тревожное сообщение", unsure:"Я не уверен, что произошло", serviceSelected:"Запрос зарегистрирован в игровой симуляции. Оператор подскажет следующий шаг.", policeDetail:"Ты нашёл неизвестное устройство и просишь проверить ситуацию", fireDetail:"Поступило сообщение о возможном пожаре или дыме", medicalDetail:"Возможно, кому-то нужна медицинская помощь", finish:"Понятно. Оставайся в безопасном месте. Игровой вызов завершён.", cluesButton:"УЛИКИ", passcodeButton:"ВВЕСТИ КОД", cluesTitle:"Журнал улик", cluesIntro:"Собранные подсказки помогут восстановить пароль.", noClues:"Пока нет улик. Поговори с операторами экстренных служб.", cluePolice:"В протоколе есть заметка: владелец постоянно выделял число 17.", clueFire:"На фотографии из квартиры видна страница календаря за октябрь.", clueMedical:"В личной заметке сказано: сначала записывай день, затем месяц.", clueAdded:"Новая улика добавлена в журнал.", passcodeTitle:"Введите пароль", passcodeHint:"Четыре цифры. Ищите подсказки среди улик.", passcodeSubmit:"РАЗБЛОКИРОВАТЬ", wrongCode:"Неверный код. Пересмотрите улики и попробуйте снова.", successTitle:"ТЕЛЕФОН РАЗБЛОКИРОВАН", successHint:"Доступ получен. Расследование начинается.",
  }
};

function applyLanguage() {
  const t = translations[language];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t[el.dataset.i18n];
  });
  document.querySelector(".eyebrow").textContent = t.unknown;
  document.querySelector(".locked-title").textContent = t.locked;
  document.querySelector(".locked-hint").textContent = t.hint;
  document.querySelector("#emergency-open").textContent = t.emergency;
  document.querySelector(".outside-caption").textContent = t.caption;
  document.querySelector("#dialog-title").textContent = t.dialogTitle;
  document.querySelector(".modal-copy").textContent = t.dialogCopy;
  document.querySelectorAll(".number-button span")[0].textContent = t.number112;
  document.querySelectorAll(".number-button span")[1].textContent = t.number911;
  document.querySelectorAll(".disclaimer")[0].textContent = t.disclaimer;
  document.querySelector("#language-title").textContent = t.languageTitle;
  document.querySelector("#credits-title").textContent = t.creditsTitle;
  document.querySelector("#credits-copy").innerHTML = t.creditsText;
  document.querySelectorAll("[data-back]").forEach(el => el.textContent = t.back);
  document.querySelector("#call-end").textContent = t.callEnd;
  document.querySelector("#clues-open").textContent = t.cluesButton;
  document.querySelector("#passcode-open").textContent = t.passcodeButton;
  document.querySelector("#clues-title").textContent = t.cluesTitle;
  document.querySelector("#clues-intro").textContent = t.cluesIntro;
  document.querySelector("#passcode-title").textContent = t.passcodeTitle;
  document.querySelector("#passcode-hint").textContent = t.passcodeHint;
  document.querySelector("#passcode-submit").textContent = t.passcodeSubmit;
}

function updateClock() {
  const now = new Date();
  const time = new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en-GB", { hour:"2-digit", minute:"2-digit" }).format(now);
  clock.textContent = time;
  statusTime.textContent = time;
  date.textContent = new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en-GB", {
    weekday:"long", day:"numeric", month:"long"
  }).format(now);
}

document.querySelector("#play-story").addEventListener("click", () => {
  menu.hidden = true;
  phone.hidden = false;
  phone.classList.add("phone-zoom-start");
  updateClock();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => phone.classList.add("phone-zoom-active"));
  });
});
document.querySelector("#open-language").addEventListener("click", () => languageDialog.showModal());
document.querySelector("#open-credits").addEventListener("click", () => creditsDialog.showModal());
document.querySelectorAll("[data-language]").forEach(button => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    applyLanguage();
    updateClock();
    languageDialog.close();
  });
});
document.querySelectorAll("[data-back]").forEach(button => {
  button.addEventListener("click", () => button.closest("dialog").close());
});
document.querySelector("#emergency-open").addEventListener("click", () => emergencyDialog.showModal());

const callOptions = document.querySelector("#call-options");
function showCallChoices(items) {
  callOptions.replaceChildren();
  items.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "number-button call-choice";
    button.textContent = translations[language][item.label];
    button.addEventListener("click", item.action);
    callOptions.append(button);
  });
}
function endGameCall() {
  callMessage.textContent = translations[language].finish;
  callOptions.replaceChildren();
  callTitle.textContent = translations[language].dispatcher;
}
document.querySelectorAll("[data-number]").forEach(button => {
  button.addEventListener("click", () => {
    const number = button.dataset.number;
    emergencyDialog.close();
    callTitle.textContent = (language === "ru" ? "Оператор · " : "Operator · ") + number;
    callMessage.textContent = translations[language].chooseService;
    callDialog.showModal();
    showCallChoices([
      {label:"police",action:() => chooseSituation("policeDetail","police")},
      {label:"fire",action:() => chooseSituation("fireDetail","fire")},
      {label:"medical",action:() => chooseSituation("medicalDetail","medical")}
    ]);
  });
});
function chooseSituation(detailKey, serviceKey) {
  currentService = serviceKey;
  callMessage.textContent = translations[language][detailKey];
  showCallChoices([
    {label:"foundPhone",action:() => finishCallStep("foundPhone")},
    {label:"worryingMessage",action:() => finishCallStep("worryingMessage")},
    {label:"unsure",action:() => finishCallStep("unsure")}
  ]);
}
function finishCallStep(choiceKey) {
  const clueKey = "clue" + currentService.charAt(0).toUpperCase() + currentService.slice(1);
  collectedClues.add(clueKey);
  updateClues();
  callMessage.textContent = translations[language][choiceKey] + ". " + translations[language].serviceSelected + " " + translations[language].clueAdded;
  showCallChoices([{label:"finish",action:endGameCall}]);
}
document.querySelector("#call-end").addEventListener("click", () => callOptions.replaceChildren());


function updateClues() {
  cluesList.replaceChildren();
  const keys = ["cluePolice","clueFire","clueMedical"].filter(key => collectedClues.has(key));
  if (!keys.length) {
    const empty = document.createElement("p");
    empty.className = "empty-clues";
    empty.textContent = translations[language].noClues;
    cluesList.append(empty);
    return;
  }
  keys.forEach((key,index) => {
    const card = document.createElement("div");
    card.className = "clue-card";
    const label = document.createElement("strong");
    label.textContent = (language === "ru" ? "УЛИКА " : "CLUE ") + (index + 1);
    const copy = document.createElement("p");
    copy.textContent = translations[language][key];
    card.append(label,copy);
    cluesList.append(card);
  });
}
document.querySelector("#clues-open").addEventListener("click", () => {
  updateClues();
  cluesDialog.showModal();
});
document.querySelector("#passcode-open").addEventListener("click", () => {
  passcodeFeedback.textContent = "";
  passcodeInput.value = "";
  passcodeDialog.showModal();
  passcodeInput.focus();
});
document.querySelector("[data-close-passcode]").addEventListener("click", () => passcodeDialog.close());
document.querySelector("#passcode-form").addEventListener("submit", event => {
  event.preventDefault();
  if (passcodeInput.value === "1710") {
    passcodeDialog.close();
    document.querySelector(".locked-title").textContent = translations[language].successTitle;
    document.querySelector(".locked-hint").textContent = translations[language].successHint;
    document.querySelector("#passcode-open").hidden = true;
    document.querySelector("#clues-open").hidden = true;
    document.querySelector("#emergency-open").hidden = true;
  } else {
    passcodeFeedback.textContent = translations[language].wrongCode;
    passcodeInput.select();
  }
});

applyLanguage();
updateClock();
setInterval(updateClock, 1000);
