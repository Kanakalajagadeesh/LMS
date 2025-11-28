import { createTheme } from "@mui/material/styles";

const themeStyle = createTheme({
  palette: {
    primary: { main: "#1976D2" },         // Blue
    secondary: { main: "#455A64" },       // Blue Gray
    background: {
      default: "#F7F9FC",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#1A1A1A",
      secondary: "#333333",
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "Inter, sans-serif",
  },
});

export default themeStyle;
