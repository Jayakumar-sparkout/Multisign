import { configureStore } from "@reduxjs/toolkit";
import functionName from "@/slice/transactionSlice";
import param from "@/slice/transactionSlice";


export const makeStore = ()=>{
    return configureStore({
        reducer:{
            functName: functionName,
            paramName: param
        }
    })
}

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore['getState']>;

export type AppDispatch = AppStore['dispatch'];
