import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { NavbarProvider } from './context/NavbarContext'
import { ExpensesProvider } from './context/ExpensesContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <NavbarProvider>
      <AuthProvider>
        <ExpensesProvider>
          <App />
          <Toaster position="top-center" />
        </ExpensesProvider>
      </AuthProvider>
    </NavbarProvider>
  </StrictMode>


)
