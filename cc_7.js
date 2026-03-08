// Select the elements from the HTML
let input = document.getElementById("headline-input");
let button = document.getElementById("update-btn");
let headline = document.querySelector("#hero h2:last-of-type");

// Listen for a click on the button
button.addEventListener("click", function() {
  let newText = input.value;

  if (newText !== "") {
    headline.textContent = newText;
  }
});