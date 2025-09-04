import {CHANGE_CITY} from "../actions/cityAction.js";

export const weatherReducer = (state, action) => {
    switch (action.type) {
        case CHANGE_CITY: //проверяем, если тип действия равен CHANGE_CITY
            return {
                ...state,
                city: action.payload
            }
        /*
        return { ...state, quote: action.payload } — возвращаем новый объект состояния:
        ...state — создаём поверх нового объекта копию всего текущего состояния (иммутабельно).
        city: action.payload — обновляем поле city новым значением из payload действия.
         */
        default:
            return state;
    }
}