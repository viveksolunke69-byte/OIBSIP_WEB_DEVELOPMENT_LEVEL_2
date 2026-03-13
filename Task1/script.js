const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

let currentInput = '';
let operator = '';
let previousInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.getAttribute('data-value');

    if (value === 'C') {
      currentInput = '';
      operator = '';
      previousInput = '';
      display.textContent = '0';
    } 
    else if (value === '±') {
      currentInput = currentInput ? String(-parseFloat(currentInput)) : '';
      display.textContent = currentInput || '0';
    }
    else if (value === '%') {
      currentInput = currentInput ? String(parseFloat(currentInput) / 100) : '';
      display.textContent = currentInput || '0';
    }
    else if (value === '=') {
      if (currentInput && previousInput) {
        currentInput = String(eval(previousInput + operator + currentInput));
        display.textContent = currentInput;
        previousInput = '';
        operator = '';
      }
    }
    else if (['+', '-', '*', '/'].includes(value)) {
      if (currentInput) {
        if (previousInput) {
          currentInput = String(eval(previousInput + operator + currentInput));
          display.textContent = currentInput;
        }
        operator = value;
        previousInput = currentInput;
        currentInput = '';
      }
    }
    else {
      currentInput += value;
      display.textContent = currentInput;
    }
  });
});