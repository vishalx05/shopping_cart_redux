import { createSlice } from "@reduxjs/toolkit";

const productDetailSlice=createSlice({
    name:"product",
    initialState:null,
    reducers:{
        addProduct:(state,action)=>{
            state=action.payload
            return state
        }
    }
})

export const {addProduct}=productDetailSlice.actions;
export default productDetailSlice.reducer