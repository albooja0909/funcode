(() => {
  const drawBtn = document.getElementById("drawBtn");
  const currentBalls = document.getElementById("currentBalls");
  const currentHint = document.getElementById("currentHint");
  const historyEl = document.getElementById("history");

  const MIN = 1;
  const MAX = 45;
  const COUNT = 6;
  const HISTORY_MAX = 5;

  /** @type {{main:number[], bonus:number}[]} */
  let history = [];

  function randInt(min, max) {
    // inclusive
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function drawNumbers() {
    const set = new Set();
    while (set.size < COUNT) set.add(randInt(MIN, MAX));
    return Array.from(set).sort((a, b) => a - b);
  }

  function drawBonus(mainArr) {
    const mainSet = new Set(mainArr);
    const remaining = [];
    for (let i = MIN; i <= MAX; i++) {
      if (!mainSet.has(i)) remaining.push(i);
    }
    if (remaining.length === 0) return null;
    return remaining[randInt(0, remaining.length - 1)];
  }

  const PALETTES = [
    { light: "#6eb6ff", dark: "#2f7dff" }, // blue
    { light: "#67e6a4", dark: "#1fbf6b" }, // green
    { light: "#ffd08a", dark: "#f39c12" }, // orange
    { light: "#ff9ad6", dark: "#e85db6" }, // pink
    { light: "#b89cff", dark: "#7a3de0" }, // purple
    { light: "#9cf1ff", dark: "#2bb8e9" }, // cyan
  ];

  function createMainBall(n, colorIndex, isSmall) {
    const ball = document.createElement("div");
    ball.className = isSmall ? "ball ball--small" : "ball";

    // 이번 뽑기에서 6개는 항상 서로 다른 색(0~5)을 쓰도록 합니다.
    const pal = PALETTES[colorIndex] || PALETTES[0];
    ball.style.setProperty("--ballLight", pal.light);
    ball.style.setProperty("--ballDark", pal.dark);

    const label = document.createElement("span");
    label.textContent = String(n);
    ball.appendChild(label);

    return ball;
  }

  function createBonusBall(n, isSmall) {
    const ball = document.createElement("div");
    ball.className = isSmall ? "ball ball--small bonusBall" : "ball bonusBall";
    ball.innerHTML = `<span>${String(n)}</span>`;

    // gold theme
    ball.style.setProperty("--ballLight", "#fff2a2");
    ball.style.setProperty("--ballDark", "#d7a100");
    return ball;
  }

  function renderCurrent(nums, bonus) {
    currentBalls.innerHTML = "";
    nums.forEach((n, idx) => currentBalls.appendChild(createMainBall(n, idx, false)));

    const plus = document.createElement("span");
    plus.className = "plus";
    plus.textContent = "+";
    currentBalls.appendChild(plus);

    if (bonus != null) currentBalls.appendChild(createBonusBall(bonus, false));

    const bonusLabel = document.createElement("span");
    bonusLabel.className = "bonusLabelInline";
    bonusLabel.textContent = "보너스 번호";
    currentBalls.appendChild(bonusLabel);

    currentHint.style.display = "none";

    // pop animation
    const balls = currentBalls.querySelectorAll(".ball");
    balls.forEach((b, idx) => {
      setTimeout(() => b.classList.add("pop"), idx * 40);
      setTimeout(() => b.classList.remove("pop"), idx * 40 + 320);
    });
  }

  function renderHistory() {
    historyEl.innerHTML = "";

    if (history.length === 0) {
      const empty = document.createElement("p");
      empty.className = "hint";
      empty.textContent = "아직 기록이 없어요. 아래 버튼을 눌러서 뽑아보세요!";
      historyEl.appendChild(empty);
      return;
    }

    // history[0] = 가장 최근
    history.forEach((item, i) => {
      const row = document.createElement("div");
      row.className = "historyRow";

      const label = document.createElement("div");
      label.className = "historyLabel";
      label.textContent = `#${history.length - i}`;

      const ballsWrap = document.createElement("div");
      ballsWrap.className = "historyBalls";

      item.main.forEach((n, idx) => ballsWrap.appendChild(createMainBall(n, idx, true)));

      const plus = document.createElement("span");
      plus.className = "plus plus--small";
      plus.textContent = "+";
      ballsWrap.appendChild(plus);

      // bonus 공만 보여주되, 테두리/색으로 구별
      ballsWrap.appendChild(createBonusBall(item.bonus, true));

      row.appendChild(label);
      row.appendChild(ballsWrap);
      historyEl.appendChild(row);
    });
  }

  function onDraw() {
    const nums = drawNumbers();
    const bonus = drawBonus(nums);
    renderCurrent(nums, bonus);

    history.unshift({ main: nums, bonus: bonus });
    history = history.slice(0, HISTORY_MAX);
    renderHistory();
  }

  drawBtn.addEventListener("click", onDraw);

  // initial
  renderHistory();
})();

