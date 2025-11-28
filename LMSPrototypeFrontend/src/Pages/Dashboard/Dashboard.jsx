import React, { useMemo } from "react";
import { useSelector, useDispatch, shallowEqual } from "react-redux";
import DashboardSideNavBar from "../../MUI_Components/SideBar/DashboardSideNavBar";

// ICONS
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import GroupsIcon from '@mui/icons-material/Groups';
import BackpackIcon from '@mui/icons-material/Backpack';
import { getEmployees } from "../Features/AdminSyncThunk";

const Dashboard = React.memo(() => {
  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.authentication, shallowEqual);

  console.log("Dashboard Role:", role);

  const sideMenuItems = useMemo(() => {
    const isAdminRole = role === "admin" || role === "super_admin";
    return [
      { name: "Profile", path: "profile", icon: <AccountCircleIcon /> },
      {
        name: "Admin Management",
        path: "manage-admin",
        icon: <SupervisorAccountIcon />,
        action: {
          display: isAdminRole ? "flex" : "none",
          onClickHandler: () => dispatch(getEmployees(role)),
        },
      },
      {
        name: "Requests",
        path: "requests",
        icon: <ContactMailIcon />,
        action: {
          display: isAdminRole ? "flex" : "none",
          onClickHandler: () => dispatch(getEmployeeRequestsAsyncThunk(role)),
        },
      },
      {
        name : "Course Management",
        path : "manage-course",
        icon : <BackpackIcon/>,
        action : {
          display : isAdminRole ? "flex" : "none"
        }
      },
      {
        name : "Batches Management",
        path : "batches-management",
        icon : <GroupsIcon/>,
        action : {
          display : isAdminRole ? "flex" : "none"
        }
      },
      { name: "Logout", path: "/", icon: <LogoutIcon /> },
    ];
  }, [dispatch, role]);

  return (
    <div>
      <DashboardSideNavBar menuItems={sideMenuItems} />
    </div>
  );
});

export default Dashboard;
