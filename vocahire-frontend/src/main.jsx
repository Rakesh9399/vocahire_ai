import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import "swiper/swiper-bundle.css";
import "flatpickr/dist/flatpickr.css";

import { AppWrapper } from "./components/common/PageMeta.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";
import { AuthProvider } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";


createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <ThemeProvider>
      <AppWrapper>
        <App />
        <Toaster position="top-center" />
      </AppWrapper>
    </ThemeProvider>
  </AuthProvider>,
)
