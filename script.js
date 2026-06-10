
async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const apiKey = "776d72f3e851c854754ff90fb2ea5790";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();
    
const weatherMain = data.weather[0].main;

if(weatherMain === "Clear"){
    document.getElementById("weatherIcon").innerText = "☀️";
}

else if(weatherMain === "Clouds"){
    document.getElementById("weatherIcon").innerText = "☁️";
}

else if(weatherMain === "Rain"){
    document.getElementById("weatherIcon").innerText = "🌧️";
}

else if(weatherMain === "Thunderstorm"){
    document.getElementById("weatherIcon").innerText = "⛈️";
}

else if(weatherMain === "Snow"){
    document.getElementById("weatherIcon").innerText = "❄️";
}

else{
    document.getElementById("weatherIcon").innerText = "🌤️";
}
    console.log(data);

    if(data.cod == "404"){
        
       document.getElementById("cityName").innerText =
               "❌ City not found";


        return;
    }

    document.getElementById("cityName").innerText =
    data.name;

    document.getElementById("temperature").innerText =
    `Temperature: ${data.main.temp}°C`;

    document.getElementById("description").innerText =
    `Weather: ${data.weather[0].description}`;

    document.getElementById("humidity").innerText =
    `Humidity: ${data.main.humidity}%`;
}

document.getElementById("cityInput")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        getWeather();
    }

});

function updateDateTime(){

    const now = new Date();

    document.getElementById("dateTime")
    .innerText = now.toLocaleString();

}

setInterval(updateDateTime, 1000);

updateDateTime();



