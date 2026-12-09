// 1. Grab the HTML elements using their IDs
const button = document.getElementById("actionBtn");
const message = document.getElementById("message");

let clickCount = 0;

// 2. Listen for a click event on the button
button.addEventListener("click", () => {
  clickCount++;
  message.textContent = `Nice! You clicked the button ${clickCount} time(s).`;
});

