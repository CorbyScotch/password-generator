const generatedPwd = document.querySelector("#generated");
const copyPwd = document.querySelector("#copy");
const slider = document.querySelector("#range");
const generateBtn = document.querySelector("#generate-btn");
const progressBar = document.querySelector("#progress-bar");
const form = document.querySelector("#form");
const counter = document.querySelector("#counter");
const strengthStat = document.querySelector("#strong");

// load the page with new password generated
document.addEventListener("DOMContentLoaded", (e) => {
  counter.textContent = slider.value;

  // slider's corresponding value
  slider.addEventListener("input", (e) => {
    counter.textContent = slider.value;
  });

  // select only checked boxes
  const selected = [
    ...document.querySelectorAll('input[name="checkbox"]:checked'),
  ].map((box) => box.value);

  // get password from function
  const pass = generateCharacters(slider.value, selected);

  // progress bar representations of password strength
  progBar(pass);
  // display the generated password
  generatedPwd.textContent = pass;
});

// when generate button is clicked
generateBtn.addEventListener("click", (e) => {
  e.preventDefault(); // prevent page refresh
  const len = slider.value;

  const selected = [
    ...document.querySelectorAll('input[name="checkbox"]:checked'),
  ].map((box) => box.value);

  // if no checkbox is checked
  if (selected.length <= 0) {
    alert("You must check at least one box");
    return;
  }

  const pass = generateCharacters(len, selected);
  progBar(pass);
  generatedPwd.textContent = pass;
});

// copies the password to clipboard
copyPwd.addEventListener("click", (e) => {
  navigator.clipboard
    .writeText(generatedPwd.textContent)
    .catch((error) => console.log("An error occurred", error));

  copyPwd.classList.remove("fa-copy");
  copyPwd.classList.add("fa-check");

  setTimeout(() => {
    copyPwd.classList.remove("fa-check");
    copyPwd.classList.add("fa-copy");
  }, 2000);
});

function generateCharacters(len, selected) {
  const charsets = {
    upper: [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ],
    lower: [
      "a",
      "b",
      "c",
      "d",
      "e",
      "f",
      "g",
      "h",
      "i",
      "j",
      "k",
      "l",
      "m",
      "n",
      "o",
      "p",
      "q",
      "r",
      "s",
      "t",
      "u",
      "v",
      "w",
      "x",
      "y",
      "z",
    ],
    numbers: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
    symbols: [
      "!",
      '"',
      "#",
      "$",
      "%",
      "&",
      "'",
      "(",
      ")",
      "*",
      "+",
      ",",
      "-",
      ".",
      "/",
      ":",
      ";",
      "<",
      "=",
      ">",
      "?",
      "@",
      "`",
      "{",
      "|",
      "}",
      "~",
      "[",
      "]",
      "^",
      "_",
    ],
  };

  const bucket = [];
  const result = [];

  const getRandomInt = (max) => {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] % max;
  };

  const randomChoice = (arr) => arr[getRandomInt(arr.length)];

  const shuffle = (arr) => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = getRandomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };

  for (const type of selected) {
    const charset = charsets[type];
    if (!charset) continue;
    bucket.push(...charset);
    result.push(randomChoice(charset));
  }

  for (let i = result.length; i < len; i++) {
    result.push(randomChoice(bucket));
  }

  return shuffle(result).join("");
}

function passwordStrength(pwd) {
  let determinant = 0;

  if (pwd.length <= 8) determinant += 3;
  else if (pwd.length <= 12) determinant += 6;
  else if (pwd.length <= 16) determinant += 9;
  else determinant += 12;

  let hasSymbol = (hasNumbers = hasUpper = hasLower = false);
  for (const letter of pwd) {
    if (letter >= "0" && letter <= "9") hasNumbers = true;
    else if (letter === letter.toLowerCase() && letter !== letter.toUpperCase())
      hasLower = true;
    else if (letter === letter.toUpperCase() && letter !== letter.toLowerCase())
      hasUpper = true;
    else hasSymbol = true;
  }

  if (hasSymbol && hasNumbers && hasLower && hasUpper) determinant += 12;
  else if (
    (hasSymbol && hasNumbers && hasLower) ||
    (hasSymbol && hasNumbers && hasUpper) ||
    (hasNumbers && hasLower && hasUpper)
  )
    determinant += 10;
  else if (
    (hasSymbol && hasNumbers) ||
    (hasSymbol && hasLower) ||
    (hasSymbol && hasUpper)
  )
    determinant += 8;
  else if ((hasNumbers && hasLower) || (hasNumbers && hasUpper))
    determinant += 6;
  else if (hasUpper && hasLower) determinant += 4;

  return determinant;
}

function progBar(val) {
  const result = passwordStrength(val);
  // console.log(result);
  const percentageWidth = Math.round((result / 24) * 100);
  // console.log(percentageWidth);

  progressBar.classList.remove("weak-pwd");
  progressBar.classList.remove("medium-pwd");
  progressBar.classList.remove("strong-pwd");

  if (result <= 8) {
    progressBar.style.width = String(percentageWidth) + "%";
    progressBar.classList.add("weak-pwd");
    strengthStat.textContent = "Weak";
  } else if (result <= 15) {
    progressBar.style.width = String(percentageWidth) + "%";
    progressBar.classList.add("medium-pwd");
    strengthStat.textContent = "Medium";
  } else {
    progressBar.style.width = String(percentageWidth) + "%";
    progressBar.classList.add("strong-pwd");
    strengthStat.textContent = "Strong";
  }
}
