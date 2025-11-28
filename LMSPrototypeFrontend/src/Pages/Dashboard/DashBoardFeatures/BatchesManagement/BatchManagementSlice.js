import { createSlice } from "@reduxjs/toolkit";
import { createBatchAsyncThunk, getActiveCoursesInBatchesAsyncThunk, getBatchesAsyncThunk, getTrainerNamesAsyncThunk } from "./BatchManagementAsyncThunk";
import { getBatches } from "./BatchManagementApiService";

const initValue = {
    loading : false,
    error : false,
    success : false,
    message : null,
    batches : [],
    activeCourse : [],
    trainers : []
}

const batchManagementSlice = createSlice({
    name : "batchManagement",
    initialState : initValue,
    reducers : {},
    extraReducers : (builder) => {
        builder
        .addCase(getActiveCoursesInBatchesAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(getActiveCoursesInBatchesAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            console.log(action.payload)
            state.activeCourse = action.payload;
            state.success = true;
        })
        .addCase(getActiveCoursesInBatchesAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            console.log(action.payload);
            state.error = true;
            state.message = action.payload;
        })
        // add batch
        .addCase(createBatchAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.message = null;
            state.success = false;
        })
        .addCase(createBatchAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.success = true;
            state.error = false;
            console.log(action);
            state.batches = action.payload;
        })
        .addCase(createBatchAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.message = action.payload;
        })
        // get Trainers
        .addCase(getTrainerNamesAsyncThunk.pending, (state) => {
            state.loading = true;
            state.success = false;
            state.error = false;
            state.message = false;
        })
        .addCase(getTrainerNamesAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            const trainersData = action.payload;
            if(trainersData?.length > 0 ){
                state.trainers = trainersData.map((trainer) => trainer.firstName +" "+ trainer.middleName +" "+ trainer.lastName)
            }
            state.error = false;
        })
        .addCase(getTrainerNamesAsyncThunk.rejected, (state, action) => {
            console.log(action.payload);
            state.error = true;
            state.message = action.payload;
        })
        // fetching batch records
        .addCase(getBatchesAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(getBatchesAsyncThunk.fulfilled, (state, action) => {
            console.log(action.payload)
            state.loading = false;
            state.error = false;
            console.log(action.payload)
            const databaseData = action.payload
            const updatedData = databaseData.map(
                (batch) => {
                    if(batch?.course != null){
                        batch.course = batch.course.courseName
                    }
                    
                    return batch
                }
            )
            state.batches = updatedData;
        })
        .addCase(getBatchesAsyncThunk.rejected, (state, action) => {
            state.message = action.payload;
            state.error = true;
            state.loading = false;
        })
    }
})


export default batchManagementSlice.reducer