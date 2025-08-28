import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Header from './components/Header';
import BrainDumpPage from './pages/BrainDumpPage';
import CanvasPage from './pages/CanvasPage';

// New Gruvbox-inspired theme
const pleasantTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#83a598', // Muted Aqua/Blue
    },
    secondary: {
      main: '#d65d0e', // Muted Orange
    },
    background: {
      default: '#282828',
      paper: '#3c3836',
    },
    text: {
      primary: '#ebdbb2',   // Cream
      secondary: '#a89984', // Grey
    },
  },
  typography: {
    fontFamily: 'Inter, system-ui, Avenir, Helvetica, Arial, sans-serif',
    h4: {
        color: '#fabd2f' // Muted Yellow for titles
    },
    h6: {
        color: '#ebdbb2'
    }
  },
});

function App() {
  return (
    <ThemeProvider theme={pleasantTheme}>
      <CssBaseline />
      <Router>
        <Header />
        <Routes>
          <Route path="/" element={<BrainDumpPage />} />
          <Route path="/canvas" element={<CanvasPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
