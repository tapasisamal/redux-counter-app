import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const initialState = {
    counters: []
}

const counterSlice = createSlice({
    name: "counter",
    initialState,

    reducers:{
        addCounter: (state) => {
            state.counters.push({
                id : Date.now(),
                value : 0
            })
        },

        deleteCounter: (state, action) => {
            state.counters = state.counters.filter((c) => c.id !== action.payload)
        },

        increment: (state, action) => {
            const counter = state.counters.find((c) => c.id === action.payload)

            if(counter){
                counter.value += 1
            }
        },

        decrement: (state, action) => {
            const counter = state.counters.find((c) => c.id === action.payload)

            if(counter && counter.value > 0){
                counter.value -= 1
            }
        },

        reset: (state, action) => {
            const counter = state.counters.find((c) => c.id === action.payload)

            if(counter){
                counter.value = 0
            }
        }
    }
})

export const {addCounter, increment, decrement, deleteCounter, reset} = counterSlice.actions
export default counterSlice.reducer