import { configureStore } from "@reduxjs/toolkit";
import searchReducer from './features/searchSlice'
import collectionReducer from './features/collectionSLice'

import productDetailSlice from './features/productDetailSlice'
export const store=configureStore({
    reducer:{
        search:searchReducer,
        product:productDetailSlice,
        collection:collectionReducer
    }
})