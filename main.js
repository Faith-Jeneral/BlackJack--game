
function playButton() {
  let firstCard = Number(document.getElementById("firstCard").value);
  let secondCard = Number(document.getElementById("secondCard").value);
  let sumCard = firstCard + secondCard;

  

  let errormessage = document.getElementById("message-el");
  let sumEl = document.getElementById("sum-el")
  sumEl.textContent = "sum: " + sumCard;
 

  if (sumCard < 21) {
    sumEl.textContent = "sum: " + sumCard;
    errormessage.textContent = "do you want a new card?";
    errormessage.style.fontSize = "20px"
    errormessage.style.color = "yellow"

  }
  else if (sumCard === 21) {
     sumEl.textContent = "sum: " + sumCard;
    errormessage.textContent = "you won the game!"
    errormessage.style.fontSize = "20px"
    errormessage.style.color = "blue"
  }
  else {
     sumEl.textContent = "sum: " + sumCard;
    errormessage.textContent = "you lost the game!"
    errormessage.style.color = "darkred"
    errormessage.style.fontSize = "20px"
    
  }
}
