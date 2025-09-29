export function formContentStyle() {
    let formChildren = document.forms[0].children;

    for (let i = 0; i < formChildren.length - 1; ++i) {

        formChildren[i].style.width = "400px";
        formChildren[i].style.height = "40px";
        formChildren[i].style.marginTop = "15px";

        formChildren[i].style.fontSize = "15px";

        if (i === (formChildren.length - 3)) {
            formChildren[i].style.width = "410px";
            formChildren[i].style.height = "45px";
        }

        if (i === (formChildren.length - 2)) {
            formChildren[i].style.width = "410px";

            formChildren[i].style.backgroundColor = "#1abc9c";
            formChildren[i].style.color = "white";
            formChildren[i].style.fontSize = "bold";
            formChildren[i].style.border = "none";
            formChildren[i].style.borderRadius = "6px";

            formChildren[i].style.cursor = "pointer";
        }
    }



}
