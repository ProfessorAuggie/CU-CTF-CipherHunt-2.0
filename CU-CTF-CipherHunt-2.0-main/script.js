// Countdown timer to event start (Oct 28, 2025)
const countdownElement = document.getElementById("countdown");
const eventDate = new Date("October 28, 2025 09:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    countdownElement.innerHTML = "<span class='text-green-400 text-xl'>The event is live now!</span>";
    clearInterval(timer);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownElement.innerHTML = `
    <div><span class='text-4xl text-cyan-400'>${days}</span><br><span class='text-gray-400 text-sm'>Days</span></div>
    <div><span class='text-4xl text-cyan-400'>${hours}</span><br><span class='text-gray-400 text-sm'>Hours</span></div>
    <div><span class='text-4xl text-cyan-400'>${minutes}</span><br><span class='text-gray-400 text-sm'>Minutes</span></div>
    <div><span class='text-4xl text-cyan-400'>${seconds}</span><br><span class='text-gray-400 text-sm'>Seconds</span></div>
  `;
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();
