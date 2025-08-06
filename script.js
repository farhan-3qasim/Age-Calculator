// Get the input, button, and result elements
let dateEl = document.querySelector('input');
let calculateBtn = document.querySelector('button');
let resultEl = document.querySelector('p');

// Function to calculate full age
function calculateAge() {
    let userInput = dateEl.value;

    // Check if date is selected
    if (!userInput) {
        resultEl.innerHTML = "⚠️ Please select your date of birth first!";
        resultEl.style.color = "red";
        return;
    }

    // Convert input to date object
    let birthDate = new Date(userInput);
    let today = new Date();

    // Initial age calculation
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust if birth month or day hasn’t occurred yet this year
    if (days < 0) {
        // Get days in previous month
        let prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
        months--;
    }

    if (months < 0) {
        months += 12;
        years--;
    }

    // Display the result
    resultEl.innerHTML = `🎉 Your Age is ${years} years, ${months} months, and ${days} days`;
    resultEl.style.color = "black";
}

// Event listener
calculateBtn.addEventListener('click', calculateAge);
