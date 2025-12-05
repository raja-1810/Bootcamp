import React from 'react'
import Navbar from './components/Navbar'
import { Outlet } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Sidebar from './components/Sidebar'


const App = () => {
   
  return (
    <>
      <ToastContainer />
      <Navbar />
      <section className='main'> 
        <Sidebar />
        <div className='outlet-container'>
          <Outlet />
        </div>
      </section>
    </>
  )
}

export default App
