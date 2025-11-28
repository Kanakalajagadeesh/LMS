import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';

export default function LinearIndeterminate() {
  return (
    <Box 
         sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            zIndex: 2000, // ensure it stays above everything
        }}
    >
      <LinearProgress 
        sx={{
          height: 4,
          "& .MuiLinearProgress-bar": {
            backgroundColor: "#FFD700", // golden/yellow progress bar
          },
          backgroundColor: "rgba(255, 255, 255, 0.2)", // subtle track
        }}
      />
    </Box>
  );
}
