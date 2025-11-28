import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  ProfileThunk,
  ProfileUpdateThunk,
} from "../Features/ProfileAsyncThunk.js";
import { changeProfileData } from "../Features/ProfileSlice.js";

import {
  Card,
  Grid,
  Typography,
  Avatar,
  TextField,
  Button,
  Chip,
  CircularProgress,
  Box,
} from "@mui/material";

const Profile = () => {
  const { role } = useSelector((state) => state.authentication);
  const { profile, isLoading, isSuccess } = useSelector(
    (state) => state.profile
  );

  const [isEditing, setIsEditing] = useState(false);

  const dispatch = useDispatch();

  const handleEditEvent = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      dispatch(ProfileUpdateThunk(profile));
    }
  };

  const handleValueChange = (fieldName, value) => {
    dispatch(changeProfileData({ ...profile, [fieldName]: value }));
  };

  useEffect(() => {
    if (role) {
      dispatch(ProfileThunk(role));
    }
  }, [role, dispatch]);

  if (isLoading) {
    return (
      <Box mt={6} display="flex" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  }

  if (!profile) return null;

  // Fallback initials
  const initials =
    (profile.firstName?.[0] || "") + (profile.lastName?.[0] || "");

  return (
    <Card
      sx={{
        p: 4,
        maxWidth: 900,
        mx: "auto",
        mt: 4,
        boxShadow: "0 6px 20px rgba(25,118,210,0.1)",
      }}
    >
      <Grid container spacing={4}>
        {/* LEFT - AVATAR */}
        <Grid
          item
          xs={12}
          sm={4}
          display="flex"
          justifyContent="center"
          alignItems="flex-start"
        >
          <Avatar
            src={profile.profilePicture}
            sx={{
              width: 160,
              height: 160,
              bgcolor: "secondary.main",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            {initials.toUpperCase()}
          </Avatar>
        </Grid>

        {/* RIGHT - DETAILS */}
        <Grid item xs={12} sm={8}>
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, color: "text.primary", mb: 2 }}
          >
            Profile Information
          </Typography>

          <Grid container spacing={2}>
            {/* FIRST NAME */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="First Name"
                fullWidth
                disabled={!isEditing}
                value={profile.firstName}
                onChange={(e) =>
                  handleValueChange("firstName", e.target.value)
                }
              />
            </Grid>

            {/* MIDDLE NAME */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Middle Name"
                fullWidth
                disabled={!isEditing}
                value={profile.middleName}
                onChange={(e) =>
                  handleValueChange("middleName", e.target.value)
                }
              />
            </Grid>

            {/* LAST NAME */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Last Name"
                fullWidth
                disabled={!isEditing}
                value={profile.lastName}
                onChange={(e) =>
                  handleValueChange("lastName", e.target.value)
                }
              />
            </Grid>

            {/* EMAIL */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email"
                fullWidth
                disabled={!isEditing}
                value={profile.email}
                onChange={(e) => handleValueChange("email", e.target.value)}
              />
              <Box mt={1}>
                <Chip
                  label={
                    profile.isEmailVerified ? "Email Verified" : "Not Verified"
                  }
                  color={profile.isEmailVerified ? "success" : "error"}
                  size="small"
                />
              </Box>
            </Grid>

            {/* PHONE */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Phone"
                fullWidth
                disabled={!isEditing}
                value={profile.phone}
                onChange={(e) => handleValueChange("phone", e.target.value)}
              />
            </Grid>

            {/* EMPLOYEE ID */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Employee ID"
                fullWidth
                disabled
                value={profile.empId || "Not Assigned"}
              />
            </Grid>

            {/* CREATED AT */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="Created At"
                fullWidth
                disabled
                value={
                  profile.createdAt
                    ? new Date(profile.createdAt).toLocaleDateString()
                    : ""
                }
              />
            </Grid>
          </Grid>

          {/* BUTTON */}
          <Box mt={4} display="flex" justifyContent="flex-end">
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleEditEvent}
              sx={{ px: 4 }}
            >
              {isEditing ? "Update" : "Edit"}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Card>
  );
};

export default Profile;
