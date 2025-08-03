import React, { useState } from 'react';
import { getDatabase, onValue, ref, set } from 'firebase/database';
import { useNavigate } from 'react-router-dom';
import {app} from '../../firebase/Firebse'

export default function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        const db = getDatabase(app);
        const userRef = ref(db, "users/"+ username); 
        onValue(userRef,(s)=>{
            let data = s.val();
            console.log(data)
            if((data.password==password)&&(data.name==username)){
                alert("Login Successful");
                navigate('/dashboard',{state:[username,password]}); 
            }
            else{
                alert("Invalid Credentials");
            }
        })
        .then(() => {
            console.log("Data fetched");
        })
        .catch((error) => {
            alert(error.message);
        });
    };

    return (
        <div className='flex flex-col bg-blue-100 h-screen justify-center items-center p-5'>
            <h1 className='text-3xl font-bold mb-5'>Login</h1>
            <form className='bg-white p-6 rounded-lg shadow-md w-full max-w-sm' onSubmit={handleLogin}>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2'>Username:</label>
                    <input 
                        type="text" 
                        placeholder='Enter your username' 
                        onChange={(e) => setUsername(e.target.value)} 
                        value={username} 
                        className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                        required
                    />
                </div>
                <div className='mb-4'>
                    <label className='block text-gray-700 text-sm font-bold mb-2'>Password:</label>
                    <input 
                        type="password" 
                        placeholder='Enter your password' 
                        onChange={(e) => setPassword(e.target.value)} 
                        value={password} 
                        className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                        required
                    />
                </div>
                <button 
                    type="submit" 
                    className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
                >
                    Login
                </button>
            </form>
            <p className='mt-4 text-gray-600'>
                Don't have an account? <a href="/signup" className='text-blue-500 hover:underline'>Sign Up</a>
            </p>
        </div>
    );
}