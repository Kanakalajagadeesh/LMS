import { createAsyncThunk } from '@reduxjs/toolkit'
import React from 'react'
import { approveEmployeeRequest, getEmployeeRequest } from './RequestBoard'

export const approveEmployeeAsyncThunk = createAsyncThunk(
    'admin/approveRequest', async ({empId,role}, {rejectWithValue}) => {
        console.log(empId, role)
        const response = await approveEmployeeRequest(empId, role);
        console.log(response)
        if(response.status == 200){
            setTimeout(async() => {
                const updatedEmployeeRequests = await getEmployeeRequest(role)
                console.log(updatedEmployeeRequests)
                return updatedEmployeeRequests
            }, 100)
        }else{
            return rejectWithValue("Unknow error");
        }
    }
)

export const getEmployeeRequestAsyncThunk = createAsyncThunk(
    'admin/getEmployeeRequest', async (role) => {
        const response = await getEmployeeRequest(role)
        console.log(response)
        return response
    }
)