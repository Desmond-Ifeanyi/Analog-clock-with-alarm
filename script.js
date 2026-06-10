const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

const digitalTime = document.getElementById("digitalTime");

const alarmInput = document.getElementById("alarmTime");
const setAlarmBtn = document.getElementById("setAlarmBtn");
const alarmList = document.getElementById("alarmList");
const alarmIcon =
    document.getElementById("alarmIcon");
const alarmSound =
    document.getElementById("alarmSound");

const alarms = [];

/* ALARM CALLBACK */
function ringAlarm(alarmTime) {

    alarmSound.play();

    /* SHAKE ONLY ICON */
    alarmIcon.classList.add("shake");

    alert(`⏰ Alarm Triggered: ${alarmTime}`);

}

function addAlarm(time, callback) {

    alarms.push({
        time,
        callback,
        triggered:false
    });

    renderAlarms();

}

function renderAlarms() {

    alarmList.innerHTML = "";

    alarms.forEach(alarm => {

        const div =
            document.createElement("div");

        div.className = "alarm-item";

        div.innerHTML = `
            Alarm: ${alarm.time}
            <button onclick="stopAlarm()">
                Stop
            </button>
        `;

        alarmList.appendChild(div);

    });

}

function stopAlarm() {

    alarmSound.pause();

    alarmSound.currentTime = 0;

}

function updateClock() {

    const now = new Date();

    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    digitalTime.textContent =
        now.toLocaleTimeString();

    const secondDeg = seconds * 6;

    const minuteDeg =
        (minutes * 6) +
        (seconds * 0.1);

    const hourDeg =
        (hours % 12) * 30 +
        (minutes * 0.5);

    secondHand.style.transform =
        `translateX(-50%) rotate(${secondDeg}deg)`;

    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteDeg}deg)`;

    hourHand.style.transform =
        `translateX(-50%) rotate(${hourDeg}deg)`;

    checkAlarms();
}

function checkAlarms() {

    const now = new Date();

    const currentTime =
        String(now.getHours()).padStart(2,'0')
        + ":"
        + String(now.getMinutes()).padStart(2,'0');

    alarms.forEach(alarm => {

        if(
            !alarm.triggered &&
            alarm.time === currentTime
        ) {

            alarm.triggered = true;

            alarm.callback(alarm.time);

        }

        /* STOP AFTER TIME PASSES */

        if(
            alarm.triggered &&
            currentTime !== alarm.time
        ){

            alarmSound.pause();

            alarmSound.currentTime = 0;

            alarmIcon.classList.remove("shake");

        }

    });

}
setAlarmBtn.addEventListener("click", () => {

    const time = alarmInput.value;

    if(!time) {

        alert("Select a time");

        return;

    }

    addAlarm(
        time,
        ringAlarm
    );

});

setInterval(updateClock, 1000);

updateClock();