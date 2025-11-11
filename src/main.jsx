import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AllCardsProvider } from './Context/AllCardsContext.jsx'
// import { MyCartProvider } from './Context/MyCartContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AllCardsProvider>
        {/* <MyCartProvider> */}
          <App />
        {/* </MyCartProvider> */}
      </AllCardsProvider>
    </BrowserRouter>
  </StrictMode>,
)
