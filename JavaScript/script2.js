const togleBtn = document.getElementById('togleBtn');
const colorBlue = document.getElementById('colorBlue');
const ExerciseBtn = document.getElementById('ExerciseBtn');
const colorText = document.getElementById('colorText');
const colorB = document.getElementById('colorB');
const modeTitle = document.getElementById('modeTitle');
const modeIcon = document.getElementById('modeIcon');
const btnText = document.getElementById('btnText');
const startBtn = document.getElementById('startBtn');
const startText = document.getElementById('startText');

let isDark = false;

togleBtn.onclick = () => {
  isDark = !isDark;
  document.body.classList.toggle("dark");

  if (isDark) {
    modeTitle.textContent = "Dark Mode";
    btnText.textContent = "Light Mode";
    modeIcon.className = "fa-regular fa-sun";

    colorBlue.style.backgroundColor = "#02112c";
    colorB.style.backgroundColor = "#0578b7";
    colorText.style.color = "#ffffff";
    colorB.style.color = "#ffffff";
    startBtn.style.color = "#ffffff";
  } else {
    modeTitle.textContent = "Light Mode";
    btnText.textContent = "Dark Mode";
    modeIcon.className = "fa-regular fa-moon";

    colorBlue.style.backgroundColor = "#f4fbff";
    colorB.style.backgroundColor = "#ffffff";

    colorText.style.color = "#02112c";
    colorB.style.color = "#02112c";
    startBtn.style.color = "#000000";
  }
};

startBtn.onclick('click', () => {
    startText.textContent = 'After_clicking_Show';
  });
