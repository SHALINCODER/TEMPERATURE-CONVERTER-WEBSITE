const temp = document.getElementById('temp'); //input field
const toCelsius = document.getElementById('toCelsius'); //radio button
const toFahrenheit = document.getElementById('toFahrenheit'); //radio button

const convertBtn = document.getElementById('convertBtn'); //convert button
const result = document.getElementById('result');

convertBtn.onclick = () => {
    let temperature = Number(temp.value);
    if (toCelsius.checked) {
        // Fahrenheit to Celsius
        let celsius = (temperature - 32) * 5 / 9;
        result.textContent = `${temperature}°F is equal to ${celsius.toFixed(2)}°C`;

    } else if (toFahrenheit.checked) {
        // Celsius to Fahrenheit
        let fahrenheit = (temperature * 9 / 5) + 32;
        result.textContent = `${temperature}°C is equal to ${fahrenheit.toFixed(2)}°F`;
    } else {
        alert('Please select a conversion type.');
    }
}