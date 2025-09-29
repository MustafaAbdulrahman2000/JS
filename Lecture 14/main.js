/*
function createSelectBox1() {
    let selectBox = document.createElement("select");

    let firstOptionElement = document.createElement("option");
    let secondOptionElement = document.createElement("option");
    let thirdOptionElement = document.createElement("option");

    firstOptionElement.value = "Open Sans";
    secondOptionElement.value = "Cairo";
    thirdOptionElement.value = "Roboto";

    let firstOptionValue = document.createTextNode("Open Sans");
    let secondOptionValue = document.createTextNode("Cairo");
    let thirdOptionValue = document.createTextNode("Roboto");

    firstOptionElement.appendChild(firstOptionValue);
    secondOptionElement.appendChild(secondOptionValue);
    thirdOptionElement.appendChild(thirdOptionValue);

    selectBox.append(firstOptionElement);
    selectBox.append(secondOptionElement);
    selectBox.append(thirdOptionElement);

    return selectBox;
}

function createSelectBox2() {
    let selectBox = document.createElement("select");

    let optionElement1 = document.createElement("option"); 
    let optionElement2 = document.createElement("option"); 
    let optionElement3 = document.createElement("option"); 
    let optionElement4 = document.createElement("option"); 
    let optionElement5 = document.createElement("option"); 
    let optionElement6 = document.createElement("option");
    
    let optionValue1 = document.createTextNode("crimson");
    let optionValue2 = document.createTextNode("blue");
    let optionValue3 = document.createTextNode("grey");
    let optionValue4 = document.createTextNode("brown");
    let optionValue5 = document.createTextNode("yellow");
    let optionValue6 = document.createTextNode("green");

    optionElement1.value = "crimson";
    optionElement2.value = "blue";
    optionElement3.value = "grey";
    optionElement4.value = "brown";
    optionElement5.value = "yellow";
    optionElement6.value = "green";

    optionElement1.appendChild(optionValue1);
    optionElement2.appendChild(optionValue2);
    optionElement3.appendChild(optionValue3);
    optionElement4.appendChild(optionValue4);
    optionElement5.appendChild(optionValue5);
    optionElement6.appendChild(optionValue6);

    selectBox.appendChild(optionElement1);
    selectBox.appendChild(optionElement2);
    selectBox.appendChild(optionElement3);
    selectBox.appendChild(optionElement4);
    selectBox.appendChild(optionElement5);
    selectBox.appendChild(optionElement6);

    return selectBox;
}

function createSelectBox3() {
    let selectBox = document.createElement("select");

    let optionElements = [];
    let optionValues = [];
    
    for(let i = 16; i <= 30; ++i) {
        optionElements[i-16] = document.createElement("option");
        optionValues[i-16] = document.createTextNode(`${i}`);

        optionElements[i-16].value = `${i}`;
        optionElements[i-16].appendChild(optionValues[i-16]);
        selectBox.appendChild(optionElements[i-16]);
    }

    return selectBox;
}

function combineSelectBoxes(){
    let body = document.body;
    let box = document.createElement("div");
    let text = document.createElement("div");

    let selectBox1 = createSelectBox1();
    let selectBox2 = createSelectBox2();
    let selectBox3 = createSelectBox3();

    text.id= "text";
    text.innerHTML = "Mustafa Ahmad Abdulrahman";

    box.appendChild(text);
    box.appendChild(selectBox1);
    box.appendChild(selectBox2);
    box.appendChild(selectBox3);

    body.appendChild(box);

    body.style.position = "relative";

    box.style.position = "absolute";
    box.style.width = "400px";
    box.style.height = "300px";
    box.style.padding = "50px";
    box.style.top = "100px";
    box.style.left = "350px";
    box.style.backgroundColor = "#EEE"; 

    text.style.width = "400px";
    text.style.height = "40px";
    text.style.margin = "20px auto";
    text.style.textAlign = "center";
    text.style.lineHeight = "40px";
    text.style.fontWeight = "bold";
    text.style.backgroundColor = "white";


    selectBox1.style.width = "400px";
    selectBox1.style.height = "40px"; 
    selectBox1.style.margin = "20px auto";
    selectBox1.style.backgroundColor = "whitesmoke";
    selectBox1.style.color = "brown";
    selectBox1.style.padding = "6px";
    selectBox1.style.fontSize = "18px";
    selectBox1.style.fontWeight = "bold";
    selectBox1.style.borderRadius = "6px";

    selectBox2.style.width = "400px";
    selectBox2.style.height = "40px"; 
    selectBox2.style.margin = "20px auto";
    selectBox2.style.backgroundColor = "whitesmoke";
    selectBox2.style.color = "brown";
    selectBox2.style.padding = "6px";
    selectBox2.style.fontSize = "18px";
    selectBox2.style.fontWeight = "bold";
    selectBox2.style.borderRadius = "6px";

    selectBox3.style.width = "400px";
    selectBox3.style.height = "40px"; 
    selectBox3.style.margin = "20px auto";
    selectBox3.style.backgroundColor = "whitesmoke";
    selectBox3.style.color = "brown";
    selectBox3.style.padding = "6px";
    selectBox3.style.fontSize = "18px";
    selectBox3.style.fontWeight = "bold";
    selectBox3.style.borderRadius = "6px";

    if (localStorage.getItem("font-family") !== null && localStorage.getItem("color") !== null && localStorage.getItem("font-size") !== null) {
        selectBox1.value = localStorage.getItem("font-family");
        selectBox2.value = localStorage.getItem("color");
        selectBox3.value = `${localStorage.getItem("font-size")}`;  

        text.style.fontFamily = localStorage.getItem("font-family");
        text.style.color = localStorage.getItem("color");
        text.style.fontSize = `${localStorage.getItem("font-size")}px`;     
    }
    else {
        selectBox1.value = "Open Sans";
        selectBox2.value = "crimson";
        selectBox3.value = "16";  

        text.style.fontFamily = "Open Sans";
        text.style.color = "crimson";
        text.style.fontSize = "16px";
    }

    selectBox1.onchange = function() {
        localStorage.setItem("font-family",selectBox1.options[selectBox1.selectedIndex].value);
        text.style.fontFamily = selectBox1.options[selectBox1.selectedIndex].value;
    };

    selectBox2.onchange = function() {
        localStorage.setItem("color",selectBox2.options[selectBox2.selectedIndex].value);
        text.style.color = selectBox2.options[selectBox2.selectedIndex].value;
    };

    selectBox3.onchange = function() {
        localStorage.setItem("font-size",selectBox3.options[selectBox3.selectedIndex].value);
        text.style.fontSize = `${selectBox3.options[selectBox3.selectedIndex].value}px`;
    };

}

combineSelectBoxes();
*/

/*
function createSelectBox() {
    let selectBox = document.createElement("select");
    let options = [];

    for (let i = 0; i < 5; ++i) {
        options[i] = document.createElement("option");
    }

    options[0].value = "أعزب";
    options[0].innerHTML = "أعزب";

    options[1].value = "خاطب";
    options[1].innerHTML = "خاطب";

    options[2].value = "متزوج";
    options[2].innerHTML = "متزوج";

    options[3].value = "مطلق";
    options[3].innerHTML = "مطلق";

    options[4].value = "أرمل";
    options[4].innerHTML = "أرمل";

    for (let i = 0; i < 5; ++i) {
        selectBox.appendChild(options[i]);
    }

    return selectBox;
}

function createForm() {
    let body = document.body;
    let formElement = document.createElement("form");

    let nameElement = document.createElement("input");
    let ageElement = document.createElement("input");
    let countryElement = document.createElement("input");

    let maritalStatusElement = createSelectBox();

    nameElement.type = "text";
    ageElement.type = "number";
    countryElement.type = "text";

    formElement.appendChild(nameElement);
    formElement.appendChild(ageElement);
    formElement.appendChild(countryElement);
    formElement.appendChild(maritalStatusElement);

    body.appendChild(formElement);

    body.style.position = "relative";
    
    formElement.style.position = "absolute";
    formElement.style.width = "500px";
    formElement.style.height = "400px";
    formElement.style.top = "100px";
    formElement.style.left = "400px";
    formElement.style.display = "block";
    formElement.style.padding = "20px";
    formElement.style.backgroundColor = "#EEE";

    nameElement.style.width = "480px";
    nameElement.style.height = "30px";
    nameElement.style.margin = "20px auto";
    nameElement.style.color = "brown";
    nameElement.style.fontFamily = "Roboto"; 
    nameElement.style.fontSize = "20px";
    nameElement.style.borderRadius = "6px";
    nameElement.style.paddingLeft = "10px";

    ageElement.style.width = "480px";
    ageElement.style.height = "30px";
    ageElement.style.margin = "20px auto";
    ageElement.style.color = "brown";
    ageElement.style.fontFamily = "Roboto"; 
    ageElement.style.fontSize = "20px";
    ageElement.style.borderRadius = "6px";
    ageElement.style.paddingLeft = "10px";

    countryElement.style.width = "480px";
    countryElement.style.height = "30px";
    countryElement.style.margin = "20px auto";
    countryElement.style.color = "brown";
    countryElement.style.fontFamily = "Roboto"; 
    countryElement.style.fontSize = "20px";
    countryElement.style.borderRadius = "6px";
    countryElement.style.paddingLeft = "10px";

    maritalStatusElement.style.width = "490px";
    maritalStatusElement.style.height = "40px";
    maritalStatusElement.style.margin = "20px auto";
    maritalStatusElement.style.color = "brown";
    maritalStatusElement.style.fontFamily = "Roboto"; 
    maritalStatusElement.style.fontSize = "20px";
    maritalStatusElement.style.backgroundColor = "white";
    maritalStatusElement.style.borderRadius = "6px";
    maritalStatusElement.style.paddingLeft = "10px";

    nameElement.onchange = function() {
        sessionStorage.setItem("name",nameElement.value);
    };

    ageElement.onchange = function() {
        sessionStorage.setItem("age",ageElement.value);
    };

    countryElement.onchange = function() {
        sessionStorage.setItem("country",countryElement.value);
    };

    maritalStatusElement.onchange = function() {
        sessionStorage.setItem("marital-status",maritalStatusElement.options[maritalStatusElement.selectedIndex].value);
    };

    window.onload = function() {
        if (sessionStorage.getItem("name") !== null &&
           sessionStorage.getItem("age") !== null &&
           sessionStorage.getItem("country") !== null &&
           sessionStorage.getItem("marital-status") !== null) {
            nameElement.value = sessionStorage.getItem("name");
            ageElement.value = sessionStorage.getItem("age");
            countryElement.value = sessionStorage.getItem("country");
            maritalStatusElement.value = sessionStorage.getItem("marital-status");
           }
    }
}

createForm();
*/

