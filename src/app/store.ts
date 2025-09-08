import {configureStore} from "@reduxjs/toolkit";
import weatherSlice from "../features/weather/weatherSlice";


export const store = configureStore({ //Store создан с одним редьюсером weather; в состоянии state.weather будет содержаться все данные, которые обрабатывает weatherSlice
    reducer: {
        weather: weatherSlice
    }

})
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch