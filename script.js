// ── PROVIDED STARTER CODE — do not modify ──────────────────
async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response   = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data          = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const imgElement    = document.getElementById("pokemonSprite");

    imgElement.src           = pokemonSprite;
    imgElement.style.display = "block";
  } catch (error) {
    console.error(error);
  }
}

(document.getElementById("submitith")).addEventListener('click', handleSearch);

function handleSearch() {
    let pokemonName = document.getElementById("pokemonName");
    let name = pokemonName.value.trim();
    const errorpost = document.getElementById("errorMessage");
    const img = document.getElementById("pokemonSprite")
    
    if (name === "") {
        errorpost.textContent = "enter a name so i can do somthing please. . ."
        return;
    } else if (!/^[a-zA-Z-]+$/.test(name)) {
        errorpost.textContent = "did i forget yo mention you can only have leters or \"-\" in your pokemons name"
        return;
    } else if (name.length > 30) {
        errorpost.textContent = "no pokemon exists with that long of name"
        return;
    } else {
        errorpost.textContent = ""
        img.src = "";
        img.style.display = "none";
        fetchData();
    }
}
