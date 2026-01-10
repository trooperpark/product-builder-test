const themeToggle = document.getElementById('theme-toggle');
const generateBtn = document.getElementById('generate');

themeToggle.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('theme', 'dark-mode');
  } else {
    localStorage.removeItem('theme');
  }
});

function applyTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    document.body.classList.add(savedTheme);
    themeToggle.checked = true;
  }
}

function generateLottoSet() {
  const numbers = new Set();

  while (numbers.size < 6) {
    const random = Math.floor(Math.random() * 45) + 1;
    numbers.add(random);
  }

  return [...numbers].sort((a, b) => a - b);
}

function generateLottoSets() {
  const container = document.getElementById("lottoContainer");
  container.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const setDiv = document.createElement("div");
    setDiv.className = "set";

    const title = document.createElement("h3");
    title.textContent = `세트 ${i}`;

    const numbersDiv = document.createElement("div");
    numbersDiv.className = "numbers";

    const lottoNumbers = generateLottoSet();

    lottoNumbers.forEach(num => {
      const ball = document.createElement("div");
      ball.className = "ball";
      ball.textContent = num;
      numbersDiv.appendChild(ball);
    });

    setDiv.appendChild(title);
    setDiv.appendChild(numbersDiv);
    container.appendChild(setDiv);
  }
}

generateBtn.addEventListener('click', generateLottoSets);

applyTheme();