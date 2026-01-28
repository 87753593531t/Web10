//Задание 1

// function calculateAveragePages(books) {
//   let totalPages = 0;

//   for (let i = 0; i < books.length; i++) {
//     totalPages += books[i].numberOfPages;
//   }

//   return totalPages / books.length;
// }

// const averagePages = calculateAveragePages(books);
// console.log(averagePages);

// Задание 2
function repeatString(str, n) {
  let result = "";

  for (let i = 0; i < n; i++) {
    result += str;
  }

  return result;
}

console.log(repeatString("hello", 3)); 

// Задание 3
function calculateAverage(numbers) {
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }

  return sum / numbers.length;
}
console.log(calculateAverage([10, 20, 30, 40, 50, 60]));

// Задание 4
function countEvenNumbers(numbers) {
  const evenNumbers = [];

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evenNumbers.push(numbers[i]);
    }
  }

  return evenNumbers;
}

console.log(countEvenNumbers([1, 2, 3, 4, 5, 6]));