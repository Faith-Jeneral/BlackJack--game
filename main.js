
let errorMessage = document.getElementById("error") 
console.log(errorMessage)

function errorButton() {
  errorMessage.textContent = "something went wrong, please try again"
}


function clearButton() {
  errorMessage.textContent = ""
}
