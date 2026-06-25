
const digit1 = {
  t: document.getElementById("t"),
  tl: document.getElementById("tl"),
  tr: document.getElementById("tr"),
  m: document.getElementById("m"),
  ll: document.getElementById("ll"),
  lr: document.getElementById("lr"),
  b: document.getElementById("b"),
};

const digit2 = {
  t: document.getElementById("1"),
  tl: document.getElementById("2"),
  tr: document.getElementById("3"),
  m: document.getElementById("4"),
  ll: document.getElementById("5"),
  lr: document.getElementById("6"),
  b: document.getElementById("7"),
};


const digit3 = {
  t: document.getElementById("a"),
  tl: document.getElementById("z"),
  tr: document.getElementById("c"),
  m: document.getElementById("d"),
  ll: document.getElementById("e"),
  lr: document.getElementById("f"),
  b: document.getElementById("g"),
};


const digit4 = {
  t: document.getElementById("A"),
  tl: document.getElementById("B"),
  tr: document.getElementById("C"),
  m: document.getElementById("D"),
  ll: document.getElementById("E"),
  lr: document.getElementById("F"),
  b: document.getElementById("G"),
};


const numbers = {
  0: ["t", "tl", "tr", "ll", "lr", "b"],
  1: ["tr", "lr"],
  2: ["t", "tr", "m", "ll", "b"],
  3: ["t", "tr", "m", "lr", "b"],
  4: ["tl", "tr", "m", "lr"],
  5: ["t", "tl", "m", "lr", "b"],
  6: ["t", "tl", "m", "ll", "lr", "b"],
  7: ["t", "tr", "lr"],
  8: ["t", "tl", "tr", "m", "ll", "lr", "b"],
  9: ["t", "tl", "tr", "m", "lr", "b"],
};

function showDigit(digit, num) {

  Object.keys(digit).forEach(segment => {
    digit[segment].classList.remove("bg-black");
    digit[segment].classList.add("bg-white");
  });

  numbers[num].forEach(segment => {
    digit[segment].classList.remove("bg-white");
    digit[segment].classList.add("bg-black");
  });
}


function updateDisplay(totalSeconds) {

  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const m1 = Math.floor(minutes / 10);
  const m2 = minutes % 10;

  const s1 = Math.floor(seconds / 10);
  const s2 = seconds % 10;

  showDigit(digit1, m1);
  showDigit(digit2, m2);
  showDigit(digit3, s1);
  showDigit(digit4, s2);
}

let totalSeconds = 0;
let timer = null;

updateDisplay(0);


document.getElementById("startBtn").addEventListener("click", () => {

  if (timer !== null) return;

  timer = setInterval(() => {

    totalSeconds++;

    if (totalSeconds >= 6000) {
      totalSeconds = 0;
    }

    updateDisplay(totalSeconds);

  }, 1000);

});

document.getElementById("stopBtn").addEventListener("click", () => {

  clearInterval(timer);
  timer = null;

});


document.getElementById("restartBtn").addEventListener("click", () => {

  clearInterval(timer);
  timer = null;
  totalSeconds = 0;

  updateDisplay(0);

});