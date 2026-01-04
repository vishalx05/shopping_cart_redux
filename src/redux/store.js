import { configureStore } from "@reduxjs/toolkit";
import searchReducer from './features/searchSlice'
import { ServerRouter } from "react-router-dom";
export const store=configureStore({
    reducer:{
        search:searchReducer
    }
})