import React from 'react'
import './App.css'
import { Router, RouterProvider } from 'react-router-dom'
import { bacend } from './Router'


function App() {
  return (
    <div>
    <RouterProvider router={bacend}/>
    </div>
  )
}

export default App
