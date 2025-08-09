/*-------------------------------- Constants --------------------------------*/
const buttons = document.querySelectorAll('.button');


/*----------------------------- Event Listeners -----------------------------*/

    // For testing
    // console.log(value);
  
/*-------------------------------- Functions --------------------------------*/
// Add any additional functions needed for calculator logic (e.g., evaluate expression, clear display, etc.)
// ------------------------ Cached Elements ------------------------
const display = document.querySelector('.display');
const calculator = document.querySelector('#calculator');

// ------------------------ Event Listener ------------------------
calculator.addEventListener('click', (event) => {
  const target = event.target;

  if (!target.classList.contains('button')) return;

  const value = target.innerText;

  if (value === 'C') {
    display.innerText = '';
    return;
  }

  if (value === '=') {
    try {
      display.innerText = eval(display.innerText);
    } catch {
      display.innerText = 'Error';
    }
    return;
  }

  display.innerText += value;
});
