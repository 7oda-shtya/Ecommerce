import { createSlice } from "@reduxjs/toolkit";


const initialSearch = {
	searchTerm: "",
	pageResults: [],
};

const searchSlice = createSlice({
	name: "search",
	initialState: initialSearch,
	reducers: {
		setSearchTerm: (state, action) => {
			state.searchTerm = action.payload;
		},
		setPageResults: (state, action) => {
			state.pageResults = action.payload;
		},
	},
});

export const { setSearchTerm, setPageResults } = searchSlice.actions;
export default searchSlice.reducer;