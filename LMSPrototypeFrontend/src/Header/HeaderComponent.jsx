import { NavLink, useNavigate } from 'react-router-dom';
import BrollyLogo from '/logoBrolly.jpg';
import { useSelector, useDispatch } from 'react-redux';
import { logoutUser, setCredentials } from '../AuthComponents/AuthSlice';
import { logout as logoutThunk} from '../AuthComponents/AuthAsyncThunk';
import { Button } from '@mui/material';
import './HeaderComponent.css';
import { clearAllTokens, getToken } from '../IndexDB/TokenDB';
import { useEffect, useState } from 'react';

// icons
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const HeaderComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated } = useSelector((state) => state.authentication);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  const fetchUserFromDB = async () => {
    const userData = await getToken("user");

    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);

      // Sync with Redux if not already authenticated
      if (!isAuthenticated) {
        const roleName = parsedUser.roles?.[0]?.replace("ROLE_", "").toLowerCase();
        dispatch(
          setCredentials({
            user: parsedUser.email,
            role: roleName,
            roles: parsedUser.roles || [],
          })
        );
      }
    }
  };


  useEffect(() => {
    fetchUserFromDB();
  }, [isAuthenticated]);

  useEffect(() => {
    if (user != null && user.roles) {
      if(user.roles.length > 0){
        const roleName = user?.roles[0].substring(5).toLowerCase();
        setRole(roleName);
      }
    }
  }, [user]);

  const handleLogout = async () => {
    dispatch(logoutThunk());
    setTimeout(() => navigate('/login'), 500)
  };

  const dashboardPath = role ? `/${role}/dashboard` : '/dashboard';

  return (
    <header>
      <div className="image-logo">
        <NavLink to={isAuthenticated ? dashboardPath : '/'}>
          <img className="logo" src={BrollyLogo} alt="Brolly Academy Logo" />
        </NavLink>
      </div>

      <nav className="navbar">
        {isAuthenticated ? (
          <>
            <NavLink className="nav-link" to={dashboardPath}>
              <MeetingRoomIcon/>
            </NavLink>
            <NavLink className="nav-link" to="/profile">
              <AccountCircleIcon/>
            </NavLink>
            <Button 
              onClick={handleLogout}
              className="nav-link"
            >
              <ExitToAppIcon />
            </Button>
          </>
        ) : (
          <>
            <NavLink className="nav-link" to="/login">
              Login
            </NavLink>
            <NavLink className="nav-link" to="/register">
              Register
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
};

export default HeaderComponent;
