// Select DOM elements needed for user interaction and output display
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
//Get and clean user input
  const word = input.value.trim();
  if (!word) return;
//Provide user feedback while data is being fetched
  results.innerHTML = "<p>Loading...</p>";

  try {
    const response = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    );
//Handle API errors such as word not found
    if (!response.ok) {
      throw new Error("Word not found");
    }

    const data = await response.json();
    displayWord(data[0]);
  } catch (error) {
    results.innerHTML = `<p class="error">${error.message}</p>`;
  }
});

function displayWord(data) {
    //Display the searched word and its pronounciation
  results.innerHTML = `
    <h2 class="word">${data.word}</h2>
    <p><strong>Pronunciation:</strong> ${
      data.phonetics[0]?.text || "N/A"
    }</p>
  `;

  data.meanings.forEach((meaning) => {
    results.innerHTML += `
      <p class="part">${meaning.partOfSpeech}</p>
      <p>${meaning.definitions[0].definition}</p>
      ${
        meaning.definitions[0].example
          ? `<p class="example">"${meaning.definitions[0].example}"</p>`
          : ""
      }
    `;
  });
}
