import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Box,
  Typography,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom"; // ✅ redirect after success
import "./Register.css";
import LightRays from "../ReactBitsComponents/LightRays/LightRays";
import { batches } from "./data.js";
import { useSelector, useDispatch } from "react-redux";
import { register as registerThunk } from "./AuthAsyncThunk.js";
import LinearIndeterminate from "../MUI_Components/Loader/LinearIndeterminate.jsx";

const Register = () => {
  const [role, setRole] = useState("student");
  const [activeBatches, setActiveBatches] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authentication = useSelector((state) => state.authentication);
  const { isError, isLoading, isSuccess, message } = authentication;

  const handleRoleChange = (event, newRole) => {
    if (newRole !== null) setRole(newRole);
  };

  const inputFieldSx = {
    input: { color: "white" },
    label: { color: "#bbb" },
    "& .MuiOutlinedInput-root": {
      "& fieldset": { borderColor: "#555" },
      "&:hover fieldset": { borderColor: "#888" },
      "&.Mui-focused fieldset": { borderColor: "#ffeb3b" },
    },
    "& .MuiInputBase-input": { color: "white" },
  };

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset
  } = useForm();
  const password = watch("password");

  useEffect(() => {
    setActiveBatches(batches);
  }, []);

  const registerUser = async (data) => {
    const payload = { ...data, role : [role.toUpperCase()] };
    dispatch(registerThunk(payload));
  };

  // ✅ Show snackbar based on Redux state
  useEffect(() => {
    if (isLoading) {
      setSnackbar({
        open: true,
        message: "Submitting registration...",
        severity: "info",
      });
    } else if (isSuccess) {
      setSnackbar({
        open: true,
        message: "Registration successful! Redirecting to login...",
        severity: "success",
      });
      setTimeout(() => navigate("/login"), 2000);
    } else if (isError) {
      setSnackbar({
        open: true,
        message: message || "Registration failed. Try again.",
        severity: "error",
      });
    }
  }, [isLoading, isSuccess, isError, message, navigate]);

  const handleClose = () => setSnackbar({ ...snackbar, open: false });

  return (
    <section className="register-wrapper">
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

      {/* 🌟 Light rays background */}
      <div className="light-rays-bg">
        <LightRays
          raysOrigin="top-center"
          raysColor="#fff44f"
          raysSpeed={1.2}
          lightSpread={0.9}
          rayLength={1.2}
          followMouse
          mouseInfluence={0.1}
          noiseAmount={0.1}
          distortion={0.04}
        />
      </div>

      {/* 🧩 Registration Form */}
      <div className="register-page">
        <Typography variant="h4" sx={{ color: "white", marginBottom: 2 }}>
          {role === "student" ? "Student Registration" : "Trainer Registration"}
        </Typography>

        <Box className="register-container">
          <ToggleButtonGroup
            value={role}
            exclusive
            onChange={handleRoleChange}
            className="toggle-role"
          >
            <ToggleButton
              value="student"
              sx={{
                color: role === "student" ? "black" : "white",
                background: role === "student" ? "#ffeb3b" : "transparent",
                borderColor: "#ffeb3b",
                "&:hover": { background: "#ffeb3b", color: "black" },
              }}
            >
              Student
            </ToggleButton>
            <ToggleButton
              value="trainer"
              sx={{
                color: role === "trainer" ? "black" : "white",
                background: role === "trainer" ? "#ffeb3b" : "transparent",
                borderColor: "#ffeb3b",
                "&:hover": { background: "#ffeb3b", color: "black" },
              }}
            >
              Trainer
            </ToggleButton>
          </ToggleButtonGroup>

          <form className="register-form" onSubmit={handleSubmit(registerUser)}>
            <TextField
              label="First Name"
              {...register("firstName", { required: "First name is required" })}
              error={!!errors.firstName}
              helperText={errors.firstName?.message}
              sx={inputFieldSx}
              style={{ gridArea: "firstname" }}
            />
            <TextField
              label="Middle Name (optional)"
              {...register("middleName")}
              sx={inputFieldSx}
              style={{ gridArea: "middlename" }}
            />
            <TextField
              label="Last Name"
              {...register("lastName", { required: "Last name is required" })}
              error={!!errors.lastName}
              helperText={errors.lastName?.message}
              sx={inputFieldSx}
              style={{ gridArea: "lastname" }}
            />
            <TextField
              label="Email"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid email",
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
              sx={inputFieldSx}
              style={{ gridArea: "email" }}
            />
            <TextField
              label="Phone"
              type="tel"
              {...register("phone", {
                required: "Phone is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
              error={!!errors.phone}
              helperText={errors.phone?.message}
              sx={inputFieldSx}
              style={{ gridArea: "phone" }}
            />

            {role === "student" && (
              <FormControl
                fullWidth
                sx={inputFieldSx}
                style={{ gridArea: "batch" }}
              >
                <InputLabel id="batch-select-label" sx={{ color: "#bbb" }}>
                  Select Batch
                </InputLabel>
                <Select
                  labelId="batch-select-label"
                  label="Select Batch"
                  defaultValue=""
                  {...register("batch", { required: "Please select your batch" })}
                  sx={{
                    color: "white",
                    ".MuiOutlinedInput-notchedOutline": { borderColor: "#555" },
                    "&:hover .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#888",
                    },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "#ffeb3b",
                    },
                  }}
                >
                  {activeBatches.length > 0 ? (
                    activeBatches.map((batch) => (
                      <MenuItem key={batch.id} value={batch.id}>
                        {batch.name}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No batches available</MenuItem>
                  )}
                </Select>
                {errors.batch && (
                  <Typography sx={{ color: "red", fontSize: "0.8rem" }}>
                    {errors.batch.message}
                  </Typography>
                )}
              </FormControl>
            )}

            {role === "trainer" && (
              <TextField
                label="Employee ID"
                type="text"
                {...register("empId", { required: "Employee ID is required" })}
                error={!!errors.empId}
                helperText={errors.empId?.message}
                sx={inputFieldSx}
                style={{ gridArea: "batch" }}
              />
            )}

            <TextField
              label="Password"
              type="password"
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
                  message:
                    "Min 8 chars, 1 uppercase, 1 lowercase, 1 number & 1 special char",
                },
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
              sx={inputFieldSx}
              style={{ gridArea: "password" }}
            />
            <TextField
              label="Confirm Password"
              type="password"
              {...register("confirmPassword", {
                required: "Confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
              error={!!errors.confirmPassword}
              helperText={errors.confirmPassword?.message}
              sx={inputFieldSx}
              style={{ gridArea: "confirmpassword" }}
            />

            <Button
              type="submit"
              variant="contained"
              disabled={isLoading}
              sx={{
                gridArea: "register",
                background: "linear-gradient(135deg, #ffeb3b, #facc15)",
                color: "black",
                fontWeight: "bold",
                borderRadius: "10px",
                padding: "12px 0",
                letterSpacing: "0.5px",
                transition: "all 0.4s ease-in-out",
                "&:hover": {
                  background: "black",
                  color: "#ffeb3b",
                  boxShadow: "0 0 20px rgba(255, 235, 59, 0.6)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              {isLoading ? "Registering..." : "Register"}
            </Button>
          </form>
        </Box>
      </div>
    </section>
  );
};

export default Register;
