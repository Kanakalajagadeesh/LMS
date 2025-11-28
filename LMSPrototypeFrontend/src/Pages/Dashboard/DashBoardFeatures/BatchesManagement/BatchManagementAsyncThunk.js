import { createAsyncThunk } from "@reduxjs/toolkit";
import { getActiveCourse } from "../CourseManagement/CourseManagementApiService";
import { createBatch, getBatches, getTrainers } from "./BatchManagementApiService";


export const getActiveCoursesInBatchesAsyncThunk = createAsyncThunk(
    'admin/activeBatchesCourse', async({status,role}, {rejectWithValue}) => {
        console.log("Get Active Course Async Thunk function")
        console.log(status, role)
        try{
            const response = await getActiveCourse(status,role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Some error occured during fetching active courses",error)
        }
    } 
)

export const createBatchAsyncThunk = createAsyncThunk(
    'admin/createBatch', async({data, role}, {rejectWithValue}) => {
        console.log("add batch Async Thunk function")
        console.log(data, role)
        try{
            const response = await createBatch(data,role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Some error occured during fetching active courses",error)
        }
    }
)

export const getTrainerNamesAsyncThunk = createAsyncThunk(
    'admin/batchManagement/getTrainers',
    async(role, {rejectWithValue}) => {
        const response = await getTrainers(role)
        console.log(response)
        return response
    }
)

export const getBatchesAsyncThunk = createAsyncThunk(
    'admin/batchManagement/getBatches',
    async(role, {rejectWithValue}) => {
        const response = await getBatches(role)
        console.log(response)
        return response;
    }
)