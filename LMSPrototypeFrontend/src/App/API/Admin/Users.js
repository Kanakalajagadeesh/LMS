import { api } from "../../ApiServices";


export const addEmployeeToRegistry = async (employeeData, role) => {
    const response = await api.post(`${role}/add/employee/registry`, employeeData);
    if(response.status = 200){
        const updatedEmpList = await getEmployeeRequests(role)
        return updatedEmpList
    }else{
        return null
    }
}

export const getEmployeeRegistry = async (role) => {
    console.log("inside get Employee")
    const response = await api.get(`${role}/employees/registry`);
    return response.data.body;
}

// export const getEmployeeRequests = async (role) =>{
//     console.log("inside the get employee requests")
//     const response = await api.get(`${role}/employees/requests`);
//     return response.data?.body;
// }

// export const createAdmin = async (userId, role) => {
//     console.log("inside create admin method")
//     const response = await api.get(`${role}/approve/${userId}`)
//     console.log(response)
//     return response.data;
// }


// export const rejectEmployeeRequest = async (empId, role) => {
//     console.log("emp request rejected: ",empId);
// }

export const getEmployeesData = async (role) => {
    const response = await api.get(`${role}/employees`)
    console.log(response.data)
    return response.data
}

export const manageAdminRole = async ({userId, makeAdmin, role}) => {
    const response = await api.put(`${role}/manageAdmin/${userId}`, {makeAdmin});
    return response.data.body
}

export const manageBatches = async ({}) => {
    const response = await api.post(``)
}