import React from 'react'
import ReactDOM from 'react-dom/client'
// import { Provider } from 'react-context' // removed unused import
import App from './App.jsx'
import './index.css'

// AuthContext, LanguageContext, ChatContext will be defined in App.jsx
// They're imported here for the provider pattern

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)