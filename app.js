//selectors
const displayElement = document.querySelector(".display");
const buttons = document.querySelectorAll(".button");
const equal = document.querySelector(".equals");
const clear = document.querySelector(".clear");

buttons.forEach(function (button) {
  button.addEventListener("click", function (event) {
    const value = event.target.textContent;
    if (value !== "=" && value !== "C") {
      displayElement.textContent += value;
    }
  });
});

equal.addEventListener("click", function () {
  if (displayElement.textContent !== "") {
    displayElement.textContent = eval(displayElement.textContent);
  }
});

clear.addEventListener("click", function () {
  displayElement.textContent = "";
});

