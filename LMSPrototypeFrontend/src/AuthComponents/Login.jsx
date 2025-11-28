import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  TextField,
  Typography,
  Button,
  Checkbox,
  FormControlLabel,
  Box,
  Snackbar,
  Alert
} from '@mui/material'
import './Login.css'
import Particles from '../ReactBitsComponents/Particles/Particles'
import { NavLink } from 'react-router'

import {login as loginThunk} from './AuthAsyncThunk.js'
import {useDispatch} from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { getToken } from '../IndexDB/TokenDB.js'
import { setCredentials } from './AuthSlice.js'
import LinearIndeterminate from '../MUI_Components/Loader/LinearIndeterminate.jsx'

const Login = () => {

  const inputFieldSx = {
    input: { color: 'white' },
    label: { color: '#bbb' },
    '& .MuiOutlinedInput-root': {
      '& fieldset': { borderColor: '#555' },
      '&:hover fieldset': { borderColor: '#888' },
      '&.Mui-focused fieldset': { borderColor: '#60a5fa' },
    },
    '& .MuiInputBase-input': { color: 'white' },
  }

  // const [role, setRole] = useState('')

  // const handleRoleChange = (event, newRole) => {
  //   if (newRole !== null) setRole(newRole)
  // }

    const loginUserHandler = async (data) => {
      const payload = { ...data};
      console.log(payload);
      dispatch(loginThunk(payload));
    };



  const { register, handleSubmit, formState: { errors } } = useForm()

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authentication = useSelector((state) => state.authentication);
  const { isError, role, isLoading, isSuccess, message, isAuthenticated } = authentication;

  const getUserDetails = async () => {
    try {
      const userData = await getToken("user")
      if (userData) {
        const parsedUser = typeof userData === "string" ? JSON.parse(userData) : userData
        console.log("User data from IndexedDB:", parsedUser)
        dispatch(setCredentials(parsedUser))
      } else {
        console.warn("No user found in IndexedDB")
      }
    } catch (err) {
      console.error("Error loading user from IndexedDB:", err)
    }
  }

    // ✅ Show snackbar based on Redux state
    useEffect(() => {
      console.log(role,isAuthenticated)
      if (isLoading) {
        setSnackbar({
          open: true,
          message: "Submitting login...",
          severity: "info",
        });
      } else if (isSuccess && isAuthenticated) {
        getUserDetails();
        setSnackbar({
          open: true,
          message: "login successful! Redirecting to dashboard...",
          severity: "success",
        });
        setTimeout(() => {
          navigate(`/${role || 'student'}/dashboard`)
      }, 800)
      } else if (isError) {
        setSnackbar({
          open: true,
          message : (message.toLowerCase() != 'login successful') ? message : 'Please contact admin',
          severity: "error",
        });
      }
    }, [isLoading,isAuthenticated, isSuccess, isError, message, navigate]);

    const [snackbar, setSnackbar] = useState({
      open: false,
      message: "",
      severity: "info",
    });

    const handleClose = () => setSnackbar({ ...snackbar, open: false });


  return (
    <section className="login-section">
      {isLoading? <LinearIndeterminate></LinearIndeterminate> : ""}
      {/* 🌟 Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleClose}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      {/* Background Particles */}
      <div className="particles-bg">
        <Particles
          particleColors={['#fff9c4', '#ffeb3b']}
          particleCount={200}
          particleSpread={7}
          speed={0.5}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      {/* Foreground Login Form */}
      <Box className="login-form-container">
        <Typography variant="h4" sx={{ color: 'white', mb: 2 }}>
          Login to Your Account
        </Typography>

        {/* <ToggleButtonGroup
          value={role}
          exclusive
          onChange={handleRoleChange}
          className="toggle-role"
        >
          <ToggleButton value="student" sx={{ color: 'white', borderColor: '#60a5fa' }}>
            Student
          </ToggleButton>
          <ToggleButton value="trainer" sx={{ color: 'white', borderColor: '#60a5fa' }}>
            Trainer
          </ToggleButton>
        </ToggleButtonGroup> */}

        <form onSubmit={handleSubmit(loginUserHandler)} className="login-form">
          <TextField
            label="Email"
            type="email"
            {...register('email', { required: 'Email is required' })}
            error={!!errors.email}
            helperText={errors.email?.message}
            sx={inputFieldSx}
            fullWidth
          />

          <TextField
            label="Password"
            type="password"
            {...register('password', { required: 'Password is required' })}
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={inputFieldSx}
            fullWidth
          />

          {/* <FormControlLabel
            control={<Checkbox {...register('rememberMe')} sx={{ color: 'yellow' }} />}
            label={<Typography sx={{ color: 'white' }}>Remember me</Typography>}
          /> */}

          <Button
            type="submit"
            variant="contained"
            sx={{
              background: 'linear-gradient(135deg, #ffeb3b, #facc15)',
              color: 'black',
              fontWeight: 'bold',
              borderRadius: '10px',
              padding: '12px 0',
              letterSpacing: '0.5px',
              transition: 'all 0.4s ease-in-out',
              '&:hover': {
                background: 'black',
                color: '#ffeb3b',
                boxShadow: '0 0 20px rgba(255, 235, 59, 0.6)',
                transform: 'translateY(-2px)',
              },
            }}
            fullWidth
          >
            Login
          </Button>
        <NavLink className={'link'} to="/forget">Forgot Password?</NavLink>
        </form>
      </Box>
    </section>
  )
}

export default Login
