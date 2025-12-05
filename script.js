let cityName = document.getElementById('cityName')
let btn = document.getElementById('btn')
const API = '0ab8e13ba35dbfd6c88a04659f9cc568'   // твой ключ

const getWeather = () => {

    if (cityName.value.trim() === "") {
        alert("Город жазыңыз!")
        return
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName.value}&units=metric&lang=ru&appid=${API}`)
        .then(result => result.json())
        .then(data => {
            console.log(data)   // для проверки в консоли
            showWeather(data)
        })
        .catch(err => console.log("Error:", err))
}

function showWeather(data) {
    let output = document.getElementById('output')

    if (data.cod === "404") {
        output.innerHTML = `<p style="color:red;">Город не найден!</p>`
        return
    }

    output.innerHTML = `
        <h2>${data.name}</h2>
        <p>Температура: ${Math.round(data.main.temp)}°C</p>
        <p>Ощущается как: ${Math.round(data.main.feels_like)}°C</p>
        <p>Погода: ${data.weather[0].description}</p>
        <p>Влажность: ${data.main.humidity}%</p>
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
    `
}

