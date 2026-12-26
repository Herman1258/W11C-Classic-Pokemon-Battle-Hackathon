// Homepage: pick a Pokémon and save the selection in cookies.

const optionsDiv = document.querySelector("#pokemon-options");

function renderOptions() {
  POKEMON.forEach(function (pokemon) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<img src="' + pokemon.image_url + '" alt="' + pokemon.name + '">' +
      "<h3>" + pokemon.name + "</h3>" +
      "<p>HP: " + pokemon.health + "</p>" +
      '<button class="btn">Choose ' + pokemon.name + "</button>";

    card.querySelector("button").addEventListener("click", function () {
      selectPokemon(pokemon);
    });
    optionsDiv.appendChild(card);
  });
}

function selectPokemon(userPokemon) {
  // Computer picks a random Pokémon (different from the user's if possible)
  const others = POKEMON.filter(function (p) { return p.name !== userPokemon.name; });
  const computerPokemon = others[Math.floor(Math.random() * others.length)];

  // Cookies only store strings, so JSON.stringify the objects
  Cookies.set("userPokemonSelection", JSON.stringify(userPokemon), { expires: 7 });
  Cookies.set("computerPokemonSelection", JSON.stringify(computerPokemon), { expires: 7 });
  Cookies.set("userCurrentHealth", userPokemon.health, { expires: 7 });
  Cookies.set("computerCurrentHealth", computerPokemon.health, { expires: 7 });
  Cookies.set("battleLog", JSON.stringify([]), { expires: 7 });
  Cookies.set("currentTurn", "user", { expires: 7 });

  window.location.href = "battle.html";
}

// If a battle is already in progress, offer to resume it
function checkForSavedBattle() {
  const saved = Cookies.get("userPokemonSelection");
  if (saved) {
    document.querySelector("#resume-banner").classList.remove("hidden");
  }
}

renderOptions();
checkForSavedBattle();
