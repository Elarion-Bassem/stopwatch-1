let seconds = 0;
let timer = null


function updateDisplay(){
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  const hh = h < 10 ? "0" + h : h;
  const mm = m < 10 ? "0" + m : m;
  const ss = s < 10 ? "0" + s : s;

  document.getElementById("display").innerText = `${hh}:${mm}:${ss}`;
}

function start() {
    if (!timer) {
        timer = setInterval(() => {
        seconds++;
        updateDisplay()
      }, 1000);
    }
    
}

function stop() {
   clearInterval(timer);
   timer = null;
}

function reset(){
    clearInterval(timer);
    timer = null;
    seconds =0;
    document.querySelector("#laps").innerHTML = "";
    updateDisplay();
}

function lap(){
    if (timer) {
        const li = document.createElement("li")
        li.innerText = document.querySelector("#display").innerText;
        document.querySelector("#laps").appendChild(li);
    }
}

updateDisplay();