import React, {useContext} from 'react';
import {LiaTemperatureLowSolid} from "react-icons/lia";
import {WiHumidity} from "react-icons/wi";
import {BsWind} from "react-icons/bs";
import {WeatherContext} from "../../utils/useContext.jsx";


const Data = () => {
    const {weatherData} = useContext(WeatherContext);
    if (!weatherData) return null;

    return (
        <div className="weather-data">
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                marginBottom: '25px'
            }}>
                <LiaTemperatureLowSolid size={50}/>
                <p style={{fontSize: "40px", lineHeight: "1",}}>{weatherData.temperature}°C</p>
                <p style={{fontSize: "30px", lineHeight: "1"}}>{weatherData.location}</p>
            </div>
            <div style={{display: "flex", width: "100%", justifyContent: "space-evenly"}}>
                <div>
                    <WiHumidity size={50}/>
                    <p style={{fontSize: "40px", lineHeight: "1",}}>{weatherData.humidity}%</p>
                    <span style={{fontSize: "20px", lineHeight: "1"}}>Humidity</span>
                </div>
                <div>
                    <BsWind size={50}/>
                    <p style={{fontSize: "40px", lineHeight: "1",}}>{weatherData.windSpeed}</p>
                    <span style={{fontSize: "20px", lineHeight: "1"}}>Wind speed</span>
                </div>
            </div>
        </div>
    );
};
//TODO стили и разметка
export default Data;