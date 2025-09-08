import * as React from 'react';
import {useState} from "react";
import {fetchWeather} from "../features/api/fetchWeather";
import {useAppDispatch} from "../app/hooks";


const Form = () => {
    const [city, setCity] = useState('');
    const dispatch = useAppDispatch();

    const getCity = (e: React.FormEvent<HTMLFormElement>) => { //React.FormEvent — это тип события формы в React, а дженерик <HTMLFormElement> уточняет, что событие связано именно с HTML-формой (<form>)
        e.preventDefault();
        dispatch(fetchWeather(city))
        setCity("");
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => { // обработка изменения в поле ввода
        setCity(e.target.value); //установка нового значения city из поля ввода
    }

    return (
        <form onSubmit={getCity}>
            <input type={'text'} placeholder='City' value={city} onChange={handleChange}/>
            <button type='submit'>Get weather</button>
        </form>
    );
};


export default Form;
