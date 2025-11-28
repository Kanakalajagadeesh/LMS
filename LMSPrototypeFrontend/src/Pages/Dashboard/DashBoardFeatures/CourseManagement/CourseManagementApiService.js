import { api } from "../../../../App/ApiServices";

export const createNewCourse = async(courseData,role) => {
    const response = await api.post(`${role}/add/course`, courseData) 
    console.log(response);
    if(response.status == 200){
        const updatedCourseList = await getAllCourses(role)
        console.log(updatedCourseList)
        return updatedCourseList;
    }else{
        return null;
    }
}

export const getAllCourses = async(role) => {
    const response = await api.get(`${role}/courses/all`);
    console.log(response);
    return response.data.body;
}

export const updateCourse = async(courseData, role) => {
    console.log(courseData);
    const response = await api.put(`${role}/course/update`, courseData);
    console.log(response.data)
    const updatedCourseList = await getAllCourses(role)
    return updatedCourseList;
}

export const getActiveCourse = async(status,role) => {
    console.log("active courses api", status, role)
    const response = await api.get(`${role}/courses/${status}`)
    if(response.status == 200){
        console.log(response)
        return response.data.body;
    }else{
        console.log(response)
    }
}

