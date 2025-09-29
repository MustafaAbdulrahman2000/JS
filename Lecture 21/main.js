/*
function getArticles(url) {
    let resultPromise = new Promise((res, rej) => {
        let articlesJson = new XMLHttpRequest();

        articlesJson.onload = function() {
            if (this.readyState === 4 && this.status === 200) {
                let textResult = this.responseText;
                
                let jsResult = JSON.parse(textResult);
                
                jsResult.length -= 5;
                
                res(jsResult);
            }

            else {
                rej(Error("Data Not Found"));
            }
        }

        articlesJson.open("GET", url);
        articlesJson.send();
    });

    return resultPromise;

}

async function showArticles(url) {
    let data = await getArticles(url);
    let length = data.length;

    for (let i = 0; i < length; ++i) {
        let articleDiv = document.createElement("div");
        let articleHead = document.createElement("h3");
        let articleParagraph = document.createElement("p");

        articleHead.innerText = data[i].title;
        articleParagraph.innerText = data[i].description;

        articleDiv.appendChild(articleHead);
        articleDiv.appendChild(articleParagraph);

        document.body.appendChild(articleDiv);
    }
}

showArticles("./articles.json");
*/

/*
function play(url) {
     let step1 = fetch(url).then((res) => res.json());
     let step2 = step1.then((res) => {
                res.length = 5;
                return res;
            });
    let step3 = step2.then((res) =>{
                for (let i = 0; i < res.length; ++i) {
                    let articleDiv = document.createElement("div");
                    let articleHead = document.createElement("h3");
                    let articleParagraph = document.createElement("p");
            
                    articleHead.innerText = res[i].title;
                    articleParagraph.innerText = res[i].description;
            
                    articleDiv.appendChild(articleHead);
                    articleDiv.appendChild(articleParagraph);
            
                    document.body.appendChild(articleDiv);
                }
            });
}

play("./articles.json");
*/

