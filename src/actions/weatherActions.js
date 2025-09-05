import {api_key, base_url} from "../utils/constants.js";

export const SET_WEATHER = "SET_WEATHER";

export const setWeather = (weather) => ({
    type: SET_WEATHER,
    payload: weather
})

// const getWeather = async city => {
//     try {
//         const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
//         const data = await response.json();
//         setWeatherInfo({
//             city: data.name,
//             temp: data.main.temp,
//             pressure: data.main.pressure
//         })
//     } catch (e) {
//         console.log(e.message);
//     }
// }

export const fetchWeather = (city) => {
    return (dispatch) => {
        fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`)
            .then(response => response.json())
            .then(data => {
                dispatch(setWeather({
                    city: data.name,
                    temp: data.main.temp,
                    pressure: data.main.pressure
                }))
            })
            .catch(e => {
                console.log(e);
                dispatch(setWeather({
                    city: "Enter correct city name",
                    temp: NaN,
                    pressure: NaN
                }))
            })
    }
}