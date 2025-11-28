import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AdminContextProvider from './context/AdminContext.jsx'
import AppContextProvider from './context/AppContext.jsx'
import DoctorContextprovider from './context/DoctorContext.jsx'


createRoot(document.getElementById('root')).render(
      <BrowserRouter>
            <AdminContextProvider>
                  <DoctorContextprovider>
                        <AppContextProvider>
                              <App />
                        </AppContextProvider>
                  </DoctorContextprovider>
            </AdminContextProvider>
      </BrowserRouter>  
)
