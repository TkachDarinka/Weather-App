import {applyMiddleware, createStore} from "redux";
import {weatherReducer} from "../reducer/weatherReducer.js";
import {thunk} from "redux-thunk";
import {logger} from "redux-logger/src";


const initialStore={
    city:"Stuttgart",
    weatherData: null
}

export const store = createStore(weatherReducer, initialStore,applyMiddleware(thunk, logger));