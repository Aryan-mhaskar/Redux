import { createSlice } from "@reduxjs/toolkit";

const SearchSlice = createSlice({
    name: "Search",
    initialState: {
        query: '',
        activeTab: 'Photos',
        results: [],
        loading: false,
        error: null,
        page: 1
    },
    reducers: {
        setQuery(state, actions) {
            state.query = actions.payload
        },
        setActiveTab(state, actions) {
            state.activeTab = actions.payload
            state.page = 1
        },
        setresults(state, actions) {
            state.results = actions.payload
            state.loading = false
        },
        setloading(state) {
            state.loading = true
            state.error = null
        },
        seterror(state, actions) {
            state.error = actions.payload
            state.loading = false
        },
        clearResults(state) {
            state.results = []
        },
        setPage(state, action) {
            state.page = action.payload
        }
    }
})

export const { setQuery, setActiveTab, setresults, setloading, seterror, clearResults, setPage } = SearchSlice.actions

export default SearchSlice.reducer
