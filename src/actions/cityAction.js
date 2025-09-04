export const CHANGE_CITY = "CHANGE_CITY"; //Объявляется константа CHANGE_CITY — это строка, которая определяет тип действия (action type) для обновления цитаты в Redux.

export const changeCity = city => ({
    type: CHANGE_CITY,
    payload: city
})

const apiKey = "094b465cbf30e0efbe7d522b1035a18a";
const baseUrl = "https://api.openweathermap.org/data/2.5/weather";

export const fetchCity = (city) => { //fetchCity — thunk action creator, который возвращает функцию.
    return dispatch => {
        dispatch(changeCity("Loading...")) //Внутри функции вызывается dispatch с действием changeCity("Loading...") — уведомление, что запрос начался.
        const url = `${baseUrl}?q=${city}&units=metric&appid=${apiKey}`
        fetch(url) //запрос к API.
            .then(response => response.json())
            .then(data => {
                const weatherData = {
                    temperature: Math.floor(data.main.temp),
                    humidity: data.main.humidity,
                    windSpeed: data.wind.speed,
                    location: data.name,
                }
                dispatch(changeCity(weatherData))//Если данные успешно получены, вызывается dispatch с цитатой из ответа.
            })
            .catch(() => dispatch(changeCity("Failed to fetch..."))); //Если произошла ошибка, вызывается dispatch с сообщением об ошибке
    }
}