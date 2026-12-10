import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RouterProjectApp from "./routerProject/RouterProjectApp.jsx";
import ProductsProvider from './context/ProductsContext.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>

  <ProductsProvider> 
    <RouterProjectApp />
   </ProductsProvider>
  </StrictMode>

)
