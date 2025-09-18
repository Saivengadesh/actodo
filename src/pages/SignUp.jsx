import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function SignUp(props) {
    const navigate=useNavigate()
    const users=props.users
    const setusers=props.setusers
    const [eusername, seteusername] = useState();
    const [epassword, setepassword] = useState();
function handleUInput(evt) {
    seteusername(evt.target.value);
  }

  function handlePInput(evt) {
    setepassword(evt.target.value);
  }
  function addUser()
  {
    setusers([...users,{username:eusername,password:epassword}])
    navigate("/")
  }
  return (
    <div className="bg-black p-10">
      <div className='bg-[#EFEFEF] p-10 border rounded-md'>
        <h1 className='text-3xl font-medium'>Hey hi</h1>
        <p className=''>Sign up here:)</p>
        <div className='flex flex-col gap-2 my-2'>
          <input 
          type='text'
          className="w-52 border-black p-1 bg-transparent border rounded-md" 
          placeholder='Username'
            onChange={handleUInput}   
          />

          <input 
          type='text'
          className="w-52 border-black p-1 bg-transparent border rounded-md" 
          placeholder='Password'
            onChange={handlePInput}   
          />

          <input 
          type='text'
          className="w-52 border-black p-1 bg-transparent border rounded-md" 
          placeholder='Confirm-Password'
          />

          <button className='bg-[#FCA201] w-24 p-1 rounded-md' onClick={addUser}>Sign Up</button>
          <p>Already have an account? <Link to={"/"} className='underline'>Login</Link></p>
        </div>
      </div>
      {/* <h1 className="text-3xl font-bold text-green-600">Sign Up</h1> */}
    </div>
  );
}
    
    