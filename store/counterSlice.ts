import { createSlice } from "@reduxjs/toolkit"; //were importing a helper fnc , it creates state, actions, reducer all in one place

//2) initialState just tells how ur app's data should look like when it starts, its just data sitting in memeory
const initialState = {  
    value: 0,
}; 

//3) create the slice
const counterSlice = createSlice({ 
    name: "counter", //just an id/label
    initialState,
    reducers: {  //a fnc that explains how state is allowed to change, we only define rules here
        increment(state){  //state is initalState
            state.value +=1;
        },
        decrement(state){
            if(state.value > 0){
                state.value -= 1;
            }
        },
        reset(state){
            state.value = 0;
        },
        incVal(state, action){
            state.value += action.payload;
        },
        decVal(state,action){
            state.value -= action.payload;
        }
    },
});

export const {increment,decrement,reset,incVal,decVal} = counterSlice.actions;
export default counterSlice.reducer;    //rulebook, default export ≠ name-sensitive