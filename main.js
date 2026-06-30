/* 
   MAIN SYSTEM FILE
   Soldier Planner
*/

/* 
   CLOCK + DATE
*/

function updateClock() {
    const clockEl = document.getElementById("clock");
    const dateEl = document.getElementById("date");

    if (!clockEl || !dateEl) return;

    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    clockEl.textContent = `${hours}:${minutes}:${seconds}`;

    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    dateEl.textContent = now.toLocaleDateString(undefined)
}