
// 1)
let str = "123";
let result1 = Number(str) + 7;
console.log(result1);


// 2)
function checkFalsy(value) {
  if (!value) {
    return "Invalid";
  }
  return "Valid";
}
console.log(checkFalsy(0));


// 3)
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i);
}


// 4)
let numbers4 = [1, 2, 3, 4, 5];
let evenNumbers = numbers4.filter(function (num) {
  return num % 2 === 0;
});
console.log(evenNumbers);


// 5)
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged);


// 6)
function getDayName(day) {
  switch (day) {
    case 1:
      return "Sunday";
    case 2:
      return "Monday";
    case 3:
      return "Tuesday";
    case 4:
      return "Wednesday";
    case 5:
      return "Thursday";
    case 6:
      return "Friday";
    case 7:
      return "Saturday";
    default:
      return "Invalid day";
  }
}
console.log(getDayName(2));


// 7)
let words7 = ["a", "ab", "abc"];
let lengths = words7.map(function (word) {
  return word.length;
});
console.log(lengths);


// 8)
function checkDivisible(num) {
  if (num % 3 === 0 && num % 5 === 0) {
    return "Divisible by both";
  } else if (num % 3 === 0) {
    return "Divisible by 3 only";
  } else if (num % 5 === 0) {
    return "Divisible by 5 only";
  } else {
    return "Not divisible by 3 or 5";
  }
}
console.log(checkDivisible(15));


// 9)
const square = (num) => num * num;
console.log(square(5));


// 10)
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
const person = { name: "John", age: 25 };
console.log(formatPerson(person));


// 11)
function sumAll(...nums) {
  let total = 0;
  for (let n of nums) {
    total += n;
  }
  return total;
}
console.log(sumAll(1, 2, 3, 4, 5));


// 12)
function delayedSuccess() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
delayedSuccess().then((message) => console.log(message));


// 13)
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(findMax([1, 3, 7, 2, 4]));


// 14)
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 }));


// 15)
function splitWords(sentence) {
  return sentence.split(" ");
}
console.log(splitWords("The quick brown fox"));