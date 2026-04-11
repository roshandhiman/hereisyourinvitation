// TIMER
const targetDate = new Date("May 7, 2026 19:00:00").getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const gap = targetDate - now;

  if (gap <= 0) {
    clearInterval(timer);
    document.getElementById("timer").innerHTML = "🎉 Event Started!";
    return;
  }

  const days = Math.floor(gap / (1000 * 60 * 60 * 24));
  const hours = Math.floor((gap / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((gap / (1000 * 60)) % 60);
  const secs = Math.floor((gap / 1000) % 60);

  document.getElementById("timer").innerHTML =
    `${days}d : ${hours}h : ${mins}m : ${secs}s`;
}, 1000);

// FORM SUBMIT (ONLY ONE HANDLER)
document.getElementById("rsvpForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const attendingEl = document.querySelector("input[name='attend']:checked");
  const guests = document.getElementById("guests").value;

  if (!name || !attendingEl) {
    alert("Please fill all details");
    return;
  }

  const data = {
    name,
    attending: attendingEl.value,
    guests: attendingEl.value === "No" ? 0 : guests
  };

  await fetch("https://script.google.com/macros/s/AKfycbwCyYUJbe4U5O-NlMloqdAFjKbL4g1zWAViZYp2jq7l12l4EaKn0c8GJMAR959wl58aOg/exec", {
    method: "POST",
    body: JSON.stringify(data)
  });

  alert("RSVP Submitted 💖");
  e.target.reset();
});
