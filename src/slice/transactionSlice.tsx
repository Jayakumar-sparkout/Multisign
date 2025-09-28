'use client'
import {createSlice,PayloadAction} from '@reduxjs/toolkit'
interface transaction{
    functionName: string[],
    params:string[],
    
}

const initialState : transaction={
    functionName:[],
    params:[]
}

export const TransactionSlice = createSlice({
      name:'trans',
      initialState,
      reducers:{
        setFunctName:(state,action:PayloadAction<string>)=>{
          state.functionName.push(action.payload)
        },
        setParams:(state,action:PayloadAction<string>)=>{
          state.params.push(action.payload)
        }
      }
})

export const {setFunctName,setParams} = TransactionSlice.actions;
export default TransactionSlice.reducer;