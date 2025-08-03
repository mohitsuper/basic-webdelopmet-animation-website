import React, { useState } from 'react'
import {   BrowserRouter as Router, Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Navbar from './components/Navbar'
import About from './components/About'
import Singin from './components/Sub/Singin'
import Layout from './components/Layout'
import ShowData from './components/Sub/ShowData'
import Login from './components/Sub/Login'
import Dashbord from './components/Sub/Dashbord'
import User from './components/User'
import {Context} from './commenData/Context'
import Descriped from './components/Descriped'
export default function App() {
  let [count,setCount] = useState(null)
  let [product,setProduct] = useState(null)
  return (
    <Context.Provider value={{count,setCount,product,setProduct}}>
    <Router>
        <Routes>
            <Route path="/" element={<Home/>} children={
              <>
              <Route path="/" element={<Singin/>} />
              <Route path="/showdata" element={<ShowData/>} />
              <Route path={`/descriped/:id`} element={<Descriped/>} />
              <Route path='/login' element={<Login/>}/>
              <Route path='/dashboard' element={<Dashbord/>}/>
              <Route path='/user' element={<User/>}/>
              <Route path="/about" element={<About/>} />
              </>
            }/>
        </Routes>
    </Router>
    </Context.Provider>
  )
}
