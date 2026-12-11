import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.querySelector('[type="module"]')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
