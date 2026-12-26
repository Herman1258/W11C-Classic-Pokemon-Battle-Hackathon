// Battle page: load state from cookies, handle attacks, save state back.

const userPokemon = JSON.parse(Cookies.get("userPokemonSelection") || "null");
const computerPokemon = JSON.parse(Cookies.get("computerPokemonSelection") || "null");

// No saved selection? Send them back to pick one.
if (!userPokemon || !computerPokemon) {
  window.location.href = "index.html";
}

let userCurrentHealth = Number(Cookies.get("userCurrentHealth"));
let computerCurrentHealth = Number(Cookies.get("computerCurrentHealth"));
let battleLog = JSON.parse(Cookies.get("battleLog") || "[]");
let currentTurn = Cookies.get("currentTurn") || "user";
let gameOver = false;

const attacksDiv = document.querySelector("#attacks");
const logDiv = document.querySelector("#log");

function saveState() {
  Cookies.set("userCurrentHealth", userCurrentHealth, { expires: 7 });
  Cookies.set("computerCurrentHealth", computerCurrentHealth, { expires: 7 });
  Cookies.set("battleLog", JSON.stringify(battleLog), { expires: 7 });
  Cookies.set("currentTurn", currentTurn, { expires: 7 });
}

function updateHealthDisplay() {
  const userPct = Math.max(0, (userCurrentHealth / userPokemon.health) * 100);
  const compPct = Math.max(0, (computerCurrentHealth / computerPokemon.health) * 100);

  document.querySelector("#user-hp-text").innerText =
    "HP: " + Math.max(0, userCurrentHealth) + " / " + userPokemon.health;
  document.querySelector("#enemy-hp-text").innerText =
    "HP: " + Math.max(0, computerCurrentHealth) + " / " + computerPokemon.health;

  setBar("#user-hp-fill", userPct);
  setBar("#enemy-hp-fill", compPct);
}

function setBar(selector, pct) {
  const bar = document.querySelector(selector);
  bar.style.width = pct + "%";
  bar.style.background = pct > 50 ? "#4caf50" : pct > 20 ? "#ffc107" : "#f44336";
}

function renderPokemon() {
  document.querySelector("#user-name").innerText = userPokemon.name;
  document.querySelector("#user-img").src = userPokemon.image_url;
  document.querySelector("#enemy-name").innerText = computerPokemon.name;
  document.querySelector("#enemy-img").src = computerPokemon.image_url;
}

function renderAttacks() {
  attacksDiv.innerHTML = "";
  userPokemon.attacks.forEach(function (attack) {
    const btn = document.createElement("button");
    btn.className = "btn attack-btn";
    btn.innerText = attack.name + " (" + attack.damage + ")";
    btn.addEventListener("click", function () {
      userAttack(attack);
    });
    attacksDiv.appendChild(btn);
  });
}

function renderLog() {
  logDiv.innerHTML = "";
  battleLog.forEach(function (line) {
    const p = document.createElement("p");
    p.innerText = line;
    logDiv.appendChild(p);
  });
  logDiv.scrollTop = logDiv.scrollHeight;
}

function addLog(message) {
  battleLog.push(message);
  // Keep the log short so the cookie stays small
  if (battleLog.length > 6) {
    battleLog.shift();
  }
}

function setAttacksDisabled(disabled) {
  document.querySelectorAll(".attack-btn").forEach(function (b) {
    b.disabled = disabled;
  });
}

function userAttack(attack) {
  if (gameOver || currentTurn !== "user") return;

  // 1. Computer health decreases
  computerCurrentHealth -= attack.damage;
  addLog(userPokemon.name + " used " + attack.name + " for " + attack.damage + " damage!");

  // 2. Did the user win?
  if (computerCurrentHealth <= 0) {
    computerCurrentHealth = 0;
    endGame(userPokemon.name + " wins! 🎉");
    return;
  }

  // 3. Otherwise the computer attacks (after a short pause)
  currentTurn = "computer"; // saved in a cookie so a refresh cannot skip the computer's turn
  saveState();
  updateHealthDisplay();
  renderLog();
  setAttacksDisabled(true);
  setTimeout(computerAttack, 800);
}

function computerAttack() {
  const attack = computerPokemon.attacks[Math.floor(Math.random() * computerPokemon.attacks.length)];

  // 4. User health decreases
  userCurrentHealth -= attack.damage;
  addLog(computerPokemon.name + " used " + attack.name + " for " + attack.damage + " damage!");

  // 5. Did the computer win?
  if (userCurrentHealth <= 0) {
    userCurrentHealth = 0;
    endGame(computerPokemon.name + " wins! 💀");
    return;
  }

  currentTurn = "user";
  saveState();
  updateHealthDisplay();
  renderLog();
  setAttacksDisabled(false);
}

function endGame(message, fromReload) {
  gameOver = true;
  if (!fromReload) {
    addLog(message);
  }
  saveState();
  updateHealthDisplay();
  renderLog();
  setAttacksDisabled(true);
  document.querySelector("#winner-text").innerText = message;
  document.querySelector("#game-over").classList.remove("hidden");
}

function startNewBattle() {
  Cookies.remove("userPokemonSelection");
  Cookies.remove("computerPokemonSelection");
  Cookies.remove("userCurrentHealth");
  Cookies.remove("computerCurrentHealth");
  Cookies.remove("battleLog");
  Cookies.remove("currentTurn");
  window.location.href = "index.html";
}

document.querySelector("#new-battle").addEventListener("click", startNewBattle);

// Initial render (also restores a saved battle after refresh)
renderPokemon();
renderAttacks();
updateHealthDisplay();
renderLog();

// If the saved battle was already finished, show the result again.
// If the computer still owes a move (page refreshed mid-turn), let it attack now.
if (userCurrentHealth <= 0) {
  endGame(computerPokemon.name + " wins! 💀", true);
} else if (computerCurrentHealth <= 0) {
  endGame(userPokemon.name + " wins! 🎉", true);
} else if (currentTurn === "computer") {
  setAttacksDisabled(true);
  setTimeout(computerAttack, 800);
}
