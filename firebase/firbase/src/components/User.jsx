import React, { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Context } from '../commenData/Context';
import { getDatabase, ref, onValue } from 'firebase/database';
import { app } from '../firebase/Firebse';

export default function User() {
  const [user, setUser ] = useState(null);
  const location = useContext(Context);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (location.count) {
      const db = getDatabase(app);
      const userRef = ref(db, 'users/' + location.count[0]);
      onValue(userRef, (snapshot) => {
        const data = snapshot.val();
        setUser (data);
      });
    }
  }, [location.count]); // Add location.count as a dependency

  console.log((user)?user.ProfileImage:"no");
  // Check if user data is still loading
  if (!user) {
    return (
      <div className="h-screen w-full flex flex-col justify-center items-center bg-gray-100">
        <h1 className="text-3xl font-bold mb-4">Please login...</h1>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col justify-center items-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">User  Page</h1>

      <div className="border rounded-lg shadow-lg overflow-hidden p-10 flex justify-center items-center flex-col">
        <button
          className='bg-red-400 text-xl text-white px-10 py-1 my-2 rounded-xl'
          onClick={() => navigate('/', { state: user })}
        >
          Edit
        </button>
        <img
  src={(user)? user.ProfileImage : ""}
  alt="User  Avatar"
  className="w-[50px] h-[50px] rounded-full object-cover"
/>


        <div className='flex gap-2'>
          <p className='text-xl font-bold'>Name:</p>
          <p className='text-lg'>{user.name || "Username"}</p>
        </div>
        <div className='flex gap-2'>
          <p className='text-xl font-bold'>Email:</p>
          <p className='text-lg'>{user.email || "User  email"}</p>
        </div>
        <div className='flex gap-2'>
          <p className='text-xl font-bold'>Password:</p>
          <p className='text-lg'>{user.password || "User  password"}</p>
        </div>
        <div className='flex gap-2'>
          <p className='text-xl font-bold'>Gender:</p>
          <p className='text-lg'>{user.gender || "User  password"}</p>
        </div>
      </div>
    </div>
  );
}