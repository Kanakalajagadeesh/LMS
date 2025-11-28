import { createAsyncThunk } from "@reduxjs/toolkit";
import { addEmployeeToRegistry,  getEmployeeRegistry, getEmployeesData,manageAdminRole } from "../../App/API/Admin/Users";
import { api } from "../../App/ApiServices";


// export const addEmployeeToRegistryAsyncThunk = createAsyncThunk("admin/add",
//     async ({data, role}, { rejectWithValue }) => {
//         try {
//             console.log("EmployeeSyncThunk called with data:", data);
//             if (!data) {
//                 throw new Error("Employee data is missing");
//             }
//             const {email, isActive, isAdmin, empId, firstName, lastName, middleName} = data;
//             const fullName = `${firstName} ${middleName} ${lastName}`;
//             const formattedData = {email, isActive, isAdmin, empId, fullName};

//             // stoing the data
//             const response = await addEmployeeToRegistry(formattedData, role);
//             console.log("Employee API response:", response);
//             return response.data;
//         } catch (error) {
//             console.error("Error occurred in EmployeeSyncThunk:", error);
//             return rejectWithValue(error.message);
//         }
//     }
// );

// export const getEmployeeRegistryAsyncThunk = createAsyncThunk("admin/getEmployeesRegistry",
//     async (role, { rejectWithValue }) => {
//         try{
//             console.log("getEmployeeRegistryAsyncThunk called with role:", role);
//             if (!role) {
//                 throw new Error("User role is missing");
//             }
//             const response = await getEmployeeRegistry(role);
//             console.log("getEmployeeRegistry API response:", response);
//             return response;
//         }catch(error){
//             console.error("Error occurred in getEmployeeRegistryAsyncThunk:", error);
//             return rejectWithValue(error.message);
//         }
//     }
// )

// export const getEmployeeRequestsAsyncThunk = createAsyncThunk('admin/getEmpRequests',
//     async (role, {rejectWithValue}) => {
//         console.log("inside the getEmployee Request thunk");
//         try{
//             if(!role){
//                 throw new Error("User role not found");
//             }
//             const response = await getEmployeeRequests(role);
//             console.log("Get Employee Requests : ", response);
//             return response;
//         }catch(error){
//             console.error("Error Occured during fetching requests", error);
//             return rejectWithValue(error.message);
//         }
//     }
// )

// export const approveEmployeeRequestAsyncThunk = createAsyncThunk('admin/approveRequest',
//     async ({empId, role}, {rejectWithValue}) => {
//         console.log("inside the async thunk", empId, role);
//         try{
//             if(!role){
//                 throw new Error("User Role Not Found");
//             }
//             const response = await createAdmin(empId, role);
//             console.log("Approve Response", response)
//             return response
//         }catch(error){
//             console.error("Error Occured during fetching requests", error);
//             return rejectWithValue(error.message)
//         }
//     }
// )

export const getEmployees = createAsyncThunk('admin/getEmployees', 
    async (role, {rejectWithValue}) => {
        try{
            const response = await getEmployeesData(role);
            console.log(response)
            return response
        }catch(error){
            console.error("Error Occurred while fetching the records",error.message)
            return rejectWithValue(error.message)
        }
    }
)

export const toogleAdminAsyncThunk = createAsyncThunk('admin/manage-admin',
    async({userId, makeAdmin, role}, {rejectWithValue}) => {
        try{
            const response = await manageAdminRole({userId, makeAdmin, role})
            console.log(response)
            return response
        }catch(error){
            console.log(error.message)
            return rejectWithValue(error.response?.data || "Something went wrong")
        }
    }
)