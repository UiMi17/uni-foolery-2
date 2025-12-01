const resultInput = document.getElementById('result');
const buttons = document.querySelector('.buttons');

let currentInput = '0';        
let previousInput = null;      
let operator = null;           
let shouldResetCurrent = false; 

function updateDisplay() {
  resultInput.value = currentInput;
}

function handleNumber(value) {
  if (shouldResetCurrent) {
    currentInput = '0';
    shouldResetCurrent = false;
  }

  if (value === '.') {
    if (currentInput.includes('.')) return;
    currentInput += '.';
    updateDisplay();
    return;
  }

  if (currentInput === '0') {
    currentInput = value;
  } else {
    currentInput += value;
  }

  updateDisplay();
}

function calculate() {
  if (previousInput === null || operator === null) return;

  const prev = previousInput;
  const current = parseFloat(currentInput);

  let result;

  switch (operator) {
    case '+':
      result = prev + current;
      break;
    case '-':
      result = prev - current;
      break;
    case '*':
      result = prev * current;
      break;
    case '/':
      if (current === 0) {
        currentInput = 'Error';
        previousInput = null;
        operator = null;
        shouldResetCurrent = true;
        updateDisplay();
        return;
      }
      result = prev / current;
      break;
    default:
      return;
  }

  previousInput = result;
  currentInput = String(result);
  updateDisplay();
}

function handleOperator(nextOperator) {
  const currentNumber = parseFloat(currentInput);

  if (previousInput === null) {
    previousInput = currentNumber;
  } else if (!shouldResetCurrent) {
    calculate();
  }

  operator = nextOperator;
  shouldResetCurrent = true; 
}

function handleEquals() {
  if (operator === null || previousInput === null) return;

  calculate();

  operator = null;
  shouldResetCurrent = true; 
}

function handleClear() {
  currentInput = '0';
  previousInput = null;
  operator = null;
  shouldResetCurrent = false;
  updateDisplay();
}

buttons.addEventListener('click', (event) => {
  const button = event.target;
  if (!(button instanceof HTMLButtonElement)) return;

  const value = button.getAttribute('data-value');
  if (!value) return;

  if (!isNaN(value)) {
    handleNumber(value);
  } else if (value === '.') {
    handleNumber(value);
  } else if (value === 'C') {
    handleClear();
  } else if (value === '=') {
    handleEquals();
  } else if (['+', '-', '*', '/'].includes(value)) {
    handleOperator(value);
  }
});

updateDisplay();
