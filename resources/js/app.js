require('./bootstrap');

function countNumbersZeroToHundred() {
  const numbers = [];

  for (let i = 0; i <= 100; i += 1) {
    numbers.push(i);
  }

  return numbers;
}

window.countNumbersZeroToHundred = countNumbersZeroToHundred;
