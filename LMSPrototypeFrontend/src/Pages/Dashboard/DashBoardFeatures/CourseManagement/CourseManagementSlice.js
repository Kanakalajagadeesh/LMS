import { createSlice } from "@reduxjs/toolkit";
import { 
    createCourseAsyncThunk, 
    getActiveCoursesAsyncThunk, 
    getAllCoursesAsyncThunk,
    updateCourseAsyncThunk
} from "./CourseManagementAsyncThunk";

const initialState = {
    loading : false,
    error : false,
    success : false,
    message : null,
    courses : [],
    activeCourses : []
}

const CourseManagementSlice = createSlice({
    name : "CourseManagement",
    initialState : initialState,
    reducers : {},
    extraReducers : (builder) => {
        builder.addCase(createCourseAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(createCourseAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.success = true;
            state.message = "New Course Added";
            state.courses = action.payload;
            console.log(action.payload)
        })
        .addCase(createCourseAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.success = false;
            state.message = "Not able to add New Course";
            console.log(action.payload)
        })
        // fetch all courses
        .addCase(getAllCoursesAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(getAllCoursesAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.success = true;
            state.message = "New Course Added";
            state.courses = action.payload
            console.log(state.courses)
        })
        .addCase(getAllCoursesAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.success = false;
            state.message = "Not able to add New Course";
            console.log(action.payload)
        })
        // update Course
        .addCase(updateCourseAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(updateCourseAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.success = true;
            state.message = "Course updated";
            state.courses = action.payload
            console.log(state.courses)
        })
        .addCase(updateCourseAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.success = false;
            state.message = "Not able to update New Course";
            console.log(action.payload)
        })
        // active course
        .addCase(getActiveCoursesAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(getActiveCoursesAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            state.error = false;
            state.success = true;
            state.message = "Active Course updated";
            state.activeCourses = action.payload
            console.log(state.courses)
        })
        .addCase(getActiveCoursesAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = true;
            state.success = false;
            state.message = "Not able to get active Course";
            console.log(action.payload)
        })
    } 
})


export default CourseManagementSlice.reducer;