let container = document.createElement("div");

container.style.display = "flex";
container.style.gap = "20px";
container.style.padding = "40px";
container.style.backgroundColor="green"

document.body.appendChild(container);

for(let i = 1; i <= 4; i++){

    let card = document.createElement("div");

    card.style.width = "180px";
    card.style.background = "pink";
    card.style.padding = "15px";
    card.style.borderRadius = "10px";
    card.style.textAlign = "center";
    card.style.boxShadow = "0 0 10px gray";
    body.style.backgroundColor="green";

    let title = document.createElement("h2");

    title.innerText = "Card Title " + i;


    let para = document.createElement("p");

    para.innerText = "Short description for card " + i;

    card.appendChild(title);
    card.appendChild(para);

    container.appendChild(card);
}