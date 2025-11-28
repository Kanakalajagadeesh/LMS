import { api } from "../../../../App/ApiServices";

export const getEmployees = async (role) => {
    const response = await api.get(`${role}/employees`)
    console.log(response)
    return response.data.body
}


export const changeUserRole = async({empId, makeAdmin}, role) => {
    console.log(empId, makeAdmin, role)
    const response = await api.put(`${role}/manageAdmin/${empId}`, {makeAdmin})
    console.log(response)
    if(response.status == 200){
        const getAllUsers = await getEmployees(role)
        return getAllUsers
    }else{
        return null
    }
}