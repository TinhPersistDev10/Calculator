const displayText = document.getElementById("display-text");

function inputNumber(input) {
  displayText.value += input;
}
function clearButton(clear) {
  if (clear === "all") {
    displayText.value = "";
  } else if (clear === "one") {
    displayText.value = displayText.value.slice(0, -1);
  }
}

function resultCalculator() {
  try {
    displayText.value = eval(displayText.value);
  } catch (error) {
    displayText.value = 'Error';
  }
}

