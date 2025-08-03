import React, { useContext } from 'react'
import { Link, Router } from 'react-router-dom'
import { Context } from '../commenData/Context'

export default function Navbar() {
  let location = useContext(Context);
  let data = [
    {
      name:"Home",
      link:"/",
    },
    {
      name:"about",
      link:"/about",
    },
    {
      name:`${(location.count)?location.count[0]:"user"}`,
      link:"/user",
    },
  ]
  return (
    <div className="bg-blue-300 flex items-center px-10 p-4 gap-8 justify-between ">
    <div className="">
      firebase
    </div>
    <div className='flex gap-10'>
    {
      data.map((v,i)=>{
        return(
          <div key={i}>
          <Link to={v.link} className="text-white hover:text-gray-200 transition duration-200">
              {v.name}
          </Link>
        </div>
        )
      })
    }
    </div>
   </div>
)
}
