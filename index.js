function play() {
    var player1Num = Math.floor(Math.random() * 6);
    var player2Num = Math.floor(Math.random() * 6);
    var diceImageElements = document.querySelectorAll(".card-img > img");
    // Setting card 1
    diceImageElements[0].src = "./images/dice" + (player1Num + 1).toString() + ".png";
    diceImageElements[0].alt = "left dice is " + (player1Num + 1).toString() + " points";
    // Setting card 2
    diceImageElements[1].src = "./images/dice" + (player2Num + 1).toString() + ".png";
    diceImageElements[1].alt = "right dice is " + (player2Num + 1).toString() + " points";
    var titleElement = document.querySelector(".title > h1");
    if (player1Num < player2Num) {
        titleElement.textContent = "Player 2 Win!";
    } else if (player1Num === player2Num) {
        titleElement.textContent = "Draw!";
    } else {
        titleElement.textContent = "Player 1 Win!";
    }
}