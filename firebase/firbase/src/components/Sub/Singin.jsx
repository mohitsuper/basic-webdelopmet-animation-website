
import React, { useEffect } from 'react';
import { getDatabase,set,ref } from 'firebase/database';
import { app } from '../../firebase/Firebse';
import { useState } from 'react';
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';

import { useLocation, useNavigate } from 'react-router-dom';

export default function Signin() {
    let navigate = useNavigate();
    let location = useLocation();
    const localtionStateUser = location.state ? location.users : null;
    console.log(location.state)
    const [email, setEmail] = useState(localtionStateUser ? localtionStateUser.email : '');
    const [password, setPassword] = useState(localtionStateUser ? localtionStateUser.password : '');
    
    const [gender, setGender] = useState(localtionStateUser ? localtionStateUser.gender : '');

    let [ProfileImage,setProfileImage] = useState(localtionStateUser ? location.state.ProfileImage : '');
    
    const [name, setName] = useState(localtionStateUser ? localtionStateUser.name : '');

 
    useEffect(() => {
        if (location.state) {
            setName(location.state.name);
            setEmail(location.state.email);
            setPassword(location.state.password);
            setGender(location.state.gender);
            setProfileImage(location.state.ProfileImage)
        }
    }, [location.state]);

    
    const Datasend = async (e) => {
        e.preventDefault();
        const db = getDatabase(app);
        const userRef = set(ref(db, "users/" + name), {
            email,
            password,
            name,
            ProfileImage, 
            role:"user",
            gender
        });

        userRef.then(() => {
            alert("Data Added");
            setName('');
            setEmail('');
            setPassword('');
            setProfileImage(null);
            navigate('/showdata');
        }).catch((error) => {
            alert(error.message);
        });
    };


  return (
    <div className='flex flex-col bg-blue-100 h-full justify-center items-center w-full p-5'>
    <h1 className='text-3xl font-bold mb-5'>
        {
            location.state?"Update page":"Singin page"
        }
    </h1>
    <form className='bg-white p-6 rounded-lg shadow-md w-full max-w-sm' onSubmit={Datasend}>
        <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2'>Username:</label>
            <input 
                type="text" 
                placeholder='Name' 
                onChange={(e) => setName(e.target.value)} 
                value={name} 
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
        </div>
        <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2'>Email:</label>
            <input 
                type="email" 
                placeholder='Email' 
                onChange={(e) => setEmail(e.target.value)} 
                value={email} 
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
        </div>
        <div className='mb-4'>
            <label className='block text-gray-700 text-sm font-bold mb-2'>Password:</label>
            <input 
                type="password" 
                onChange={(e) => setPassword(e.target.value)} 
                value={password} 
                placeholder='Password' 
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
            />
        </div>
        {
            location.state &&
            <>
            <div className='mb-4'>
                <label className='block text-gray-700 text-sm font-bold mb-2'>profile image:</label>
                <input 
                    type="name"  
                    placeholder='upload Link' 
                    onChange={(e) => setProfileImage(e.target.value)}
                    value={ProfileImage}
                    className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                    />
            </div>
            <div className='mb-4'>
                <label className='block text-gray-700 text-sm font-bold mb-2'>Gender:</label>
                <select
                onChange={(e)=>setGender(e.target.value)}
                value={gender}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline' >
                <option value="select">select</option>
                    <option value="male">male</option>
                    <option value="female">female</option>
                    <option value="other">other</option>
                </select>
            </div>
        </>
        }
        <button 
            type="submit" 
            className='bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
        >
        {
            localtionStateUser?"Update":"Submit"
        }

        </button>
    </form>
</div>

  );
}