// question 1

let age = 20;

if (age > 15) {
  console.log("You are eligibl");
} else {
  console.log("you are not eligibl");
}

// question 2

let StudentName = "Muhammad Hassan Ashraf";

console.log("User Name " + StudentName);

uppercase = StudentName.toUpperCase();
console.log(uppercase);

console.log(StudentName.length);

console.log(StudentName.includes("Hassan"));

// question 3

let num = 0;

if (num > 0) {
  console.log("positive");
} else if (num < 0) {
  console.log("negative");
} else {
  console.log("zero");
}

if (num % 2 === 0) {
  console.log("even");
} else if (num % 2 !== 0) {
  console.log("odd");
}

// question 4

for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

//question 5

let array = ["Ali", "sara", "usman"];

array.push("abdullah");

console.log(array);

array.shift();
console.log(array);

console.log(array.length);

// question 6

function calculateGrade(marks) {
  if (marks >= 80) {
    return "A";
  } else if (marks >= 70) {
    return "B";
  } else if (marks >= 60) {
    return "C";
  } else if (marks >= 50) {
    return "D";
  } else {
    return "Fail";
  }
}

console.log(calculateGrade(92));
console.log(calculateGrade(75));
console.log(calculateGrade(65));
console.log(calculateGrade(55));
console.log(calculateGrade(30));

// question 7

const arr = [10, 25, 30, 45, 50, 65, 70];
let sum = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > 30) {
    console.log(arr[i]);
  }

  sum = sum + arr[i];
}

let average = sum / arr.length;
console.log("Sum:", sum);
console.log("Average:", average);

//  question 8

const str = "javascript";

for (let i = 0; i < str.length; i++) {
  console.log(str[i]);
}

let vowelCount = 0;

for (let i = 0; i < str.length; i++) {
  if (
    str[i] === "a" ||
    str[i] === "e" ||
    str[i] === "i" ||
    str[i] === "o" ||
    str[i] === "u"
  ) {
    vowelCount = vowelCount + 1;
  }
}

console.log("Total vowels:", vowelCount);

// question 9

let array2 = [12, 45, 89, 34, 2, 56];

let largest = array2[0];
let smallest = array2[0];

for (let i = 1; i < array2.length; i++) {
  if (array2[i] > largest) {
    largest = array2[i];
  }
  if (array2[i] < smallest) {
    smallest = array2[i];
  }
}

console.log("Largest:", largest); // 89
console.log("Smallest:", smallest); // 2
