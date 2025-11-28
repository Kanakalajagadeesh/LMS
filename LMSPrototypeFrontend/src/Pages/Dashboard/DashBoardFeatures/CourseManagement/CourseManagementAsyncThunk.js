import { createAsyncThunk } from "@reduxjs/toolkit";
import { createNewCourse, getAllCourses, updateCourse,getActiveCourse } from "./CourseManagementApiService";

export const createCourseAsyncThunk = createAsyncThunk(
    'admin/createCourse', async ({courseData, role}, {rejectWithValue}) => {
        try{
            const response = await createNewCourse(courseData, role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Some error Occured during creating new course ", error)
        }
    }
)


export const getAllCoursesAsyncThunk = createAsyncThunk(
    'admin/getCourses', async (role, {rejectWithValue}) => {
        try{
            const response = await getAllCourses(role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Some error occured during fetching courses",error)
        }
    }
)

export const updateCourseAsyncThunk = createAsyncThunk(
    'admin/updateCourse', async ({courseData, role}, {rejectWithValue}) => {
        try{
            const response = await updateCourse(courseData, role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Some error occured during fetching courses",error)
        }
    }
)

export const getActiveCoursesAsyncThunk = createAsyncThunk(
    'admin/activeCourse', async({status,role}, {rejectWithValue}) => {
        console.log("Get Active Course Async Thunk function")
        try{
            const response = await getActiveCourse(status,role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Some error occured during fetching active courses",error)
        }
    } 
)