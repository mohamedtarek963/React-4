import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ListImageContextProvider from './Context/ListImageContext.jsx'
ReactDOM.createRoot(document.getElementById('root')).render(
<BrowserRouter>
<ListImageContextProvider >
   <App/>
   </ListImageContextProvider>
</BrowserRouter>

)
