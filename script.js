const fighterCards = document.querySelectorAll(".fighter-card");
const playerName = document.querySelector("#player-name");
const playerType = document.querySelector("#player-type");
const playerDescription = document.querySelector("#player-description");
const playerPowerLabel = document.querySelector("#player-power-label");
const playerPowerBar = document.querySelector("#player-power-bar");
const playerTop = document.querySelector("#player-top");
const arenaPlayerTop = document.querySelector("#arena-player-top");
const battleCard = document.querySelector(".battle-card");
const battleStatus = document.querySelector("#battle-status");
const launchButton = document.querySelector("#launch-button");
const launchLabel = document.querySelector("#launch-label");

let battleInProgress = false;

fighterCards.forEach((card) => {
  card.addEventListener("click", () => {
    if (battleInProgress) return;

    fighterCards.forEach((fighter) => {
      fighter.classList.remove("selected");
      fighter.setAttribute("aria-pressed", "false");
    });

    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");
    playerName.textContent = card.dataset.name;
    playerType.textContent = card.dataset.type;
    playerDescription.textContent = card.dataset.description;
    playerPowerLabel.textContent = card.dataset.power;
    playerPowerBar.style.width = `${card.dataset.power}%`;

    const color = card.dataset.color;
    playerTop.className = `fighter-top fighter-top-player top-${color}`;
    arenaPlayerTop.className = `arena-top arena-top-left top-${color}`;
    playerTop.setAttribute("aria-label", `${card.dataset.name}陀螺圖案`);
    arenaPlayerTop.querySelector("span").textContent = card.querySelector(".card-top span").textContent;
    battleStatus.textContent = `已選擇${card.dataset.name}，準備發射！`;
  });
});

launchButton.addEventListener("click", () => {
  if (battleInProgress) return;

  battleInProgress = true;
  launchButton.disabled = true;
  launchLabel.textContent = "對決中...";
  battleCard.classList.remove("is-impact");
  battleCard.classList.add("is-battling");
  battleStatus.textContent = "3、2、1——發射！";

  window.setTimeout(() => {
    battleCard.classList.remove("is-battling");
    battleCard.classList.add("is-impact");

    const playerPower = Number(playerPowerLabel.textContent);
    const rivalPower = 78;
    const playerWins = Math.random() * (playerPower + rivalPower) < playerPower;
    battleStatus.textContent = playerWins ? "漂亮的一擊！你贏得了這場對決！" : "對手略勝一籌，再挑戰一次吧！";
    launchLabel.textContent = "再戰一次";
    launchButton.disabled = false;
    battleInProgress = false;
  }, 2400);
});
