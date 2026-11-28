//setting variable of myAge.
let myAge = 49;
//setting variable of earlyYears of the dog
let earlyYears = 2;
earlyYears *= 10.5;
console.log(earlyYears);
//Subtract 2 from myAge to get the years after the first two
let laterYears = myAge - 2;ls
console.log(laterYears);
//multyplying laterYears by 4 to convert to dog age 
laterYears *=4;
console.log(laterYears);
//now addition of earlyYears and laterYears to calculate total and final results
const myAgeInDogYears = earlyYears + laterYears;
console.log(myAgeInDogYears);
// Converts your name to all lowercase letters
const myName = 'Andrei'.toLowerCase();
console.log(myName);
//full phrase of all the calculations
console.log(`My name is ${myName}. I am ${myAge} years old in human years, which is ${myAgeInDogYears} years old in dog years.`)