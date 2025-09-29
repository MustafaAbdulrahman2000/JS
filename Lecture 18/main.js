/*
function Car(name, model, price) {
    this.n = name;
    this.m = model;
    this.p = price;
}
  
  // Needed Output
  
  "Car One Name Is MG And Model Is 2022 And Price Is 420000"
  "Car Is Running Now"


import * as car from "./car.js";

let car1 = new car.Car("car1", "model1", 1000);
let car2 = new car.Car("car2", "model2", 2000);
let car3 = new car.Car("car3", "model3", 3000);

console.log(`Car One Name Is ${car1.n} And Model Is ${car1.m} And Price Is ${car1.p}`);
car1.run();
*/

/*
class Phone {
    constructor(name, serial, price) {
        this.name = name;
        this.serial = serial;
        this.price = price;
    }
}

// Write Tablet Class Here
class Tablet extends Phone{
    constructor(name, serial, price, size) {
        super(name, serial, price);
        this.size = size;
    }

    fullDetails() {
        return `${this.name} Serial is ${this.serial} And Size Is ${this.size !== undefined ? this.size : "Unknown"}`;
    }
}

let TabletOne = new Tablet("iPad", 100200300, 1500, 12.9);
let TabletTwo = new Tablet("Nokia", 350450650, 800, 10.5);
let TabletThree = new Tablet("LG", 250450650, 650);

console.log(`${TabletOne.fullDetails()}`);
// iPad Serial is 100200300 And Size Is 12.9

console.log(`${TabletTwo.fullDetails()}`);
// Nokia Serial is 350450650 And Size Is 10.5

console.log(`${TabletThree.fullDetails()}`);
// LG Serial is 250450650 And Size Is Unknown
*/

/*
// Edit The Class
class User {
    #c;

    constructor(username, card) {
      this.u = username;
      this.#c = card;
      this.showData = `Hello ${username} Your Credit Card Number Is ${this.prepareCard()}`;
    }

    prepareCard() {
        let card;
        let finalCard;

        if (typeof this.#c === "number") {
            card = this.#c.toString();
            finalCard = this.splitCardParts(card);
        } 

        else if (typeof this.#c === "string"){
            card = this.#c;

            if (!this.checkCardParts(card)) 
                finalCard = this.splitCardParts(card);

            else
                finalCard = card;
        }

        return finalCard;
    }

    splitCardParts(card) {
        let temp = "";
        let count = 0;

        for (let i = 0; i < card.length; ++i) {
            temp += card[i];
            count++;

            if (count === 4 && i !== card.length - 1) {
                temp += "-";
                count = 0;
            }
        }

        return temp;
    }

    checkCardParts(card) {
        let cardParts = card.split("-");
        let count = 0;

        for (let i = 0; i < cardParts.length; ++i) {
            if (cardParts[i].length === 4)
                count++;
        }

        if (count === cardParts.length)
            return true;

        return false;
    }
    
}
  
// Do Not Edit Anything Below

let userOne = new User("Osama", "1234-5678-1234-5678");
let userTwo = new User("Ahmed", "1234567812345678");
let userThree = new User("Ghareeb", 1234567812345678);

console.log(userOne.showData);
// Hello Osama Your Credit Card Number Is 1234-5678-1234-5678

console.log(userTwo.showData);
// Hello Ahmed Your Credit Card Number Is 1234-5678-1234-5678

console.log(userThree.showData);
// Hello Ghareeb Your Credit Card Number Is 1234-5678-1234-5678

console.log(userOne.c); // Prevent Accessing To Card Property Here
// Undefined
*/

/*
// Write Your Code Here
String.prototype.addLove = function(value) {
    return `I Love ${this} Web School`;
}

// Do Not Edit Below
let myStr = "Elzero";
console.log(myStr.addLove()); // I Love Elzero Web School
*/

/*
const myObj = {
    username: "Elzero",
    id: 100,
    score: 1000,
    country: "Egypt",
};

// Write Your Code Here
Object.defineProperty(myObj, "score", {
    writable: false,
    enumerable: true,
    configurable: true,
    value: 1000
});

Object.defineProperty(myObj, "id", {
    writable: true,
    enumerable: false,
    configurable: true, 
    value: 100,
});

delete myObj.country;

//myObj.score = 500;

for (let prop in myObj) {
console.log(`${prop} => ${myObj[prop]}`);
}

console.log(myObj);

// Needed Output

//"username => Elzero"
//"score => 1000"
//{username: 'Elzero', score: 1000, id: 100}
*/

