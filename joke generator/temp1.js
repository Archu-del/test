let currentJoke = null;

// Fetch joke from API
async function getJoke() {
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    if (!res.ok) throw new Error("API error");
    return await res.json();
  } catch (error) {
    console.error("Error fetching joke:", error);
    return null;
  }
}

// Display setup only
function displaySetup(joke) {
  const setupEl = document.getElementById("setup");
  const punchlineEl = document.getElementById("punchline");

  if (joke) {
    setupEl.textContent = joke.setup;
    punchlineEl.style.display = "none";
    punchlineEl.textContent = joke.punchline;
  } else {
    setupEl.textContent = "😢 Couldn't fetch a joke, try again!";
    punchlineEl.textContent = "";
  }
}

// Reveal punchline
function showPunchline() {
  const punchlineEl = document.getElementById("punchline");
  punchlineEl.style.display = "block";
}

// Event listeners
document.getElementById("getJokeBtn").addEventListener("click", async () => {
  currentJoke = await getJoke();
  displaySetup(currentJoke);

  document.getElementById("showAnswerBtn").style.display = "inline-block";
  document.getElementById("nextJokeBtn").style.display = "none";
});

document.getElementById("showAnswerBtn").addEventListener("click", () => {
  showPunchline();
  document.getElementById("nextJokeBtn").style.display = "inline-block";
  document.getElementById("showAnswerBtn").style.display = "none";
});

document.getElementById("nextJokeBtn").addEventListener("click", async () => {
  currentJoke = await getJoke();
  displaySetup(currentJoke);

  document.getElementById("showAnswerBtn").style.display = "inline-block";
  document.getElementById("nextJokeBtn").style.display = "none";
});
