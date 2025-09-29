/*
let request = new XMLHttpRequest();

request.open("GET","./articles.json");
request.send();


request.onreadystatechange = function() {
    if (this.readyState === 4 && this.status === 200) {
        console.log(this.responseText);
        console.log("Data Loaded");
    }
}
*/

/*
let request = new XMLHttpRequest();

request.open("GET","./articles.json");
request.send();

request.onreadystatechange = function() {
    if (this.readyState === 4 && this.status === 200) {
        let mainData = JSON.parse(this.responseText);
        for (let i = 0; i < mainData.length; ++i) {
            
            mainData[i].articleCategory = "all";
            console.log(i + ": {articleId: " + mainData[i].articleId + ", articleAuthor: " + mainData[i].articleAuthor + ", articleCategory: " + mainData[i].articleCategory + ", articleTitle: " + mainData[i].articleTitle + ", articleContent: " + mainData[i].articleContent + " }");
        }

        let updatedData = JSON.stringify(mainData,);
        console.log(updatedData);
    }
}
*/

/*
let request = new XMLHttpRequest();

request.open("GET", "./articles.json");
request.send();

let dataDiv = document.createElement("div");
dataDiv.id = "data";


request.onreadystatechange = function() {
    if (this.readyState === 4 && this.status === 200) {
        let response = JSON.parse(this.responseText);

        for (let i = 0; i < response.length; ++i) {
            let cardDiv = document.createElement("div");
            let titleHead = document.createElement("h2");
            let contentParagraph = document.createElement("p");
            let authorParagraph = document.createElement("p");
            let categoryParagraph = document.createElement("p");

            titleHead.innerText = response[i].articleTitle;
            contentParagraph.innerText = response[i].articleContent;
            authorParagraph.innerText = response[i].articleAuthor;
            categoryParagraph.innerText = response[i].articleCategory;

            cardDiv.appendChild(titleHead);
            cardDiv.appendChild(contentParagraph);
            cardDiv.appendChild(authorParagraph);
            cardDiv.appendChild(categoryParagraph);

            dataDiv.appendChild(cardDiv);
        }

        document.body.appendChild(dataDiv);
    }
}
*/

