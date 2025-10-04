import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx'
import { AuthProvider } from './Contexts/Patient.jsx';
import { DoctorAuthProvider } from './Contexts/Doctor.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DoctorAuthProvider>
    <AuthProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </AuthProvider>
    </DoctorAuthProvider>
  </StrictMode>,
)
