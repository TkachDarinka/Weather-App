import {applyMiddleware, legacy_createStore as createStore} from "redux";
import {thunk} from "redux-thunk";
import {logger} from "redux-logger/src";
import {weatherReducer} from "../reducers/weatherReducer.js";


export const store = createStore(weatherReducer,
    applyMiddleware(thunk, logger));