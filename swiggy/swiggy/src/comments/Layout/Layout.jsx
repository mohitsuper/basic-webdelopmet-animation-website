import React from 'react'
import Navbar from '../Navbar.jsx/Navbar'
import Footer from '../Footer/Footer'

export default function Layout({children}) {
  return (
    <div>
      <Navbar/>
       <div className="main min-h-screen w-full"> 
         {children}
       </div>
      <Footer/>
    </div>
  )
}
