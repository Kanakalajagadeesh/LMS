import React from 'react'
import { useForm } from 'react-hook-form'
import { TextField, Button, Typography, Box } from '@mui/material'
import './ForgetPassword.css'
import Particles from '../ReactBitsComponents/Particles/Particles'
import { NavLink } from 'react-router'

const ForgetPassword = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = (data) => {
    console.log('Password reset request:', data)
    // 👉 Here you'll call your backend API for sending password reset link or OTP
  }

  return (
    <section className="forget-section">
      {/* Background Particles */}
      <div className="particles-bg">
        <Particles
          particleColors={['#fff9c4', '#ffeb3b']}
          particleCount={200}
          particleSpread={8}
          speed={0.1}
          particleBaseSize={80}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>

      {/* Foreground Form */}
      <Box className="forget-form-container">
        <Typography variant="h4" sx={{ color: 'white', mb: 2 }}>
          Forgot Password
        </Typography>
        <Typography variant="body2" sx={{ color: '#ccc', mb: 3 }}>
          Enter your registered email address, and we’ll send you a reset link.
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} className="forget-form">
          <TextField
            label="Email Address"
            type="email"
            {...register('email', { 
              required: 'Email is required',
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: 'Enter a valid email address'
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
            fullWidth
            sx={{
              input: { color: 'white' },
              label: { color: '#bbb' },
              '& .MuiOutlinedInput-root': {
                '& fieldset': { borderColor: '#555' },
                '&:hover fieldset': { borderColor: '#888' },
                '&.Mui-focused fieldset': { borderColor: '#facc15' },
              },
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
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
          >
            Send OTP
          </Button>
          
          <NavLink className={'link'} to={'/login'}>Back to Login</NavLink>
        </form>
      </Box>
    </section>
  )
}

export default ForgetPassword
