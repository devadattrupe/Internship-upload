const btn = document.getElementById("btn");
const jokeEl = document.getElementById("joke");

btn.addEventListener("click", async () => {
  jokeEl.textContent = "Loading...";
  try {
    const res = await fetch("https://icanhazdadjoke.com/", {
      headers: { "Accept": "application/json" }
    });
    if (!res.ok) throw new Error("Network error " + res.status);
    const data = await res.json();
    jokeEl.textContent = data.joke;
  } catch (e) {
    jokeEl.textContent = "Failed: " + e.message;
  }
});
