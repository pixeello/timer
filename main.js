
let startButton = document.getElementById("start");
let resetButton = document.getElementById("reset");
let resetTotalButton = document.getElementById("reset-total");

let timerLabel = document.getElementById("timer");
let totalTimerLabel = document.getElementById("total-time");



function renderTimer(target, time){

    let seconds = String(Math.floor((time / 1000) % 60)).padStart(2, '0');
    let minutes = String(Math.floor((time / 1000 / 60) % 60)).padStart(2, '0');
    let hours = String(Math.floor((time / 1000 / 60 / 60) % 24)).padStart(2, '0');
    target.textContent = `${hours}:${minutes}:${seconds}`;
}











let started = false;
let start;
let current;
let timePassed;
let totalTimePassed = 0;


startButton.addEventListener("click", () => {
    if(!started){
        started = true;
        start = new Date;
    }
});


resetButton.addEventListener("click", () => {
    if(started){
        started = false;
        totalTimePassed += timePassed;
        timePassed = 0;
        renderTimer(timerLabel, timePassed);
        renderTimer(totalTimerLabel, totalTimePassed);
    }
});

resetTotalButton.addEventListener("click", () => {
    if(confirm("Are you sure you want to reset the total time ?"))
    {
        totalTimePassed = 0;
        renderTimer(totalTimerLabel, totalTimePassed);
    }
});


setInterval( () =>{
    if(started){
        current = Date.now();
        timePassed = current - start;
        renderTimer(timerLabel, timePassed);
    }

}, 1000);







































