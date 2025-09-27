/*--------------- access html class -----------------*/

let search = document.querySelector(".search")
let btn = document.querySelector(".btn")
let base_url = "https://api.openweathermap.org/data/2.5/weather?q="
let apiKey = "d1845658f92b31c64bd94f06f7188c9c"
let city = ""

let humidity =document.querySelector(".humidity")
let visibility = document.querySelector(".visibility")
let temp = document.querySelector(".temp")
let weather = document.querySelector(".weather")
let iconImg = document.querySelector(".icon");


/*--------------- button click -----------------*/


btn.addEventListener("click", () => {
    city = search.value;
    getData(city, apiKey).then((data1) => {
        humidity.textContent = `${data1.humidity}%`;
        visibility.textContent = `${(data1.visibility / 1000).toFixed(1)} km`;  
        temp.textContent = `${data1.temp}°C`
        weather.textContent = data1.weather
        iconImg.src = `https://openweathermap.org/img/wn/${data1.icon}@2x.png`;
    })
})


/*--------------- async function -----------------*/


async function getData(city, apiKey) {
    let base_url = "https://api.openweathermap.org/data/2.5/weather?q="
    let ogApi = `${base_url}${city}&appid=${apiKey}`
    let rData = await fetch(ogApi)
    let data = await rData.json();
    console.log(data);

    return {

        temp: parseInt(data.main.feels_like - 273.15),
        humidity: data.main.humidity,
        visibility: data.visibility,
        weather:data.weather[0].description,
        icon: data.weather[0].icon,
    }
}