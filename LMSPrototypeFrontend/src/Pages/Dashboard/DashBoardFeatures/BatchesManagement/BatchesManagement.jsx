/* BatchesManagement.jsx — Optimized for Responsiveness & DRY Styles */

import React, { useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  InputLabel,
  FormControl,
  Select,
  MenuItem,
  Divider,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker, TimePicker } from '@mui/x-date-pickers';
import { useForm, Controller } from 'react-hook-form';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CancelIcon from '@mui/icons-material/Cancel';
import VisibilityIcon from '@mui/icons-material/Visibility';

import dayjs from 'dayjs';
import { useDispatch, useSelector } from 'react-redux';
import TableComponent from '../../../../MUI_Components/TableComponent/TableComponent';
import LinearIndeterminate from '../../../../MUI_Components/Loader/LinearIndeterminate';

// Thunks
import {
  createBatchAsyncThunk,
  getActiveCoursesInBatchesAsyncThunk,
  getTrainerNamesAsyncThunk,
  getBatchesAsyncThunk,
} from './BatchManagementAsyncThunk';
import generateTable from '../../../../MUI_Components/TableComponent/TabelGenerator';

// --- STYLING CONSTANTS ---
// Reusable styles for form inputs to keep code DRY

// For TextField, DatePicker, TimePicker
const textInputSx = {
  '& .MuiInputBase-input': { color: '#1A1A1A' },
  '& .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': {
    borderColor: '#E0E6ED',
  },
  '&:hover .MuiOutlinedInput-root .MuiOutlinedInput-notchedOutline': {
    borderColor: 'primary.main', // Use theme color
  },
  '& .MuiFormHelperText-root': { color: 'error.main' }, // Use theme color
};

// For input labels
const textInputLabelProps = {
  sx: { color: '#5F6368' },
};

// For Select components
const selectSx = {
  color: '#1A1A1A',
  background: '#FFFFFF',
  '& fieldset': { borderColor: '#E0E6ED' },
  '&:hover fieldset': { borderColor: 'primary.main' }, // Use theme color
};
// --- END STYLING CONSTANTS ---

export const BatchesManagement = () => {
  const {
    watch,
    control,
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      batchName: '',
      durationInMonths: '',
      batchCreationMonth: dayjs(),
      batchTime: dayjs(),
      course: '',
      status: '',
    },
  });

  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.authentication);
  const { loading, batches, activeCourse } = useSelector(
    (state) => state.batchManagement
  );

  const watchStart = watch('batchCreationMonth');
  const watchDuration = watch('durationInMonths');

  const fetchAll = async () => {
    await dispatch(getActiveCoursesInBatchesAsyncThunk({ status: 'active', role })).unwrap();
    await dispatch(getTrainerNamesAsyncThunk(role)).unwrap();
    await dispatch(getBatchesAsyncThunk(role)).unwrap();
  };

  useEffect(() => {
    fetchAll();
  }, []); // eslint-disable-line

  /* Auto calculate ending date */
  useEffect(() => {
    if (watchStart && watchDuration) {
      const computed = dayjs(watchStart)
        .add(Number(watchDuration || 0), 'month')
        .format('YYYY-MM-DD');

      setValue('endingDate', computed);
    }
  }, [watchStart, watchDuration, setValue]);

  const handleBatchCreation = (data) => {
    const payload = {
      batchName: data.batchName,
      durationInMonths: Number(data.durationInMonths),
      startingDate: dayjs(data.batchCreationMonth).format('YYYY-MM-DD'),
      batchTime: dayjs(data.batchTime).format('HH:mm:ss'),
      endingDate: data.endingDate,
      status: data.status,
      course: data.course.courseId,
    };

    dispatch(createBatchAsyncThunk({ data: payload, role }));
  };

  const { tableRows, tableCols } = generateTable({ data: batches });

  // build table columns (remove fields you don't want)
  let updatedTableCols = null;
  if (tableCols) {
    updatedTableCols = tableCols.filter(
      (item) =>
        item.field !== 'status' &&
        item.field !== 'trainers' &&
        item.field !== 'students'
    );

    updatedTableCols.push({
      field: 'status',
      headerName: 'Status',
      width: 150,
      renderCell: (params) => (
        <FormControl size="small" fullWidth>
          <Select
            defaultValue={params.row.status || ''}
            onChange={(e) => handleStatusChange(params, e)}
            sx={{
              ...selectSx, // Apply reusable style
              fontSize: '.9rem',
              borderRadius: 1,
              '& .MuiSelect-icon': { color: 'primary.main' },
              // Removed redundant background, fieldset styles
            }}
          >
            <MenuItem value="UPCOMING">UPCOMING</MenuItem>
            <MenuItem value="ACTIVE">ACTIVE</MenuItem>
            <MenuItem value="COMPLETED">COMPLETED</MenuItem>
            <MenuItem value="CANCELLED">CANCELLED</MenuItem>
          </Select>
        </FormControl>
      ),
    });

    updatedTableCols.push({
      field: 'view',
      headerName: 'View',
      width: 110,
      sortable: false,
      renderCell: (params) => (
        <Button
          variant="contained"
          sx={{
            bgcolor: 'primary.main', // Use theme color
            color: '#FFFFFF',
            textTransform: 'none',
            '&:hover': { bgcolor: 'primary.dark' }, // Use theme color
            px: 1.5,
            py: 0.6,
            borderRadius: 1,
          }}
          onClick={() => {
            // keep your action here; example placeholder
            console.log('View clicked for row', params.row);
          }}
        >
          <VisibilityIcon fontSize="small" />
        </Button>
      ),
    });
  }

  const handleStatusChange = (params, e) => {
    // placeholder: add your update status logic
    console.log('handleStatusChange', params.row, e.target.value);
  };

  return (
    // OPTIMIZED: Use Box for layout and responsive padding.
    // This removes the need for fixed maxWidth on child components,
    // allowing the layout to adapt to the expanding sidenav.
    <Box
      component="section"
      sx={{
        background: '#F7F9FC',
        minHeight: '100vh',
        width: '100%',
        boxSizing: 'border-box', // Ensures padding doesn't add to width
      }}
    >
      {loading && <LinearIndeterminate />}

      {/* FORM CARD */}
      <Paper
        elevation={1}
        sx={{
          background: '#FFFFFF',
          color: '#1A1A1A',
          padding: { xs: 3, md: 5 },
          borderRadius: 2,
          border: '1px solid #E0E6ED',
          mb: 4, // Add margin bottom to space from table
          // REMOVED: maxWidth: 1100
          // REMOVED: margin: '32px auto'
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: 'center',
            mb: 2.5,
            color: 'primary.main', // Use theme color
            fontWeight: 700,
            letterSpacing: '0.2px',
          }}
        >
          Batch Management
        </Typography>

        <Divider sx={{ borderColor: '#E0E6ED', mb: 3 }} />

        <form onSubmit={handleSubmit(handleBatchCreation)}>
          <Box
            display="grid"
            gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }}
            gap={3}
          >
            <TextField
              label="Batch Name *"
              {...register('batchName', { required: 'Batch Name is required' })}
              error={!!errors.batchName}
              helperText={errors.batchName?.message}
              InputLabelProps={textInputLabelProps} // Apply reusable style
              sx={textInputSx} // Apply reusable style
              fullWidth
            />

            <TextField
              label="Duration (months) *"
              {...register('durationInMonths', { required: 'Required' })}
              error={!!errors.durationInMonths}
              helperText={errors.durationInMonths?.message}
              InputLabelProps={textInputLabelProps} // Apply reusable style
              sx={textInputSx} // Apply reusable style
              fullWidth
            />

            <FormControl fullWidth>
              <InputLabel sx={textInputLabelProps.sx}>Course *</InputLabel>
              <Select
                defaultValue=""
                {...register('course', { required: 'Required' })}
                sx={selectSx} // Apply reusable style
              >
                {activeCourse?.map((c) => (
                  <MenuItem key={c.courseId} value={c}>
                    {c.courseName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel sx={textInputLabelProps.sx}>Status *</InputLabel>
              <Select
                defaultValue=""
                {...register('status', { required: 'Required' })}
                sx={selectSx} // Apply reusable style
              >
                <MenuItem value="ACTIVE">ACTIVE</MenuItem>
                <MenuItem value="UPCOMING">UPCOMING</MenuItem>
                <MenuItem value="COMPLETED">COMPLETED</MenuItem>
                <MenuItem value="CANCELLED">CANCELLED</MenuItem>
              </Select>
            </FormControl>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Controller
                name="batchCreationMonth"
                control={control}
                render={({ field }) => (
                  <DatePicker
                    label="Starting Date"
                    {...field}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        sx: textInputSx, // Apply reusable style
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>

            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Controller
                name="batchTime"
                control={control}
                render={({ field }) => (
                  <TimePicker
                    label="Batch Time"
                    {...field}
                    slotProps={{
                      textField: {
                        fullWidth: true,
                        sx: textInputSx, // Apply reusable style
                      },
                    }}
                  />
                )}
              />
            </LocalizationProvider>
          </Box>

          <Typography mt={2} sx={{ color: 'primary.main', fontWeight: 600 }}>
            End Date:{' '}
            {watchStart &&
              dayjs(watchStart)
                .add(Number(watchDuration || 0), 'month')
                .format('YYYY-MM-DD')}
          </Typography>

          <Box display="flex" justifyContent="center" gap={3} mt={4}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<AddBoxIcon />}
              sx={{
                bgcolor: 'primary.main', // Use theme color
                color: '#FFFFFF',
                px: 4,
                py: 1.2,
                '&:hover': { bgcolor: 'primary.dark', color: 'white' }, // Use theme color
                fontWeight: 700,
                textTransform: 'none',
              }}
            >
              Create Batch
            </Button>

            <Button
              type="reset"
              variant="contained"
              startIcon={<CancelIcon />}
              onClick={() => reset()}
              sx={{
                bgcolor: '#d21919ff', // Kept custom red, could be 'error.main'
                color: '#FFFFFF',
                px: 4,
                py: 1.2,
                '&:hover': { bgcolor: '#931111ff', color: 'white' }, // Kept custom red, could be 'error.dark'
                fontWeight: 700,
                textTransform: 'none',
              }}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>

      {/* TABLE SECTION */}
      {tableRows && updatedTableCols && (
        <Paper
          elevation={1}
          sx={{
            mb: 5, // Keep margin bottom
            p: 3,
            background: '#FFFFFF',
            borderRadius: 2,
            border: '1px solid #E0E6ED',
            // REMOVED: maxWidth: 1200
            // REMOVED: margin: '0 auto'
            // REMOVED: mt: 4 (handled by form's mb: 4)
          }}
        >
          <Typography
            variant="h5"
            sx={{ color: 'primary.main', fontWeight: 700, mb: 2 }}
          >
            Batch List
          </Typography>

          <TableComponent
            // no row click per your choice
            data={batches}
            role={role}
            tableRows={tableRows}
            tableCols={updatedTableCols}
            handleOnclick={undefined}
          />
        </Paper>
      )}
    </Box>
  );
};

export default BatchesManagement;