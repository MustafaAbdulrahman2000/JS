/*
function sayHello(theName, theGender) {
    // Your Code Here

    let text = "";

    switch(theGender) {
        case "Male":   text = "Mr";   break;
        case "Female": text = "Miss";  break;
        default:                    break;
    }

    document.write("Hello" + " " + text + " " + theName + "<br>");
  }
  
  // Needed Output
  sayHello("Osama", "Male"); // "Hello Mr Osama"
  sayHello("Eman", "Female"); // "Hello Miss Eman"
  sayHello("Sameh"); // "Hello Sameh"
  */

/*
function calculate(firstNum, secondNum, operation = "add") {
// Your Code Here

if (secondNum === undefined)
    document.write("Second Number Not Found" + "<br>");
else {

    let result = 0;

    switch (operation) {
        case "add":     result = firstNum +  secondNum;  break;
        case "subtract":  result = firstNum -  secondNum;  break;
        case "multiply":  result = firstNum * secondNum;  break;
        default: break;
    }

    document.write(result + "<br>");
}

}

// Needed Output
calculate(20); // Second Number Not Found
calculate(20, 30); // 50
calculate(20, 30, 'add'); // 50
calculate(20, 30, 'subtract'); // -10
calculate(20, 30, 'multiply'); // 600  
*/

/*
function ageInTime(theAge) {
    // Your Code Here
    if (theAge < 10 || theAge > 100)
        document.write("Age Out Of Range<br>");
    else {
        let months = theAge * 12;
        let weeks = months * 4;
        let days = weeks * 7;
        let hours = days * 24;
        let minutes = hours * 60;
        let seconds = minutes * 60;

        document.write(`Months Example => ${months} Months<br>`);
        document.write(`Weeks Example => ${weeks} Weeks<br>`);
        document.write(`Days Example => ${days} Days<br>`);
        document.write(`Hours Example => ${hours} Hours<br>`);
        document.write(`Minutes Example => ${minutes} Minutes<br>`);
        document.write(`Seconds Example => ${seconds} Seconds<br>`);
    }
  }
  
  // Needed Output
  ageInTime(110); // Age Out Of Range
  ageInTime(38); // Months Example => 456 Months
*/

/*
function checkStatus(a, b, c) {
  // Your Code Here
  let name;
  let age;
  let isAvailable;

  switch(typeof a) {
    case "number": age = a; break;
    case "string": name = a; break;
    case "boolean": isAvailable = a; break;
  }

    switch(typeof b) {
    case "number": age = b; break;
    case "string": name = b; break;
    case "boolean": isAvailable = b; break;
  }

    switch(typeof c) {
    case "number": age = c; break;
    case "string": name = c; break;
    case "boolean": isAvailable = c; break;
  }

  document.write(`Hello ${name}, Your Age Is ${age}, You Are ${(isAvailable === true)?"":"Not"} Available For Hire<br>`);
}

// Needed Output
checkStatus("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"
*/

/*
function createSelectBox(startYear, endYear) {
  // Your Code Here
  
  document.write("<select>");
  
  for (let i = startYear; i <= endYear; ++i) {
    document.write(`<option value=${i}>${i}</option>`);
  }

  document.write("</select>");

}
createSelectBox(2000, 2021);
*/

/*
function multiply(...numbers) {
    let result = 1;

    for (let i = 0; i < numbers.length; ++i) {
        if (typeof numbers[i] === "string")
            continue;
        if (!Number.isInteger(numbers[i])) {
            result *= Number.parseInt(numbers[i]);
        }
        else {
            result *= numbers[i];
        }
    }

    document.write(result + "<br>");
}


multiply(10, 20); // 200
multiply("A", 10, 30); // 300
multiply(100.5, 10, "B"); // 1000
*/


