// TIMER
<script>
const targetDate = new Date("May 7, 2026 19:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const diff = targetDate - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("timeRow").innerText =
    `${days.toString().padStart(3, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

}, 1000);
</script>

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
