function startGame(){
  const randomNumber = Math.floor(Math.random() * 10) + 1;
  const maxAttempts = 3;

  for(let attempt = 1; attempt <= maxAttempts; attempt++){
    let userGuess = prompt(
      `Attempt ${attempt} of ${maxAttempts}\nEnter a number from 1 to 10:`
    );

    if(userGuess === null){
      alert("Game cancelled.");
      return;
    }

    userGuess = Number(userGuess);

    if(isNaN(userGuess) || userGuess < 1 || userGuess > 10){
      alert("Please enter a valid number between 1 and 10.");
      attempt--;
      continue;
    }

    if(userGuess === randomNumber){
      alert("Correct! You guessed the number!");
      return;
    } 
    
    else if(userGuess > randomNumber){
      alert("Too high!");
    }

    else{
      alert("Too low!");
    }
  }

  alert("Game Over! The correct number was " + randomNumber + ".");
}