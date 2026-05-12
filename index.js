const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');
let currentValue = '0';
let previousValue = null;
let operator = null;
let waitingForNextValue = false;

function updateDisplay() {
  display.textContent = currentValue;
}

function inputNumber(number) {
  if (waitingForNextValue) {
    currentValue = number;
    waitingForNextValue = false;
  } else {
    currentValue = currentValue === '0' ? number : currentValue + number;
  }
}

function inputDecimal() {
  if (waitingForNextValue) {
    currentValue = '0.';
    waitingForNextValue = false;
    return;
  }

  if (!currentValue.includes('.')) {
    currentValue += '.';
  }
}

function handleOperator(nextOperator) {
  const value = parseFloat(currentValue);

  if (operator && waitingForNextValue) {
    operator = nextOperator;
    return;
  }

  if (previousValue === null) {
    previousValue = value;
  } else if (operator) {
    const result = calculate(previousValue, value, operator);
    currentValue = String(result);
    previousValue = result;
  }

  operator = nextOperator;
  waitingForNextValue = true;
}

function calculate(first, second, operator) {
  switch (operator) {
    case '+':
      return first + second;
    case '-':
      return first - second;
    case '*':
      return first * second;
    case '/':
      return second === 0 ? 'Erro' : first / second;
    default:
      return second;
  }
}

function clearCalculator() {
  currentValue = '0';
  previousValue = null;
  operator = null;
  waitingForNextValue = false;
}

function deleteLastCharacter() {
  if (currentValue.length === 1 || currentValue === 'Erro') {
    currentValue = '0';
    return;
  }

  currentValue = currentValue.slice(0, -1);
}

function convertPercent() {
  let value = parseFloat(currentValue);
  if (!isNaN(value)) {
    currentValue = String(value / 100);
  }
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;
    const buttonText = button.textContent;

    if (!action) {
      if (buttonText === '.') {
        inputDecimal();
      } else {
        inputNumber(buttonText);
      }
      updateDisplay();
      return;
    }

    switch (action) {
      case 'clear':
        clearCalculator();
        break;
      case 'delete':
        deleteLastCharacter();
        break;
      case 'percent':
        convertPercent();
        break;
      case 'operator':
        handleOperator(buttonText);
        break;
      case 'equals':
        if (operator !== null) {
          handleOperator(operator);
          operator = null;
        }
        break;
    }

    updateDisplay();
  });
});

updateDisplay();
