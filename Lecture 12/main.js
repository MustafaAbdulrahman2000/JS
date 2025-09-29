/*
let elements = [];

elements[0] = document.getElementById("elzero");
elements[1] = document.getElementsByClassName("element")[0];
elements[2] = document.getElementsByTagName("div")[0];

elements[3] = document.body.children.item(0);
elements[4] = (document.body.children)[0];
elements[5] = document.body.firstChild;
elements[6] = document.body.firstElementChild;

elements[7] = document.querySelector("#elzero");
elements[8] = document.querySelector(".element");
elements[9] = document.querySelector("body div");
elements[10] = document.querySelector("div");

elements[11] = document.querySelectorAll("body div")[0];
elements[12] = document.querySelectorAll("div[name]")[0];
elements[13] = document.querySelectorAll("[name='js']")[0];
elements[14] = document.querySelectorAll(".element")[0];

*/

/*
let images = [];

for (let i = 0; i < 10; ++i) {
    images[i] = (document.images)[i];

    images[i].decoding = "async";
    images[i].src = "https://elzero.org/wp-content/themes/elzero/imgs/logo.png";
    images[i].alt = "Elzero Logo";
}
*/

/*
addEventListener("input",function() {
    let form = (document.forms)[0];
    let inputField = form.firstElementChild;
    let outputField = document.querySelector(".result");

    let dollarValue = inputField.value;
    let poundValue = (dollarValue * 15.6).toFixed(2);
    outputField.textContent = `${dollarValue} USD Dollar = ${poundValue} Egyptian Pound`;
});
*/

/*
let firstDiv = document.querySelectorAll("body div").item(0);
let secondDiv = document.querySelectorAll("body div").item(1);

let firstTitle = secondDiv.getAttribute("title");
let secondTitle = firstDiv.getAttribute("title");

let divsLength = document.querySelectorAll("body div").length; 


let firstText = firstTitle;
let secondText = secondTitle + " " + divsLength;

firstText = firstText.toUpperCase().slice(0,1) + firstText.slice(1);
secondText = secondText[0].toUpperCase().slice(0,1) + secondText.slice(1);

firstDiv.setAttribute("title", firstTitle);
secondDiv.setAttribute("title", secondTitle);

firstDiv.textContent = firstText;
secondDiv.textContent = secondText;
*/

/*
let images = document.images;

for (let i = 0; i < images.length; ++i) {
    if (images[i].hasAttribute("alt") === true) 
        images[i].alt = "Old";

    else
        images[i].alt = "Elzero New";
}
*/

/*
  
    1- Remove previous elements. 
    2- Create the required HTML element.
    3- Add the required text to the previous HTML element.
    4- Loop until the required number of HTML elements are created.
    5- Prevent default behavior.


import * as formStyle from "./style_001.js";
import * as formContentStyle from "./style_002.js";
import * as formResultStyle from "./style_003.js";

formStyle.formStyle();
formContentStyle.formContentStyle();


// Input variables.
let iterations;
let text;
let boxType;
let container;

// Result Variables.
let resultElement;
let resultTextNode;

let button   = document.querySelector("input[name='create']");
 
button.onclick = function(event){
    container = document.querySelector(".results"); 
    iterations = document.querySelector("input[name='elements']").value;
    text = document.querySelector("input[name='texts']").value;
    boxType = document.querySelector("select").value;

    for (let i = 0; i < Number(iterations); ++i)
    {
        if (i === 0 && container.children.length !== 0)
        {
            let last = container.lastElementChild;
            while(last !== null)
            {
                container.removeChild(last);
                last = container.lastElementChild;
            }
        }

        console.log(container.children);

        resultElement   = document.createElement(boxType);
        resultTextNode = document.createTextNode(text);

        resultElement.className = "box";
        resultElement.title = "Element";
        resultElement.id = `id-${i+1}`;

        
        resultElement.appendChild(resultTextNode);
        
        container.appendChild(resultElement);
        formResultStyle.formResultStyle();
    }

    event.preventDefault();
};
*/

/*
function removeParagraph() {
    let paragraph = document.querySelector("p");
    paragraph.remove();
}

function addBetween() {
    let centerElement = document.querySelector(".our-element");

    let previousElement = document.createElement("div");
    let nextElement = document.createElement("div");

    let startTextNode = document.createTextNode("Start");
    let endTextNode = document.createTextNode("End");
    
    previousElement.className = "start";
    previousElement.title = "Start Element";
    previousElement.setAttribute('data-value',"Start");
    previousElement.appendChild(startTextNode);
    
    centerElement.before(previousElement);

    nextElement.className = "end";
    nextElement.title = "End Element";
    nextElement.setAttribute('data-value',"End");
    nextElement.appendChild(endTextNode);

    centerElement.after(nextElement);

}

removeParagraph();
addBetween();
*/

/*
let d = document.querySelector("div");
console.log(d.lastChild.textContent.trim());
*/

/*
let elements = document.body.children;

for (let i = 0; i < elements.length; ++i) {
    elements[i].onclick = () => {
        console.log(`This is ${elements[i].tagName}`);
    };
}
*/



