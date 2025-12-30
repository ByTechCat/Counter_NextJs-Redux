"use client";

import { Provider } from "react-redux"; //provider is a react component-> take a redux store n share w react
import { store } from "../store/store";

export default function ReduxProvider({
    children,
}: {
    children: React.ReactNode; //basically whatevr is inside that compoennet, app is the child
}){
    //we tell raect this is the gobal redux store, anyone inside can use it
return <Provider store={store}> 
    {children}
</Provider>
}
