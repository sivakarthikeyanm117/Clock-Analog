var second = document.querySelector(".second");
var minute = document.querySelector(".minute");
var hour = document.querySelector(".hour");

function upSecond(){
    let now = new Date();
    let seconds = now.getSeconds();
    let secondDegree = ((seconds/60)*360)+90;
    second.style.transform = `rotate(${secondDegree}deg)`;
    console.log(seconds)
}
function upMinute(){
    let now = new Date();
    let minutes = now.getMinutes();
    let minuteDegree = ((minutes/60)*360)+90;
    minute.style.transform = `rotate(${minuteDegree}deg)`;
    console.log(minutes)
}
function upHour(){
    let now = new Date();
    let hours = now.getHours();
    let hourDegree = ((hours%12)/12)*360+90;
    hour.style.transform = `rotate(${hourDegree}deg)`
}
upSecond()
upMinute()
upHour()
setInterval(upSecond,1000);
setInterval(upMinute,1000*60);
setInterval(upHour,60000*60);