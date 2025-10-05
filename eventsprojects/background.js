let butn = document.querySelector("button");

butn.addEventListener("click", function() {
    let h1 = document.querySelector("h1");
    let randomcol = getcol();
    h1.innerText = randomcol;

    let div = document.querySelector("div");
    div.style.backgroundColor = randomcol;  // apply color
});

function getcol() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);
    let col = `rgb(${red},${green},${blue})`; // fixed spelling
    return col;
}
