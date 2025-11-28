import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

import Login from '../AuthComponents/Login'
import Register from '../AuthComponents/Register'
import ForgetPassword from '../AuthComponents/ForgetPassword'
import Dashboard from '../Pages/Dashboard/Dashboard'
import Error from '../Error'
import Profile from '../Pages/Profile/Profile'
import AddAdmin from '../Pages/Dashboard/DashBoardFeatures/AddAdmin/AddAdmin'
import RequestBoard from '../Pages/Dashboard/DashBoardFeatures/RequestBoard/RequestBoardComponent'
import { BatchesManagement } from '../Pages/Dashboard/DashBoardFeatures/BatchesManagement/BatchesManagement'
import CourseManagement from '../Pages/Dashboard/DashBoardFeatures/CourseManagement/CourseManagement'
// import ManageAdmin from '../Pages/Dashboard/DashBoardFeatures/AddAdmin/ManageAdmin'

const RoutersComponent = () => {
  const { role, isAuthenticated } = useSelector((state) => state.authentication)

  return (
    <Routes>
      {/* Public routes */}
      
      <Route path='/' element={!isAuthenticated? <Login /> : " "} />
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/forget' element={<ForgetPassword />} />
      <Route path='/profile' element={<Profile/>}></Route>

      {/* Protected route — only accessible if logged in */}
      {isAuthenticated && (role && role != "student" && role != "trainer") && (
        <Route path={`/${role}/dashboard`} element={<Dashboard />}>
          <Route path='' element={<Profile />}></Route>
          <Route path="profile" element={<Profile />} />
          <Route path="manage-admin" element={<AddAdmin />} />
          <Route path="manage-course" element={<CourseManagement />}></Route>
          <Route path="requests" element={<RequestBoard />}></Route>
          <Route path='batches-management' element={<BatchesManagement/>}></Route>
        </Route>
      )}

      {/* Fallback route */}
      <Route path='*' element={<Error/>} />
    </Routes>
  )
}

export default RoutersComponent
