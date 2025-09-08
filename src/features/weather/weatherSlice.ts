import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/fetchWeather";


const weatherSlice = createSlice({
    name: 'weather',
    initialState: {
        city: "",
        temp: 0,
        pressure: 0,
    },
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchWeather.pending, () => "Pending...")
            .addCase(fetchWeather.rejected, () => "Failed to fetch...")
            .addCase(fetchWeather.fulfilled, (_state, action) => action.payload)
    }
})


export default weatherSlice.reducer;