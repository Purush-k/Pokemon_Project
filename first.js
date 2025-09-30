const form = document.getElementById("searchForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const name = document.getElementById("pokemonName").value.toLowerCase();
  resultDiv.innerHTML = "Loading...";

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) {
      throw new Error("Pokémon not found");
    }

    const data = await response.json();

    resultDiv.innerHTML = `
      <div class="pokemon-card">
        <h2>${data.name.toUpperCase()}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <p><strong>ID:</strong> ${data.id}</p>
        <p><strong>Type:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
  }
});
