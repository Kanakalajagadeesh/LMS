import { createSlice } from "@reduxjs/toolkit";
import { 
    getEmployees, 
    toogleAdminAsyncThunk } from "./AdminSyncThunk";

const initialState = {
    message : null,
    admins: [],
    loading: false,
    error: null,
    success: false,
    currentAdmin: null,
    employeeRegistry: [],
    employeeRequests : [],
    employees : []
};

const AdminSlice = createSlice({
    name : "admin",
    initialState : initialState,
    reducers : {
        resetStatus: (state) => {
            state.success = false;
            state.error = null;
            state.message = "";
        },
        updateUserRoleLocally: (state, action) => {
            const { userId, makeAdmin } = action.payload;
            console.log("Locally toggling admin:", userId, "makeAdmin:", makeAdmin);

            state.employees = state.employees.map((emp) => {
                if (emp.userId === userId) {
                const currentRoles = Array.isArray(emp.role) ? emp.role : [];
                const updatedRoles = makeAdmin
                    ? [...new Set([...currentRoles, "ADMIN"])]
                    : currentRoles.filter((r) => r !== "ADMIN");

                return { ...emp, role: updatedRoles };
                }
                return emp;
            });
        }
    },
    extraReducers : (builder) => {
        // Add Employee to Registry
        builder
        .addCase(getEmployees.pending, (state) => {
            state.loading = true;
            state.success = false;
            state.error = false;
            state.message = "fetching records"
        })
        .addCase(getEmployees.fulfilled, (state, action) => {
            console.log(action.payload)
            state.employees = action.payload.body
            state.loading = false;
        })
        .addCase(getEmployees.rejected, (state, action) => {
            console.log(action.payload)
            state.error = true;
            state.loading = false;
        })
        //update Admin role
        .addCase(toogleAdminAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
            state.success = false;
            state.message = null;
        })
        .addCase(toogleAdminAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;

            state.employees = action.payload;

            state.message = "User role updated successfully";
        })
        .addCase(toogleAdminAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            console.log(action.payload)
            state.error = true;
            state.message = action.payload
        });
    }
});

export default AdminSlice.reducer;

export const {resetStatus, updateUserRoleLocally} = AdminSlice.actions;