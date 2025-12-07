// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'

// import "./i18n.js";  //Import here

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <>
    <App />
    <div>Hii</div>
  </>
  // </StrictMode>,
)
