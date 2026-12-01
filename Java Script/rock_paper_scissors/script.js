const computersHands = ['rock', 'paper', 'scissors']
let display = document.getElementById("display")
const shoot = (hand) => {
    let randNo = Math.floor(Math.random() * computersHands.length)
    let computersHand = computersHands[randNo]
    if (hand === computersHand) {
        display.innerHTML = 'Game Tie'
    } else if (
        hand === 'rock' && computersHand === 'scissors' ||
        hand == 'paper' && computersHand === 'rock' ||
        hand === 'scissors' && computersHand === 'paper' 
    ) {
        display.innerHTML = 'You Win'
    } else {
        display.innerHTML = "Computer Wins"
    }
}