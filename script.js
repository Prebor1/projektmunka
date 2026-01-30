const h1 = document.createElement('h1');
h1.innerText = 'Kartya jatek';
document.body.appendChild(h1);

const grid_Container = document.createElement('div');
grid_Container.classList.add('grid-container');
document.body.appendChild(grid_Container);

const score = document.createElement('p');
score.innerText = 'Pontszam: ';
document.body.appendChild(score);

const scoreSpan = document.createElement('span');
scoreSpan.id = 'score';
scoreSpan.innerText = '0';
score.appendChild(scoreSpan);

const actionsDiv = document.createElement('div');
actionsDiv.classList.add('actions');
document.body.appendChild(actionsDiv);

const restartButton = document.createElement('button');
restartButton.innerText = 'Ujrainditas';
actionsDiv.appendChild(restartButton);

restartButton.addEventListener('click', restart);

const gridContainer = document.querySelector(".grid-container")
let cards = [];
let firstCard, secondCard;
let isSame = false;
let scoreCounter = 0;
document.querySelector("#score").textContent = scoreCounter;

const adatok = [
    { 
    name: "alma", 
    text: "alma" 
    },
    { 
    name : "ananasz",
    text: "ananasz"
    },
    { 
    name: "eper", 
    text: "eper" 
    },
    { 
    name: "narancs", 
    text: "narancs" 
    },
    { 
    name: "mango", 
    text: "mango" 
    },
    { 
    name: "banan", 
    text: "banan" 
    },
    { 
    name: "afonya", 
    text: "afonya" 
    },
    { 
    name: "dinnye", 
    text: "dinnye" 
    },
    { 
    name: "korte", 
    text: "korte" 
    }
];

function shuffleCards() {
    let currentIndex = cards.length
    while (currentIndex !== 0) {

        let randomIndex = Math.floor(Math.random() * currentIndex)

        currentIndex -= 1;
        let temporaryValue = cards[currentIndex]
        cards[currentIndex] = cards[randomIndex]
        cards[randomIndex] = temporaryValue
    }   
 }

function flipCard(event) {
    const currentCard = event.currentTarget
    if (isSame || currentCard.classList.contains("forditas")) {
        return;
    }
    currentCard.classList.add("forditas")
    if (!firstCard) {
        firstCard = currentCard;
        return;
    }

    secondCard = currentCard;   
    isSame = true;
    checkIfMatch()
}

function createCards() {
    for (let card of cards) {
        const cardElement = document.createElement("div")

        cardElement.classList.add("card")
        cardElement.setAttribute("data-name", card.name)
        cardElement.innerHTML = `
            <div class="back"></div>
            <div class="front">${card.text}</div>
        `
        gridContainer.appendChild(cardElement)
        cardElement.addEventListener("click", flipCard)
    }
}

function checkIfMatch() {
    if (firstCard.dataset.name === secondCard.dataset.name) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
    scoreCounter += 1;
    document.querySelector("#score").textContent = scoreCounter;
    resetBoard();
}

function unflipCards() {
    setTimeout(() => {
        firstCard.classList.remove("forditas");
        secondCard.classList.remove("forditas");
        resetBoard();
    }, 1000);
}

function resetBoard() {
    firstCard = null;
    secondCard = null;
    isSame = false;
}

function restart() {
    resetBoard()
    shuffleCards()
    cards = [...adatok, ...adatok]
    scoreCounter = 0;
    document.querySelector("#score").textContent = scoreCounter;
    gridContainer.innerHTML = "";
    createCards()
}

cards = [...adatok, ...adatok];
shuffleCards()
createCards()

