import { createSlice } from "@reduxjs/toolkit";

const SearchSlice = createSlice({
    name: "Search",
    initialState:{
        query:'',
        activeTab:'photos',
        results:[],
        loading:false,
        error:null
    },
    reducers:{
        setQuery(state,actions){
            state.query=actions.payload
        },
        setActiveTab(state,actions){
            state.activeTab=actions.payload
        },
        setresults(state,actions){
            state.results=actions.payload
        },
        setloading(state,actions){
            state.loading=actions.payload
        },
        seterror(state,actions){
            state.error=actions.payload
        },
    }
})