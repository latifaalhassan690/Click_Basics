const passwordBtn = document.getElementById('passwordBtn');
const ShowBtn = document.getElementById('ShowBtn');
const changeBtn = document.getElementById('changeBtn');
const startBtn = document.getElementById('startBtn');

let isPasswor = false;

ShowBtn.onclick = () => {
  isPasswor = !isPasswor;

  if (isPasswor) {
    passwordBtn.type = 'text';
    ShowBtn.innerHTML = `<span><li class="fa-regular fa-eye-slash"></li>hide</span>`;
    startBtn.textContent ="After_clicking_Show";

    
  } else {
    passwordBtn.type = 'password';
    ShowBtn.innerHTML = `<span><li class="fa-regular fa-eye"></li>hide</span>`;
    startBtn.textContent ="Start";
  }
};

