import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../AuthComponents/AuthSlice';
import profileReducer from '../Pages/Features/ProfileSlice'
import AdminReducer from '../Pages/Features/AdminSlice'
import CourseManagement from '../Pages/Dashboard/DashBoardFeatures/CourseManagement/CourseManagementSlice'
import requestBoard from '../Pages/Dashboard/DashBoardFeatures/RequestBoard/RequestBoardSlice'
import AddAdminReducer from '../Pages/Dashboard/DashBoardFeatures/AddAdmin/AddAdminSlice'
import batchManagementReducer from "../Pages/Dashboard/DashBoardFeatures/BatchesManagement/BatchManagementSlice";

const reduxStore = configureStore({
    reducer : {
        authentication : authReducer,
        admin : AdminReducer,
        requestBoard : requestBoard,
        profile : profileReducer,
        course : CourseManagement,
        adminManager : AddAdminReducer,
        batchManagement : batchManagementReducer
    }
})

export default reduxStore