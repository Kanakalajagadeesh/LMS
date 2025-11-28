import { api } from "../../../../App/ApiServices";


export const approveEmployeeRequest = async (empId, role) => {
    console.log(empId, role)
    const response = await api.put(`${role}/approve/${empId}`);
    console.log(response)
    if(response.status == 200){
        const remainingRequests = await getEmployeeRequest(role);
        return remainingRequests
    }else{
        return null
    }
}


export const getEmployeeRequest = async (role) => {
    const response = await api.get(`${role}/employees/requests`);
    return response.data.body;
}


