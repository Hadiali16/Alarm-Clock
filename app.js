function alarm() {
  const timeShow = document.querySelector(".time-bar");

  const inputSeconds = document.querySelector("#seconds");
  const inputMinutes = document.querySelector("#minutes");
  const inputHours = document.querySelector("#hours");

  const setAlarm = document.querySelector("button");
  const message = document.querySelector(".msg");

  let sValue, mValue, hValue;
  let alarmSet = false; // track if alarm is active

  // live time variables
  let hours, minutes, seconds;

  // update live clock
  function updateClock() {
    let now = new Date();

    hours = String(now.getHours()).padStart(2, "0");
    minutes = String(now.getMinutes()).padStart(2, "0");
    seconds = String(now.getSeconds()).padStart(2, "0");

    let timeString = `${hours}:${minutes}:${seconds}`;
    timeShow.innerText = timeString;

    // check alarm
    if (alarmSet && seconds === sValue && minutes === mValue && hours === hValue) {
      console.log("Alarm Ringed");
      message.innerText = "⏰ Alarm Ringing!";

      const alarmSound = document.getElementById("alarm-audio");
      alarmSound.play();

      alarmSet = false; // reset after ringing once
    }
  }

  setInterval(updateClock, 1000);

  // inputs
  inputSeconds.addEventListener("input", () => {
    sValue = String(inputSeconds.value).padStart(2, "0");
    console.log("Seconds:", sValue);
  });

  inputMinutes.addEventListener("input", () => {
    mValue = String(inputMinutes.value).padStart(2, "0");
    console.log("Minutes:", mValue);
  });

  inputHours.addEventListener("input", () => {
    hValue = String(inputHours.value).padStart(2, "0");
    console.log("Hours:", hValue);
  });

  // set alarm button
  setAlarm.addEventListener("click", () => {
    // if user left fields empty, default to 00
    if (!hValue) hValue = "00";
    if (!mValue) mValue = "00";
    if (!sValue) sValue = "00";

    alarmSet = true;

    console.log("Alarm Set:", hValue, mValue, sValue);
    message.innerText = `✅ Alarm Set for ${hValue}:${mValue}:${sValue}`;
  });
}

// ✅ call alarm function once
alarm();
