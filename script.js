// ================= TIMER =================
const targetDate = new Date("May 7, 2026 19:00:00").getTime();

const timer = setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) {
    clearInterval(timer);

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minsEl = document.getElementById("minutes");
    const secsEl = document.getElementById("seconds");

    if (daysEl) daysEl.innerText = "00";
    if (hoursEl) hoursEl.innerText = "00";
    if (minsEl) minsEl.innerText = "00";
    if (secsEl) secsEl.innerText = "00";

    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minsEl = document.getElementById("minutes");
  const secsEl = document.getElementById("seconds");

  if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
  if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
  if (minsEl) minsEl.innerText = minutes.toString().padStart(2, '0');
  if (secsEl) secsEl.innerText = seconds.toString().padStart(2, '0');

}, 1000);


// ================= RSVP FORM =================
// Note: Ensure index.html has an element with id="rsvpForm" if you wish to use this.
const form = document.getElementById("rsvpForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name")?.value.trim();
    const attendingEl = document.querySelector("input[name='attend']:checked");
    const guests = document.getElementById("guests")?.value;

    if (!name || !attendingEl) {
      alert("Please fill all details");
      return;
    }

    const data = {
      name,
      attending: attendingEl.value,
      guests: attendingEl.value === "No" ? 0 : guests
    };

    try {
      // Replace with your actual Google Script URL
      const response = await fetch("https://script.google.com/macros/s/AKfycbwCyYUJbe4U5O-NlMloqdAFjKbL4g1zWAViZYp2jq7l12l4EaKn0c8GJMAR959wl58aOg/exec", {
        method: "POST",
        body: JSON.stringify(data)
      });

      alert("RSVP Submitted 💖");
      form.reset();

    } catch (err) {
      alert("Error submitting form ❌");
      console.error(err);
    }
  });
}
