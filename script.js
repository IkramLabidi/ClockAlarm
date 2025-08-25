// clock
function Time(){
    var dateTime = new Date();
    var hrs= dateTime.getHours();
    var mins= dateTime.getMinutes();
    var secs= dateTime.getSeconds();

    document.getElementById("hours").innerHTML= hrs;
    document.getElementById("minutes").innerHTML= mins;
    document.getElementById("seconds").innerHTML= secs;
}
setInterval(Time,1000);
// timer

let startBtn= document.querySelector("#Start");
let pauseBtn= document.querySelector("#Pause");
let resetBtn= document.querySelector("#reset");

function add( num){
    if (num<10){
        return "0"+ num;
    }
    else{
        return num;
    }
}

function setTimer(){
    let hrs= Math.floor(seconds/3600);
    let mins= Math.floor((seconds%3600)/60);
    let secs= Math.floor(seconds%60);

    let hrsStr, minsStr, secsStr;
    hrsStr= add(hrs);
    minsStr= add(mins);
    secsStr= add(secs)

    let result = hrsStr + ":" + minsStr +":" + secsStr;

    document.querySelector("#time").innerHTML= result;
}

let timer= null;
let isRunning = false;
let seconds= 0;



function start(){
    if (!isRunning){
        isRunning = true;
        timer= setInterval(()=>{
            seconds++;
            setTimer();
        },1000);
    }
}

function pause(){
    clearInterval(timer);
    isRunning= false ;
}
function reset(){
    clearInterval(timer);
    isRunning= false;
    seconds=0;
    setTimer();
}

startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click",pause);
resetBtn.addEventListener("click",reset)
// Alarm

let alarmTime= null;
let clearTime= null;

function alarm(){
    let enter= document.querySelector("#Alarmtime").value;
    if (enter===""){
        prompt("Donner une heure");
        return;
    }
    alarmTime= enter;
    alert("Alarme reglée à"+ alarmTime);
    check();
}
function clearAlarm(){
    alarmTime=null;
    if (clearTime!==null){
        clearTimeout(clearTime);
        clearTime= null;
    }
    alert("alarme désactivée");
}

function check(){
    if (alarmTime===null){
        return;
    }
    let now= new Date();
    let hrs= now.getHours();
    let mins= now.getMinutes();

    let hrsN= add(hrs);
    let minsN= add(mins);

    let time= `${hrsN}:${minsN}`;

    if (time===alarmTime){
        alert("c'est le temps!");
        clearAlarm();
    }
    else{
        clearTime= setTimeout(check,1000);
    }
}


