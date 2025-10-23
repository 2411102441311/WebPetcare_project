// Select elements
const tittle = document.getElementById('title');
const changeColorBtn = document.getElementById('changeColorBtn');

// Define a list of colors
const colors = ['#e74c3c', '#2ecc71', '#3498db', '#9b59b6', '#f39c12'];

// Add event listener for button click
changeColorBtn.addEventListener('click', function() {
    // Pick a random color
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    // Apply it to the tittle
    tittle.style.color = randomColor;
});