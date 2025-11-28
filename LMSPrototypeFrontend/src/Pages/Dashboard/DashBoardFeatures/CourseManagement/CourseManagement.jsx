import React, { useEffect } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { Controller, useForm } from "react-hook-form";
import AddBoxIcon from "@mui/icons-material/AddBox";
import CancelIcon from "@mui/icons-material/Cancel";
import dayjs from "dayjs";

import TableComponent from "../../../../MUI_Components/TableComponent/TableComponent";
import generateTable from "../../../../MUI_Components/TableComponent/TabelGenerator";

import { useDispatch, useSelector } from "react-redux";
import {
  createCourseAsyncThunk,
  getAllCoursesAsyncThunk,
  updateCourseAsyncThunk,
} from "./CourseManagementAsyncThunk";

import LinearIndeterminate from "../../../../MUI_Components/Loader/LinearIndeterminate";

const THEME = {
  primary: "#1976D2",
  secondary: "#455A64",
  background: "#F7F9FC",
  surface: "#FFFFFF",
  heading: "#1A1A1A",
  text: "#333333",
};

const CourseManagement = () => {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      courseName: "",
      courseCode: "",
      description: "",
      duration: "",
      price: "",
      courseStatus: "",
      category: "",
      createdOn: dayjs(),
    },
  });

  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.authentication);
  const { courses, loading } = useSelector((state) => state.course);

  /** CREATE */
  const handleCourseCreation = (data) => {
    dispatch(createCourseAsyncThunk({ courseData: data, role }));
  };

  /** UPDATE STATUS */
  const handleStatusChange = async (params, e) => {
    const updatedCourse = { ...params.row, courseStatus: e.target.value };
    await dispatch(updateCourseAsyncThunk({ courseData: updatedCourse, role })).unwrap();
  };

  /** FETCH ALL */
  const fetchAllCourses = async () => {
    await dispatch(getAllCoursesAsyncThunk(role)).unwrap();
  };

  useEffect(() => {
    fetchAllCourses();
  }, [role, dispatch]);

  /** TABLE */
  const { tableRows, tableCols } = generateTable({ data: courses });

  if (tableCols !== null) {
    tableCols.push({
      field: "Status",
      headerName: "Status",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <FormControl fullWidth size="small">
          <Select
            value={params.row.courseStatus}
            onChange={(e) => handleStatusChange(params, e)}
            size="small"
            sx={{
              height: "30px",
              backgroundColor: THEME.surface,
              color: THEME.text,
            }}
          >
            <MenuItem value="INACTIVE">Inactive</MenuItem>
            <MenuItem value="ACTIVE">Active</MenuItem>
            <MenuItem value="ARCHIVED">Archived</MenuItem>
          </Select>
        </FormControl>
      ),
    });
  }

  return (
    <section
      className="courseManagement"
      style={{
        backgroundColor: THEME.background,
        minHeight: "100vh",
        padding: "40px 0",
        display : 'flex',
        flexDirection : 'column',
        gap : '40px'
      }}
    >
      {loading ? <LinearIndeterminate /> : ""}

      {/* FORM CARD */}
      <Paper
        elevation={6}
        sx={{
          backgroundColor: THEME.surface,
          color: THEME.text,
          padding: { xs: 3, sm: 5 },
          borderRadius: 4,
          maxWidth: 1100,
          margin: "auto",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            mb: 4,
            color: THEME.primary,
            fontWeight: 700,
          }}
        >
          Course Management
        </Typography>

        <form onSubmit={handleSubmit(handleCourseCreation)}>
          <Box
            display="grid"
            gridTemplateColumns={{
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            }}
            gap={3}
          >
            {/* TEXTFIELDS */}
            {[
              { name: "courseName", label: "Course Name *" },
              { name: "courseCode", label: "Course Code *" },
              { name: "description", label: "Description *" },
              { name: "duration", label: "Duration *" },
              { name: "price", label: "Price *" },
            ].map((field) => (
              <TextField
                key={field.name}
                fullWidth
                label={field.label}
                {...register(field.name, { required: `${field.label} is required` })}
                error={!!errors[field.name]}
                helperText={errors[field.name]?.message}
                InputLabelProps={{ style: { color: THEME.secondary } }}
                sx={{
                  "& .MuiInputBase-input": { color: THEME.text },
                  "& fieldset": { borderColor: THEME.secondary },
                  "&:hover fieldset": { borderColor: THEME.primary },
                  "&.Mui-focused fieldset": { borderColor: THEME.primary },
                }}
              />
            ))}

            {/* STATUS */}
            <FormControl fullWidth>
              <InputLabel sx={{ color: THEME.secondary }}>Status</InputLabel>
              <Select
                {...register("courseStatus", { required: "Course Status is required" })}
                defaultValue=""
                sx={{
                  color: THEME.text,
                  "& fieldset": { borderColor: THEME.secondary },
                  "&:hover fieldset": { borderColor: THEME.primary },
                  "&.Mui-focused fieldset": { borderColor: THEME.primary },
                }}
              >
                <MenuItem value="INACTIVE">Inactive</MenuItem>
                <MenuItem value="ACTIVE">Active</MenuItem>
                <MenuItem value="ARCHIVED">Archived</MenuItem>
              </Select>
            </FormControl>

            {/* CATEGORY */}
            <FormControl fullWidth>
              <InputLabel sx={{ color: THEME.secondary }}>Category</InputLabel>
              <Select
                {...register("category", { required: "Course category is required" })}
                defaultValue=""
                sx={{
                  color: THEME.text,
                }}
              >
                <MenuItem value="BACKEND">Backend</MenuItem>
                <MenuItem value="FRONTEND">Frontend</MenuItem>
                <MenuItem value="DATABASE">Database</MenuItem>
                <MenuItem value="DATA_SCIENCE">Data Science</MenuItem>
                <MenuItem value="FULL_STACK">Full Stack</MenuItem>
              </Select>
            </FormControl>

            {/* CREATED ON */}
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Controller
                name="createdOn"
                control={control}
                rules={{ required: "Date is required" }}
                render={({ field }) => (
                  <DatePicker
                    label="Created On *"
                    {...field}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        error: !!errors.createdOn,
                        helperText: errors.createdOn?.message,
                        InputLabelProps: { style: { color: THEME.secondary } },
                        sx: {
                          "& .MuiInputBase-input": { color: THEME.text },
                          "& fieldset": { borderColor: THEME.secondary },
                          "&:hover fieldset": { borderColor: THEME.primary },
                          "&.Mui-focused fieldset": { borderColor: THEME.primary },
                        },
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>
          </Box>

          {/* BUTTONS */}
          <Box
            display="flex"
            justifyContent="center"
            flexDirection={{ xs: "column", sm: "row" }}
            gap={2}
            mt={5}
          >
            <Button
              type="submit"
              variant="contained"
              startIcon={<AddBoxIcon />}
              sx={{
                backgroundColor: THEME.primary,
                fontWeight: 600,
                px: 4,
                py: 1.2,
                borderRadius: 2,
                "&:hover": {
                  borderColor: THEME.primary,
                  background : 'white',
                  color: "#ffffffff",
                }
              }}
            >
              Create Course
            </Button>

            <Button
              type="reset"
              variant="outlined"
              color="error"
              startIcon={<CancelIcon />}
              onClick={() => reset()}
              sx={{
                fontWeight: 600,
                px: 4,
                py: 1.2,
                borderRadius: 2,
                borderColor: THEME.secondary,
                color: THEME.secondary,
                background : "#ff4444",
                color : 'white',
                "&:hover": {
                  borderColor: "#ff4444",
                  background : 'white',
                  color: "#ff4444",
                },
              }}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>

      {/* TABLE */}
      <TableComponent
        data={courses}
        role={role}
        tableRows={tableRows}
        tableCols={tableCols}
      />
    </section>
  );
};

export default CourseManagement;
