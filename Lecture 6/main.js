/*
let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
let num = 3;

myFriends.pop();

// Method 1
console.log(myFriends); // ["Ahmed", "Elham", "Osama"];
myFriends.length = 3;

// Method 2
console.log(myFriends); // ["Ahmed", "Elham", "Osama"];
*/

/*
let friends = ["Ahmed", "Eman", "Osama", "Gamal"];

// Write Your Code Here
friends.shift();
friends.pop();

console.log(friends); // ["Eman", "Osama"]
*/

/*
let arrOne = ["C", "D", "X"];
let arrTwo = ["A", "B", "Z"];
let finalArr = [];

// Write One Single Line Of Code
finalArr = (arrOne.concat(arrTwo)).sort().reverse();

console.log(finalArr); // ["Z", "X", "D", "C", "B", "A"]
*/

/*
let website = "Go";
let words = [`${website}ogle`, "Facebook", ["Elzero", "Web", "School"]];

console.log(words.pop().shift().slice(website.length).toUpperCase()); // ZERO
*/

/*
let needle = "JS";
let haystack = ["PHP", "JS", "Python"];

// Write 3 Solutions
let solution1 = haystack.includes(needle) ? "Found": "Not Found";
let solution2 = haystack.indexOf(needle) !== -1 ? "Found" : "Not Found"; 
let solution3 = haystack.lastIndexOf(needle) !== -1 ? "Found" : "Not Found"; 

console.log(solution1);
console.log(solution2);
console.log(solution3);
*/

/*
let arr1 = ["A", "C", "X"];
let arr2 = ["D", "E", "F", "Y"];
let allArrs = [];

// Your Code Here
let firstLetter = arr1[arr1.indexOf("X")];
let secondLetter = arr2[arr2.indexOf("F")];
let thirdLetter = arr2[arr2.indexOf("Y")];

allArrs = allArrs.concat(firstLetter,secondLetter,thirdLetter);
allArrs = allArrs.sort().join("").toLowerCase();

console.log(allArrs); // fxy
*/

