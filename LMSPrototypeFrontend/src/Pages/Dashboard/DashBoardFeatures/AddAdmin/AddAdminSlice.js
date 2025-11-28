import { createSlice } from "@reduxjs/toolkit";
import { getEmployessAdminAsyncThunk, manageAdminAsyncThunk } from "./AddAdminAsyncThunk";


const initValue = {
    loading : false,
    success : false,
    error : false,
    employees : [],
    message : null
}


const AddAdminSlice = createSlice({
    name : "AddAdmin",
    initialState : initValue,
    reducers : {
        resetAddAdminStatus : (state) =>  {
            state.loading = false;
            state.success = false;
            state.message = null;
            state.error = false;
        }
    },
    extraReducers : (builder) => {
        builder.addCase(getEmployessAdminAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.message = false;
            state.success = false;
        })
        .addCase(getEmployessAdminAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.message = "Employee Records found"
            state.employees = action.payload
        })
        .addCase(getEmployessAdminAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.message = action.payload;
        })
        // manage admin
        .addCase(manageAdminAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(manageAdminAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;
            state.employees = action.payload;
            console.log(action.payload)
        })
        .addCase(manageAdminAsyncThunk.rejected, (state, action) => {
            state.error = true;
            state.loading = false;
            state.message = action.payload;
            console.log(action.payload);
        })
    }
})


export default AddAdminSlice.reducer;

export const {resetAddAdminStatus} = AddAdminSlice.actions