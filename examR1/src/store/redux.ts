import { createSlice } from "@reduxjs/toolkit";

interface User {
    id: number,
    age: number
}

interface dataState {
    redux: User[]
}

let initialState : dataState = {
    redux: [
        {
            id: 1,
            age: 17
        },
        {
            id: 2,
            age: 18
        }
    ]
}

export let dataSlice = createSlice({
    name: 'redux',
    initialState,
    reducers: {
        reduxDelete: (state, {payload}) => {
            state.redux = state.redux.filter((el) => el.id != payload)
        },
        reduxAdd: (state, {payload}) => {
            state.redux = [...state.redux,payload]
        },
        reduxEdit: (state, {payload}) => {
            state.redux = state.redux.map((el) => el.id == payload.id ? {...el, ...payload} : el)
        }
    }
})

export let { reduxDelete, reduxAdd, reduxEdit } = dataSlice.actions

export default dataSlice.reducer