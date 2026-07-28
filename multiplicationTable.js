// multiplicationTable.js

function printMultiplicationTable(number, upTo = 10) {
  console.log(`Multiplication Table for ${number}`);
  console.log('-----------------------------');

  for (let i = 1; i <= upTo; i++) {
    console.log(`${number} x ${i} = ${number * i}`);
  }
}

// Example usage
printMultiplicationTable(5);