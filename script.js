const board = document.getElementById('game-board');
const message = document.getElementById('message');

const images = ['img1.jpg','img2.jpg','img3.jpg','img4.jpg','img5.jpg','img6.jpg','img7.jpg','img8.jpg','img9.jpg','img10.jpg'];
let cards = [...images, ...images];
cards.sort(() => Math.random() - 0.5);

let flippedCards = [];
let matchedCount = 0;

cards.forEach((img, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.index = index;

    const imageElement = document.createElement('img');
    imageElement.src = 'images/' + img;
    card.appendChild(imageElement);

    card.addEventListener('click', () => flipCard(card));
    board.appendChild(card);
});

function flipCard(card) {
    if (flippedCards.length < 2 && !card.classList.contains('flipped')) {
        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            setTimeout(checkMatch, 1000);
        }
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const img1 = card1.querySelector('img').src;
    const img2 = card2.querySelector('img').src;

    if (img1 === img2) {
        matchedCount += 2;
        if (matchedCount === cards.length) {
            message.textContent = 'Gewonnen! Du bist die Beste <3';
        }
    } else {
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
    }
    flippedCards = [];
}