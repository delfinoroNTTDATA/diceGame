var randomNumber1 = Math.floor((Math.random() * 6)) + 1;
var randomNumber2 = Math.floor((Math.random() * 6)) + 1;

play(randomNumber1, 1);
play(randomNumber2, 2);

if(randomNumber1 < randomNumber2){
    document.querySelector("h1").textContent = "Player 2 wins 🚩"
} else if ( randomNumber1 > randomNumber2) {
    document.querySelector("h1").textContent = " 🚩 Player 1 wins"
} else {
    document.querySelector("h1").textContent = "Draws"
}


function play(randomNumber, player) {
    switch (randomNumber) {
    case 1:
        document.querySelector(".img"+player).setAttribute("src", "./images/dice1.png")
        break;
    case 2: 
       document.querySelector(".img"+player).setAttribute("src", "./images/dice2.png")
        break;
    case 3: 
        document.querySelector(".img"+player).setAttribute("src", "./images/dice3.png")
        break;
    case 4: 
        document.querySelector(".img"+player).setAttribute("src", "./images/dice4.png")
        break;
    case 5: 
        document.querySelector(".img"+player).setAttribute("src", "./images/dice5.png")
        break;
    case 6:
        document.querySelector(".img"+player).setAttribute("src", "./images/dice1.png")
        break;
    }
}