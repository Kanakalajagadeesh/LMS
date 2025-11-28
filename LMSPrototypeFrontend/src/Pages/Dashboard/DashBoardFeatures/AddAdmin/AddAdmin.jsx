import React, { useEffect, useMemo } from "react";
import "./AddAdmin.css";
import { FormControlLabel, styled, Switch, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";

import TableComponent from "../../../../MUI_Components/TableComponent/TableComponent";
import { getEmployessAdminAsyncThunk, manageAdminAsyncThunk } from "./AddAdminAsyncThunk";
import { resetAddAdminStatus } from "./AddAdminSlice";
import LinearIndeterminate from "../../../../MUI_Components/Loader/LinearIndeterminate";

const AddAdmin = () => {
  const dispatch = useDispatch();
  const { employees, loading, success } = useSelector((state) => state.adminManager);
  const { role } = useSelector((state) => state.authentication);


  /** -----------------------------
   * 🔹 Fetch once on mount or role change
   * ----------------------------- */
  useEffect(() => {
    if (role && employees.length === 0) {
      dispatch(getEmployessAdminAsyncThunk(role));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [role]);

  /** -----------------------------
   * 🔹 Sync local state only on first load or refresh
   * ----------------------------- */


  /** -----------------------------
   * 🔹 Reset success flag (for cleaner Redux state)
   * ----------------------------- */
  useEffect(() => {
    if (success) {
      dispatch(resetAddAdminStatus());
    }
  }, [success, dispatch]);

  /** -----------------------------
   * 🔹 Custom iOS style switch (memoized)
   * ----------------------------- */
  const IOSSwitch = useMemo(
    () =>
      styled((props) => (
        <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
      ))(({ theme }) => ({
        // ... (Your switch styling is perfect, no changes)
        width: 42,
        height: 26,
        padding: 0,
        "& .MuiSwitch-switchBase": {
          padding: 0,
          margin: 2,
          transitionDuration: "300ms",
          "&.Mui-checked": {
            transform: "translateX(16px)",
            color: "#fff",
            "& + .MuiSwitch-track": {
              backgroundColor: "#65C466",
              opacity: 1,
              border: 0,
            },
          },
        },
        "& .MuiSwitch-thumb": { width: 22, height: 22 },
        "& .MuiSwitch-track": {
          borderRadius: 13,
          backgroundColor: "#E9E9EA",
          opacity: 1,
        },
      })),
    []
  );


  let tableCols = null
      let tableRows = null
      
  
      if(employees.length > 0){
          console.log("Employee request creating tbleCols")
          tableCols = Object.keys(employees[0])
          .filter(key => {
              return key!="password" && key!="emailVerified" && key!="isEmailVerified"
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
          field : "Status", 
              headerName : "Status", 
              width: 150, 
              sortable : false,
              renderCell : (params) => (
              <FormControlLabel
                control={
                  <IOSSwitch
                    sx={{ m: 1 }}
                    checked={params.row.role?.includes("ADMIN")}
                    onChange={(e) => handleToggleAdmin(params, e)}
                  />
                }
                label=""
              />
              )
          })
      }  
  
      console.log(tableCols)
      console.log(tableRows)
      console.log(employees)

    const handleToggleAdmin = (data, e) => {
      const isChecked = e.target.checked;
      const userId = data.row.userId;
      console.log(isChecked, userId)
      dispatch(manageAdminAsyncThunk({empId : userId, makeAdmin : isChecked, role}))
  };

  
  // ⬆️⬆️⬆️ END OF THE CHANGED SECTION ⬆️⬆️⬆️

  /** -----------------------------
   * 🔹 Render
   * ----------------------------- */
  return (
    <section className="addAdmin">
      {loading? <LinearIndeterminate></LinearIndeterminate> : ""}
      <div className="title-section">
        <Typography variant="h4">Manage Admins</Typography>
      </div>

      {!loading && employees.length > 0 && (
        <TableComponent
          data={employees}
          role={role}
          tableRows={tableRows}   // <-- Passes the changing rows
          tableCols={tableCols}   // <-- Passes the stable columns
        />
      )}
    </section>
  );
};

export default AddAdmin;