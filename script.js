const hourHand = document.getElementById("hour");
const minuteHand = document.getElementById("minute");
const secondHand = document.getElementById("second");

const digitalTime = document.getElementById("digitalTime");

const alarmInput = document.getElementById("alarmTime");
const setAlarmBtn = document.getElementById("setAlarmBtn");
const alarmList = document.getElementById("alarmList");

const alarms = [];

/*
    CALLBACK FUNCTION
*/
function ringAlarm(alarmTime) {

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

        const div = document.createElement("div");

        div.className = "alarm-item";

        div.textContent = `Alarm: ${alarm.time}`;

        alarmList.appendChild(div);

    });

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

            /*
                EXECUTE CALLBACK
            */
            alarm.callback(alarm.time);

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
// Where is the Callback?
// When you create an alarm:
addAlarm(
    time,
    ringAlarm
);
// You are passing:
// ringAlarmas a callback.
// The clock stores it:
alarms.push({
    time,
    callback
});
// Later...

if(alarm.time === currentTime)
    // the clock executes:
alarm.callback(alarm.time);
// which becomes:
ringAlarm(alarm.time);

// Real-World Interpretation
// Think of the clock as a receptionist.
// You tell the receptionist:
// Wake me up at 7:00 AM.The receptionist writes down:
// Time: 07:00
// Action: Wake JohnThe action is the callback.
// When the time arrives:
// 07:00 reachedthe receptionist performs the action:
// Wake JohnIn JavaScript:
callback();

// Next Level Challenge
// Instead of using alert(), create multiple callback actions:
addAlarm("08:00", playSound);

addAlarm("09:30", sendNotification);

addAlarm("10:00", flashScreen);
// Now the clock becomes a generic scheduler:
// Time reached
//     ↓
// Execute callback