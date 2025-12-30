import { configureStore } from "@reduxjs/toolkit"; //creates redux store
import counterReducer from "./counterSlice" //Import the DEFAULT thing from counterSlice and call it counterReducer 


export const store = configureStore({ //create the global data container
    reducer: { //it tells -> these r diff pices of my app's state
    counter : counterReducer, //a js obj, counter-> keyname in global state, counterreducer-> fnc that controls it
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;



 //store-> holds all app data 