
// Get HTML elements
const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");
const convertButton = document.getElementById("convertBtn");
const result = document.getElementById("result");

// Convert temperature when button is clicked
convertButton.addEventListener("click", function () {

    const temperature = parseFloat(temperatureInput.value);
    const unit = unitSelect.value;

    // Validate empty or invalid input
    if (temperatureInput.value.trim() === "" || !Number.isFinite(temperature)) {
        result.innerHTML = "Please enter a valid temperature.";
        return;
    }

    let celsius;
    let fahrenheit;
    let kelvin;

    // Convert input to Celsius first
    if (unit === "celsius") {
        celsius = temperature;
    } 
    else if (unit === "fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } 
    else {
        celsius = temperature - 273.15;
    }

    // Validate absolute zero
    if (celsius < -273.15) {
        result.innerHTML = "Invalid temperature! Below absolute zero.";
        return;
    }

    // Convert Celsius to all units
    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;

    // Display results
    result.innerHTML = `
        <strong>Converted Results</strong><br>
        Celsius: ${celsius.toFixed(2)} °C<br>
        Fahrenheit: ${fahrenheit.toFixed(2)} °F<br>
        Kelvin: ${kelvin.toFixed(2)} K
    `;
});
