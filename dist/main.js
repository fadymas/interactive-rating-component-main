// All rating buttons (1–5)
const ratingButtons = document.querySelectorAll(".rating__rate-button");

// The selected rating value (will be set on click)
let selectedRating;

// Form submit button
const submitButton = document.querySelector(".submit-btn");

// "Thank You" section (shown after submit)
const thanksSection = document.querySelector(".main__thanks");

// Element to display the selected rating inside the "Thank You" message
const ratingMessage = document.querySelector("#selected-rating");

// Rating form container
const ratingForm = document.querySelector("form");


// Attach click event to each rating button
ratingButtons.forEach((button) => {
    button.addEventListener("click", () => {
        ratingButtons.forEach((btn) => btn.classList.remove("rating__rate-button--active"));

        button.classList.add("rating__rate-button--active");

        selectedRating = Number(button.dataset.rate);
    });
});


function handleSubmit(event) {
    event.preventDefault();

    // Only proceed if the user selected a rating
    if (selectedRating !== undefined) {
        // Hide rating form
        ratingForm.classList.add("hidden");
        ratingForm.classList.remove("flex");

        // Show "Thank You" section
        thanksSection.classList.remove("hidden");
        thanksSection.classList.add("flex");

        // Update message with the selected rating
        ratingMessage.innerText = selectedRating;
    }
}

submitButton.addEventListener("click", handleSubmit);
