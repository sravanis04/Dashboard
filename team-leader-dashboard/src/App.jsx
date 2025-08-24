import React from 'react';
import TeamLeaderDashboard from './TeamLeaderDashboard';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme(); // You can customize your theme here

function App() {
  return (
    <ThemeProvider theme={theme}>
      <TeamLeaderDashboard />
    </ThemeProvider>
  );
}

export default App;