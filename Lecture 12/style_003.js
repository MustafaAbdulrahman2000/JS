export function formResultStyle() {
    var container = document.querySelector(".results");
    var containerElements = container.children;

    container.style.display = "flex";
    container.style.flexWrap = "wrap";

    container.style.marginTop = "50px";

    container.style.width = "415px";
    container.style.height = "200px"; 
    container.style.paddingTop = "10px";

    for (let i = 0; i < containerElements.length; ++i) {
        containerElements[i].style.flexBasis = "calc(135px - 40px)";
        containerElements[i].style.flexGrow = "1";
        containerElements[i].style.flexShrink = "1";
        containerElements[i].style.height = "40px";
        containerElements[i].style.marginLeft = "10px";
        containerElements[i].style.borderRadius = "6px";

        containerElements[i].style.textAlign = "center";
        containerElements[i].style.lineHeight = "40px";

        containerElements[i].style.color = "white";
        containerElements[i].style.backgroundColor = "#e74c3c";
    }
    
}