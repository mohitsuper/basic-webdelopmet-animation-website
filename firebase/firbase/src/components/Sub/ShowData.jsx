import React, { useEffect, useState } from 'react'
import { app } from '../../firebase/Firebse'
import { getDatabase,ref,onValue, remove } from 'firebase/database'
import { useNavigate } from 'react-router-dom'

export default function ShowData() {
   let [data, setData] = useState(null)
   let navigate = useNavigate()
   useEffect(()=>{
    const db = getDatabase(app)
    const dataRef = ref(db, 'users');
    onValue(dataRef, (snapshot) => {
        let data  = snapshot.val();
        setData(data)
    })
   },[])

   let Removeitem =(key)=>{
    const db = getDatabase(app)
    const dataRef = ref(db, 'users/'+key);
    remove(dataRef)
   }

   let Update =(key,value)=>{
      navigate('/',{state:[key,value]})
   }
  return (
    
        (data )?
        <div className='  bg-blue-100 w-full px-10 py-10 h-screen overflow-scroll'>
        <div className='bg-white p-4 xl:w-full md:w-[720px] w-[520px] overflow-scroll'>
            <h1 className='text-center py-5 text-2xl font-bold'>Show Data</h1>
            <table className='min-w-full border-collapse border border-gray-300'>
                <thead className=''>
                    <tr>
                        <th className='border border-gray-300 p-2'>Sr No</th>
                        <th className='border border-gray-300 p-2'>Name</th>
                        <th className='border border-gray-300 p-2'>Email</th>
                        <th className='border border-gray-300 p-2'>Password</th>
                        <th className='border border-gray-300 p-2'>Gender</th>
                        <th className='border border-gray-300 p-2'>Action</th>
                        <th className='border border-gray-300 p-2'>User profile image</th>
                        <th className='border border-gray-300 p-2'>Delete</th>
                        <th className='border border-gray-300 p-2'>Update</th>
    
                    </tr>
                </thead>
                <tbody className=''>
                    {
                        data && Object.entries(data).map(([key, value], index) => {
                            return (
                                <tr key={key} className={ `${index % 2 === 0 ? 'bg-white' : 'bg-gray-100'} hover:bg-gray-200 text-center `}>
                                    <td className='border border-gray-300 p-2'>{index + 1}</td> 
                                    <td className='border border-gray-300 p-2'>{value.name}</td> 
                                    <td className='border border-gray-300 p-2'>{value.email}</td> 
                                    <td className='border border-gray-300 p-2'>{value.password}</td> 
                                    <td className='border border-gray-300 p-2'>{value.gender}</td> 
                                    <td className='border border-gray-300 p-2'>{value.role}</td> 
                                    <td className='border border-gray-300 p-2 flex justify-center items-center'>
                                        
                                        <img src={value.ProfileImage} alt="" className='w-20 h-20 object-cover'/></td> 
                                    <td className='text-center text-2xl text-red-500 cursor-pointer border border-gray-300 p-2' onClick={()=>Removeitem(key)}>&times;</td>
    
                                    <td className='text-blue-500 text-center border border-gray-300 p-2 cursor-pointer' onClick={()=>Update(key,value)}>Update</td>
    
                                </tr>
                            );
                        })
                    }
                </tbody>
            </table>
        </div>
    </div>
    :
    <h1>data not found</h1>
)
}
