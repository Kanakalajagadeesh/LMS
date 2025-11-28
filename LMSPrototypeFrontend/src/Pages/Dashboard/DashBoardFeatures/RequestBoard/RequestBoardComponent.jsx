import React, { useEffect } from 'react'
import TableComponent from '../../../../MUI_Components/TableComponent/TableComponent'
import { useDispatch, useSelector } from 'react-redux'
import { resetStatus } from '../../../Features/AdminSlice'
import { Button } from '@mui/material'

// icons
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelIcon from '@mui/icons-material/Cancel';
import { approveEmployeeAsyncThunk, getEmployeeRequestAsyncThunk } from './RequestBoardAsyncThunk'
import LinearIndeterminate from '../../../../MUI_Components/Loader/LinearIndeterminate'

const RequestBoard = () => {

    const dispatch = useDispatch()
    const {role} = useSelector(state => state.authentication)
    const {loading, employees = []} = useSelector(state => state.requestBoard)

    console.log(role)
    console.log(employees)
  
    let tableCols = null
    let tableRows = null

    if(employees.length > 0){
        console.log("Employee request creating tbleCols")
        tableCols = Object.keys(employees[0])
        .filter(key => {
        return key != "password" && key != "isEmailVerified" && key != "emailVerified"
        })
        .map(header => {
        return {
            field: header, headerName: header, width: 100
        }
        }) 

        tableRows = employees.map(item => item)

        // tableRows = data.map(item => {
        //   const updateItem = {...item}
        //   updateItem.Approve = <button>Approve</button>
        //   console.log(updateItem)
        //   return updateItem
        // })

        tableCols.push({
        field : "Reject", 
            headerName : "Reject", 
            width:100, 
            sortable : false,
            renderCell : (params) => (
            <Button
                variant="contained"
                color={'success'}
                onClick={() => rejectApprovel(params)}
            >
                {<CancelIcon />}
            </Button>
            )
        })

        tableCols.push({
        field : "Approve", 
            headerName : "Approve", 
            width:100, 
            sortable : false,
            renderCell : (params) => (
            <Button
                variant="contained"
                color={'primary'}
                onClick={() => handleApprovel(params)}
            >
                {<CheckCircleOutlineIcon/>}
            </Button>
            )
        })
    }  

    console.log(tableCols)
    console.log(tableRows)
    console.log(employees)
    console.log(loading)

    const handleApprovel = async (params) => {
        console.log("approve button clicked", params.row.empId)
        const empId = params.row.empId
        await dispatch(approveEmployeeAsyncThunk({empId, role})).unwrap()
        dispatch(resetStatus())
    }
    
    const rejectApprovel = (params) => {
        console.log("reject button clicked", params.row.empId)
    }

    

    useEffect(() => {
        if(role) dispatch(getEmployeeRequestAsyncThunk(role))
    }, [role, dispatch])



  return (
    <div>
        {loading? <LinearIndeterminate></LinearIndeterminate> : ""}
        {!loading && employees.length > 0 && 
        <TableComponent 
            data = {employees} 
            role = {role}
            tableRows = {tableRows}
            tableCols = {tableCols}
        ></TableComponent>}
    </div>
  )
}

export default RequestBoard