import {SET_WEATHER} from "../actions/weatherActions.js";

const defaultState = {
    weather: {}
}

export const weatherReducer = (state = defaultState, action) => {
    switch (action.type) {
        case SET_WEATHER:
            return {...state, weather: action.payload};
        default:
            return state;
    }
}