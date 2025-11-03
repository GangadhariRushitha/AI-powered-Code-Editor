import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify';
import { ChatProvider } from './Context/ChatContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
 
      
    <ChatProvider> 
      <App />

    <ToastContainer/>
    </ChatProvider>
  </StrictMode>,
)
