import React, {useContext, useEffect, useState} from 'react';
import {FaSearch} from "react-icons/fa";
import {WeatherContext} from "../../utils/useContext.jsx";

const Info = () => {
    const [city, setCity] = useState("");
    const {setWeatherData} = useContext(WeatherContext);

    const apiKey = "094b465cbf30e0efbe7d522b1035a18a";
    const baseUrl = "https://api.openweathermap.org/data/2.5/weather";


    const search = async (city) => {
        if (city === "") {
            alert("City name is empty!");
            return;
        }
        try {
            const url = `${baseUrl}?q=${city}&units=metric&appid=${apiKey}`;
            const response = await fetch(url);
            const data = await response.json();
            setWeatherData({
                temperature: Math.floor(data.main.temp),
                humidity: data.main.humidity,
                windSpeed: data.wind.speed,
                location: data.name,
            })
        } catch (error) {
            console.error('ERROR', error);
        }
    }
    useEffect(() => {
        search(["Stuttgart"])
    }, []);

    return (
        <div className="weather">
            <h1> Weather application</h1>
            <p>Your city weather</p>
            <div className="search"
                 style={{display: 'flex', gap: '20px', alignItems: "center", justifyContent: "center"}}>
                <input style={{color: "white"}} type="text" placeholder="Search"
                       value={city}
                       onChange={(e) => setCity(e.target.value)}/>
                <FaSearch onClick={() => search(city)} style={{
                    color: "white",
                    fontSize: "25px",
                    padding: "5px",
                    cursor: "pointer",
                }}/>
            </div>
        </div>
    );
};
//TODO стили и разметка
export default Info;