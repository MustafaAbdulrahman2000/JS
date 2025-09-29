/*
let data = prompt("","Example: 5-20");

let larger = (data.split("-")[0] > data.split("-")[1]) ? data.split("-")[0] : data.split("-")[1];
let smaller = (data.split("-")[0] > data.split("-")[1]) ? data.split("-")[1] : data.split("-")[0];

for (let i = smaller; i <= larger; ++i)
    document.body.innerHTML += `${i} <br>`;
*/

/*
function createpop() {
    let popupBox = document.createElement("div");
    let popupBoxTitle = document.createElement("h2");
    let popupBoxParagraph = document.createElement("p");
    let popupClose = document.createElement("div");

    let popupInlineText1 = document.createTextNode("Welcome");
    let popupInlineText2 = document.createTextNode("Welcome To Elzero Web School");
    let popupInlineText3 = document.createTextNode("X");

    document.body.style.backgroundColor = "";
    
    popupBox.style.width = "500px";
    popupBox.style.height = "200px";
    popupBox.style.margin = "20px auto";
    popupBox.style.position = "relative";
    popupBox.style.backgroundColor = "whitesmoke";
    popupBox.style.display = "block";
    popupBox.style.boxShadow = "-4px 6px 5px grey";

    popupBoxTitle.style.width = "100px";
    popupBoxTitle.style.height = "30px";
    popupBoxTitle.style.textAlign = "center";
    popupBoxTitle.style.fontSize = "20px";
    popupBoxTitle.style.fontWeight = "bold";
    popupBoxTitle.style.position = "absolute";
    popupBoxTitle.style.top = "40px";
    popupBoxTitle.style.left = "200px";

    popupBoxParagraph.style.width = "300px";
    popupBoxParagraph.style.height = "30px";
    popupBoxParagraph.style.textAlign = "center";
    popupBoxParagraph.style.fontSize = "20px";
    popupBoxParagraph.style.position = "absolute";
    popupBoxParagraph.style.top = "80px";
    popupBoxParagraph.style.left = "100px";

    popupClose.style.width = "40px";
    popupClose.style.height = "40px";
    popupClose.style.borderRadius = "50%";
    popupClose.style.position = "absolute";
    popupClose.style.top = "-20px";
    popupClose.style.right = "-20px";
    popupClose.style.color = "white";
    popupClose.style.backgroundColor = "red";
    popupClose.style.fontWeight = "bold";
    popupClose.style.textAlign = "center";
    popupClose.style.lineHeight = "40px";
    popupClose.style.cursor = "pointer";
    
    popupBoxTitle.appendChild(popupInlineText1);
    popupBoxParagraph.appendChild(popupInlineText2);
    popupClose.appendChild(popupInlineText3);
    
    popupBox.appendChild(popupClose);
    popupBox.appendChild(popupBoxTitle);
    popupBox.appendChild(popupBoxParagraph);
    document.body.appendChild(popupBox);

    popupClose.onclick = function() {
        popupBox.remove();
    }
}

setTimeout(createpop,5000);
*/

/*
function play() {
    let box = document.createElement("div");
    let value = document.createTextNode("10");

    box.appendChild(value);
    document.body.appendChild(box);

    let id = setInterval(()=> {box.innerHTML -= "1"
        if (box.innerHTML === "0")
            clearInterval(id);
    },1000);   
}

play();
*/

/*
function redirect() {
    let box = document.createElement("div");
    let value = document.createTextNode("10");

    box.appendChild(value);
    document.body.appendChild(box);

    let id = setInterval(()=>{
        box.innerHTML -= "1";

        if(box.innerHTML === "0") {
            open("https://elzero.org","_self");
        }
    },1000);

    //open("https://elzero.org","_self");
    
}

redirect();
*/

/*
function createPopup() {
    let box = document.createElement("div");
    let value = document.createTextNode("10");

    box.appendChild(value);
    document.body.appendChild(box);

    let id = setInterval(()=>{
        box.innerHTML -= "1";

        if (box.innerHTML === "5") 
            open("https://elzero.org","_blank","width=500,height=300,left=500,top=100");

        if (box.innerHTML === "0")
            clearInterval(id);
    },1000);

}

createPopup();
*