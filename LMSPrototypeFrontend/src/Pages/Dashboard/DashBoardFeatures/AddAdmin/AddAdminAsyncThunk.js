import { createAsyncThunk } from "@reduxjs/toolkit";
import { getEmployees, changeUserRole } from "./AddAdminApiService";

export const getEmployessAdminAsyncThunk = createAsyncThunk(
    'admin/getEmployees-admin', async(role, {rejectWithValue}) => {
        console.log("Async thunk service")
        try{
            const response = await getEmployees(role)
            console.log(response)
            return response
        }catch(error){
            return rejectWithValue("Unexpected Error Occurred ",error)
        }
    }
)

export const manageAdminAsyncThunk = createAsyncThunk(
    'admin/manageAdmin',
    async({empId, makeAdmin, role}, {rejectWithValue}) => {
       try{
            const response = await changeUserRole({empId, makeAdmin}, role);
            console.log(response)
            if(response != null){
                console.log(empId, makeAdmin, role)
                return response;
            }else{
                throw new Error("Response not found")
            }
       }catch(error){
            return rejectWithValue("Unexpected error",error)
       }
    }
)