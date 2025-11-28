import { api } from "../../../../App/ApiServices";


export const createBatch = async(data, role) => {
    const response = await api.post(`${role}/batch/create`,data)
    console.log(response.data.body)
    if(response.status == 200){
        const batches = await getBatches(role)
        return batches
    }
    return null
}

export const getBatches = async(role) => {
    const response = await api.get(`${role}/batch/all`)
    console.log(response.data.body)
    return response.data.body;
}

export const getTrainers = async(role) => {
    const response = await api.get(`${role}/trainers/all`);
    console.log(response.data.body);
    return response.data.body;
}