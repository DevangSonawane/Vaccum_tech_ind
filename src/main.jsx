import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ThemeProvider } from '@/components/ThemeProvider';
import { AppearanceProvider } from '@/contexts/AppearanceContext';
createRoot(document.getElementById('root')).render(<StrictMode>
    <ThemeProvider defaultTheme="system" enableSystem>
      <AppearanceProvider>
        <App />
      </AppearanceProvider>
    </ThemeProvider>
  </StrictMode>);
