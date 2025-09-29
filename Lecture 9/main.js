/*
function getDetails(zName, zAge, zCountry) {
    function namePattern(zName) {
      // Write Your Code Here
      // Osama Mohamed => Osama M.
      // Ahmed ali => Ahmed A.
    
      let fName = zName.split(" ")[0];
      let lName = zName.split(" ")[1][0].toUpperCase();

      return fName + " " + lName+ ".";
    }
    function ageWithMessage(zAge) {
      // Write Your Code Here
      // 38 Is My Age => Your Age Is 38
      // 32 Is The Age => Your Age Is 32

      let messageElements = zAge.split(" ");

      for (let i = 0; i < messageElements.length; ++i) {
        if (typeof Number(messageElements[i]) !== "number")
            continue;
        return `Your Age Is ${messageElements[i]}`;
      }

    }
    function countryTwoLetters(zCountry) {
      // Write Your Code Here
      // Egypt => You Live In EG
      // Syria => You Live In SY

      return `You Live In ${zCountry[0].toUpperCase()}${zCountry[1].toUpperCase()}`;
    }
    function fullDetails() {
      // Write Your Code Here
      
      return `Hello ${namePattern(zName)}, ${ageWithMessage(zAge)}, ${countryTwoLetters(zCountry)}`;
    }
    return fullDetails(); // Do Not Edit This
  }
  
  console.log(getDetails("Osama Mohamed", "38 Is My Age", "Egypt"));
  // Hello Osama M., Your Age Is 38, You Live In EG
  
  console.log(getDetails("Ahmed ali", "32 Is The Age", "Syria"));
  // Hello Ahmed A., Your Age Is 32, You Live In SY
*/

/*
let itsMe = () => `Iam A Normal Function`;

console.log(itsMe()); // Iam A Normal Function

let urlCreate = (protocol, web, tld) => `${protocol}://www.${web}.${tld}`;

console.log(urlCreate("https", "elzero", "org"));
*/

/*
let checker = (zName) => 
                ((status) => 
                    ((salary) => 
                        status === "Available" ? `${zName}, My Salary Is ${salary}` : `Iam Not Avaialble`));

console.log(checker("Osama")("Available")(4000)); // Osama, My Salary Is 4000
console.log(checker("Ahmed")("Not Available")()); // Iam Not Avaialble
*/

/*
function specialMix(...data) {
  // Your Code Here
  let sum = 0;

  for (let i = 0; i < data.length; ++i) {
    if (typeof data[i] === "string" && Number.isInteger(parseInt(data[i])) === false)
      continue;

    if (typeof data[i] === "string") 
      sum += parseInt(data[i]);

    else
      sum += data[i];
  }

  return (sum > 0) ? sum : "All Is Strings";
}

console.log(specialMix(10, 20, 30)); // 60
console.log(specialMix("10Test", "Testing", "20Cool")); // 30
console.log(specialMix("Testing", "10Testing", "40Cool")); // 50
console.log(specialMix("Test", "Cool", "Test")); // All Is Strings
*/

