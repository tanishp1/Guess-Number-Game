const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attemptText = document.getElementById('attempts');

let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess(){

    let userGuess = Number(guessInput.value);
    console.log(userGuess)

    if(userGuess === 0){
        message.textContent = "Please enter a number"
        return ;
    }

    if(guessInput.value === ""){
        message.textContent = "Please enter a number";
        return;
    }

    if(userGuess < 1 || userGuess > 100){
        message.textContent = "Enter a number between 1 and 100";
        return;
    }

    attempts ++;
    attemptText.textContent = `Attempts ${attempts}`;

    if(userGuess === secretNumber){
        message.textContent = "Correct ! You win !"
    }
    else if(userGuess > secretNumber){
        message.textContent = "Too Low! Try higher number"
    }
    else {
        message.textContent = "Too high! Try lower number"
    }
    guessInput.value = "";
}
guessBtn.addEventListener("click", checkGuess)