const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');

const validateNumber = (input) => {
  if (input === "") {
    alert("Please provide a phone number");
    return;
  }

  const phoneRegex = /^1?[\s-]?(\(\d{3}\)|\d{3})[\s-]?\d{3}[\s-]?\d{4}$/;

  const pTag = document.createElement('p');
  pTag.className = 'results-text';

  if (phoneRegex.test(input)) {
    pTag.style.color = '#00471b';
    pTag.textContent = `Valid US number: ${input}`;
  } else {
    pTag.style.color = '#850000';
    pTag.textContent = `Invalid US number: ${input}`;
  }

  resultsDiv.appendChild(pTag);
};

checkBtn.addEventListener('click', () => {
  validateNumber(userInput.value);
  userInput.value = '';
});

userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    validateNumber(userInput.value);
    userInput.value = '';
  }
});

clearBtn.addEventListener('click', () => {
  resultsDiv.textContent = '';
});