
// Select HTML elements
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

// Create search message
const searchMessage = document.createElement("p");
searchMessage.id = "search-message";
searchMessage.setAttribute("aria-live", "polite");

searchForm.insertAdjacentElement("afterend", searchMessage);

// Handle search button
searchForm.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get city name
    const city = cityInput.value.trim();

    // Validate input
    if (city === "") {
        searchMessage.textContent = "Please enter a city name.";
        searchMessage.style.color = "red";
        return;
    }

    // Display search message
    searchMessage.textContent =
        `You searched for ${city}. Live weather data is not available yet.`;

    searchMessage.style.color = "#176B73";
});

// Clear message while typing
cityInput.addEventListener("input", function() {
    searchMessage.textContent = "";
});
