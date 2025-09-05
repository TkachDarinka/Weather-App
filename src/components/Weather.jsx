import {useSelector} from "react-redux";

const Weather = () => {
    const weather = useSelector(state => state.weather);

    return (
        <div className={'infoWeath'}>
            <p>Location: {weather.city}</p>
            <p>Temp: {weather.temp}</p>
            <p>Pressure: {weather.pressure}</p>
        </div>
    );
};


export default Weather;
