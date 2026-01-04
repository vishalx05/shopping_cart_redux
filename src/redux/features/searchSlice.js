import { createSlice } from "@reduxjs/toolkit";
const searchSlice=createSlice({
    name:"search",
    initialState:{
        query:'',
        result:[],
        loading:false,
        error:null,
        activeTab:''
    },
    reducers:{
        setQuery:(state,action)=>{
            state.query=action.payload;
        }
        ,
        setResult:(state,action)=>{
            state.result=action.payload;
        },
        setLoading:(state)=>{
            state.loading=true,
            state.error=null

        },
        setLoadingFalse:(state)=>{
            state.loading=false

        },
        setError:(state,action)=>{
            state.error=action.payload
            state.loading=false
        },
        setActiveTab:(state,action)=>{
            state.activeTab=action.payload
        },
        clearResult:(state)=>{
            state.result=[]
        }

    }
})

export const {setQuery,setResult,setLoading,setError,setActiveTab,clearResult,setLoadingFalse}=searchSlice.actions;
export default searchSlice.reducer;