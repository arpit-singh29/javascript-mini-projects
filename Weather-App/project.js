const input = document.querySelector("input");
const btn = document.querySelector("#btn");
const dis = document.querySelector("#dis");


btn.addEventListener("click", async() => {
    btn.disabled = true;
    let city = input.value;
    dis.innerHTML = "Fetching Weather....";
    // Geocoding API URL....
    let url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5&language=en&format=json`;

    let response = await fetch(url);
    let data = await response.json();

    if(!data.results){                         // If data.results does NOT exists....
        dis.innerHTML = "City not found";
        btn.disabled = false;
        return;
    }

    // Extracting latitude and longitude....
    let data_lat = data.results[0].latitude;
    let data_long = data.results[0].longitude;

    // Weather API URL....
    let weather_url = `https://api.open-meteo.com/v1/forecast?latitude=${data_lat}&longitude=${data_long}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`;

    let info = await fetch(weather_url);
    let actual = await info.json();

    let output = "";

    // // Current Data....
    // output += `
    // Temperature : ${actual.current.temperature_2m}
    // Humidity : ${actual.current.relative_humidity_2m}
    // Wind Speed : ${actual.current.wind_speed_10m}
    // `;

    output += `
    <div class="current-card">
        <h2>🌤️ Current Weather</h2>
        <p>🌡️ <strong>Temperature:</strong> ${actual.current.temperature_2m}°C</p>
        <p>💧 <strong>Humidity:</strong> ${actual.current.relative_humidity_2m}%</p>
        <p>💨 <strong>Wind Speed:</strong> ${actual.current.wind_speed_10m} km/h</p>
    </div>

    <h2 class="hour-title">🕒 24 Hour Forecast</h2>
    `;
    output += `<div class="hour-container">`;

    // // Hourly Data....
    for (let i=0; i<24; i++){    
        let date = new Date(actual.hourly.time[i]);
        let hour = date.getHours();
        let newHour = hour % 12;
        newHour = newHour === 0 ? 12 : newHour;
        let ampm = hour >= 12 ? "PM" : "AM";           // Ternary Operator....
        let timeString = `${newHour} ${ampm}`;

        // output += `
        // Time : ${timeString}
        // Temperature : ${actual.hourly.temperature_2m[i]}
        // Humidity : ${actual.hourly.relative_humidity_2m[i]}
        // Wind Speed : ${actual.hourly.wind_speed_10m[i]}
        // `;

        output += `
        <div class="hour-card">
            <h3>🕒 ${timeString}</h3>
            <p>🌡️ <strong>Temperature:</strong> ${actual.hourly.temperature_2m[i]}°C</p>
            <p>💧 <strong>Humidity:</strong> ${actual.hourly.relative_humidity_2m[i]}%</p>
            <p>💨 <strong>Wind Speed:</strong> ${actual.hourly.wind_speed_10m[i]} km/h</p>
        </div>
        `;
    }
    output += `</div>`;
    dis.innerHTML = output;
    btn.disabled = false;
    
});

