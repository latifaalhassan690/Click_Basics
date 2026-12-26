const nameInput = document.getElementById("nameInput");
const sayHelloBtn = document.getElementById("sayHelloBtn");
const resultMsg = document.getElementById("resultMsg");
const startBtn = document.getElementById("startBtn");

sayHelloBtn.onclick = () => {
  const name = nameInput.value.trim();
  if (name == "") {
    resultMsg.textContent = "please write your name";
    startBtn.textContent = "Start";

  } else {
    resultMsg.textContent = "Hello ," + name;
    startBtn.textContent = "After_clicking+three_times";

  }
};


