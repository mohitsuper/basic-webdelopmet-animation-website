import React, { useState } from 'react'
import Layout from './Layout'
import Sublinks from './Sublinks'
import {getDatabase,ref,set} from 'firebase/database'
import {app} from '../firebase/Firebse'
import { Outlet } from 'react-router-dom'

export default function Home() {
  let data = [
    {
    name:"login",
    link:"/login",
    },
    {
      name:"showdata",
      link:"/showdata",
    },
    {
      name:"singin",
      link:"/",
    },
    {
      name:"dashboard",
      link:'/dashboard'
    }
  ]


  let [name,setName] = useState('')
  let [email,setEmail] = useState('')
  let [password,setPassword] = useState('')
  let SendData =(e)=>{
    e.preventDefault()
    console.log(name,email,password)
    let db = getDatabase(app);
    let data = set(ref(db, 'users/'+name),{name,email,password});
    setName('')
    setEmail('')
    setPassword('')

  }
  return (
    <Layout>
      <div className="h-screen flex">
        <div className="w-[15%] bg-blue-200">
          <Sublinks data={data}/>
        </div>
        <div className="w-[85%] h-full overflow-y-scroll">
          <Outlet/>
        </div>
      </div>
    </Layout>
  )
}
