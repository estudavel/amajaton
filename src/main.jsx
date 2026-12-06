import { createRoot } from 'react-dom/client'
import { BrowserRouter, HashRouter } from 'react-router-dom'
import { App } from './App.jsx'
import './styles.css'

const Router = import.meta.env.MODE === 'portable' ? HashRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <Router>
    <App />
  </Router>,
)
