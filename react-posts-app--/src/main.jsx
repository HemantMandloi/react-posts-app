import { StrictMode } from 'react'
import ReactDom from "react-dom/client";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {PostProvider} from "./context/PostContext";

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PostProvider>
    <App />
    </PostProvider>
  </StrictMode>
)
