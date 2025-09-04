import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import WeatherApp from './WeatherApp.jsx'
import Timer from './Timer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <WeatherApp /> */}
    <Timer />

  </StrictMode>
)


// city - temp C, temp F, condition
