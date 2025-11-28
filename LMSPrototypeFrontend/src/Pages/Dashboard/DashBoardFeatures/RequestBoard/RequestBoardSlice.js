import { createSlice } from "@reduxjs/toolkit";
import { getEmployeeRequestAsyncThunk, approveEmployeeAsyncThunk } from "./RequestBoardAsyncThunk";

const initialState = {
    loading : false,
    error : false,
    employees : [],
    message : null,
    success : false
}

const  RequestBoardSlice = createSlice({
    name : 'RequestBoardSlice',
    initialState : initialState,
    reducers : {
        resetStatus : (state) => {
            state.loading = false,
            state.error = false,
            state.message = null,
            state.success = false
        }
    },
    extraReducers : (builder) => {
        builder
        // approval part
        .addCase(approveEmployeeAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.message = null;
            state.success = false;
        })
        .addCase(approveEmployeeAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            console.log(action.payload)
            state.employees = action.payload
        })
        .addCase(approveEmployeeAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.message = action.payload
        })
        // fetching
        .addCase(getEmployeeRequestAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.message = null;
        })
        .addCase(getEmployeeRequestAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            console.log(action.payload)
            state.employees = action.payload
        })
        .addCase(getEmployeeRequestAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.message = action.payload
        })
    }
})

export default RequestBoardSlice.reducer;

export const {resetStatus} = RequestBoardSlice.actions;