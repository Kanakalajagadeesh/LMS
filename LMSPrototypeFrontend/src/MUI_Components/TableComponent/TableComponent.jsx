/* TableComponent.jsx — Blue–Gray Premium (Light-only) */

import { memo } from 'react';
import { Paper, useMediaQuery, Box } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { useTheme } from '@mui/material/styles';

const defaultColumns = [
  { field: 'id', headerName: 'ID', flex: 0.3, minWidth: 50 },
  { field: 'firstName', headerName: 'First Name', flex: 1, minWidth: 120 },
  { field: 'lastName', headerName: 'Last Name', flex: 1, minWidth: 120 },
  { field: 'age', headerName: 'Age', type: 'number', flex: 0.5, minWidth: 80 },
  {
    field: 'fullName',
    headerName: 'Full Name',
    sortable: false,
    flex: 1.2,
    minWidth: 150,
    valueGetter: (value, row) => `${row.firstName || ''} ${row.lastName || ''}`,
  },
];

const defaultRows = [
  { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
  { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
  { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
  { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
  { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
  { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
  { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
  { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
  { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 },
];

const paginationModel = { page: 0, pageSize: 5 };

// 1. Add `tableHeight` prop with a default value
function TableComponent({
  data,
  tableCols,
  tableRows,
  tableHeight = 520, // <-- CHANGE: Added prop with default
  /* handleOnclick intentionally unused */
}) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        overflow: 'hidden',
        borderRadius: 1.5,
        p: 0,
        backgroundColor: '#FFFFFF',
      }}
    >
      {data ? (
        <Box
          sx={{
            minWidth: isMobile ? 500 : '100%',
            // 2. Use the `tableHeight` prop
            height: isMobile ? 'auto' : tableHeight, // <-- CHANGE: Using prop

            '& .MuiDataGrid-root': {
              border: 'none',
              borderRadius: 8,
              borderTopLeftRadius: 2,
              borderTopRightRadius: 2,
              backgroundColor: '#FFFFFF',
              // <-- CLEANUP: Removed 'display: flex' and 'alignItems: center'
            },

            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#F7F9FC',
              borderBottom: '1px solid #E0E6ED',
              fontWeight: 700,
              fontSize: '0.95rem',
              color: '#1A1A1A',
            },

            '& .MuiDataGrid-cell': {
              borderBottom: 'none',
              whiteSpace: 'normal',
              padding: '12px 16px',
              fontSize: '0.95rem',
              color: '#333333',
              // 3. Add flex properties to vertically center cell content
              display: 'flex', // <-- CHANGE: Added
              alignItems: 'center', // <-- CHANGE: Added
            },

            '& .MuiDataGrid-row': {
              backgroundColor: '#FFFFFF',
              margin: '6px 8px',
              borderRadius: 8,
              transition: 'all 0.14s ease-in-out',
              boxShadow: '0px 1px 3px rgba(22, 28, 36, 0.04)',
            },

            '& .MuiDataGrid-row:hover': {
              backgroundColor: '#F0F5FF', // hover row color
              transform: 'translateY(-1px)',
              boxShadow: '0px 6px 18px rgba(31,45,73,0.06)',
            },

            '& .MuiDataGrid-virtualScroller': {
              backgroundColor: 'transparent',
            },

            '& .MuiDataGrid-footerContainer': {
              borderTop: '1px solid #E0E6ED',
              backgroundColor: '#FFFFFF',
            },
          }}
        >
          <DataGrid
            // intentionally no onRowClick (user opted out)
            disableRowSelectionOnClick
            hideFooterSelectedRowCount
            getRowId={(row) =>
              row.userId || row.empId || row.id || row.courseId || row.batchId
            }
            rows={tableRows || defaultRows}
            columns={tableCols || defaultColumns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10]}
            autoHeight={isMobile}
            sx={{
              border: 'none',
              '& .MuiDataGrid-columnHeaderTitle': { fontWeight: 700 },
              // <-- CLEANUP: Removed 'display: flex' and 'alignItems: center'
            }}
          />
        </Box>
      ) : (
        <Box
          sx={{
            textAlign: 'center',
            py: 6,
            fontSize: '1.05rem',
            color: '#5F6368',
          }}
        >
          No data to display
        </Box>
      )}
    </Paper>
  );
}

export default memo(TableComponent);