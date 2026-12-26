const minusBtn =document.getElementById("minusBtn");
const ResetBtn =document.getElementById("ResetBtn");
const addBtn =document.getElementById("addBtn");
const countBtn =document.getElementById("countBtn");
const startBtn =document.getElementById("startBtn");




let count=0;
addBtn.onclick = () => {
    count ++;
countBtn.textContent=count;

};
minusBtn.onclick = () => {
    count --;
countBtn.textContent=count;
};

ResetBtn.onclick = () => {

    count=0;

    countBtn.textContent=0;

};

startBtn.onclick = () => {
        
    startBtn.textContent ="After_clicking+three_times";

};



