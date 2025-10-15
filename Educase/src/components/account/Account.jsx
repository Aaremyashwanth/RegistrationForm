import React, { useEffect, useRef } from 'react'
import  Profile  from '../../assets/generation-1.png';
import  camera  from '../../assets/camera-solid-full.svg';

import './Account.css'
import { useState } from 'react';
const Account = () => {
  const uploadpicture=useRef()
const[profileDP,setprofileDp]= useState(Profile)
 const[fullname,setfullname]= useState()
 const[email,setemail]= useState()
 
 useEffect(()=>{
const f=sessionStorage.getItem("FullName");
const e=sessionStorage.getItem("Email");
setfullname(f);
setemail(e)
 },[])

const submithandler=(e)=>{
  e.preventDefault();
  uploadpicture.current.click();
}
const diplayprofilepic=()=>{
  const picurl=uploadpicture.current.files[0];
  const chacheurl=URL.createObjectURL(picurl);
  setprofileDp(chacheurl);

}

  return (
    <div className='body'>
      <div>
        <h3 className='accounttitle'>Account Settings</h3>
      </div>
      <div className='bg'>
      
      <div className='imgandname'>
        <div className='profileimage'>
          <div className='profile'>

            <img  src={profileDP} alt="photo" />
          </div>
            <div className='icon'>
            <form action=""  >
             
                <img src={camera} alt="camera" onClick={submithandler} />
               
              <input type="file" id="file" ref={uploadpicture} onChange={diplayprofilepic} hidden/>
            </form>
            
            </div>
        </div>
        <div className='profilename-container'>
            <h4 className='name'>{fullname}</h4>
            <h4 className='email'>{email}</h4>
        </div>
      </div>
      <div className='about'>
        <p>Lorem ipsum dolor sit amet consectetur 
            adipisicing elit. Magni debitis rerum dignissimos
             voluptate earum ipsum, labore illo libero doloremque
              cupiditate consectetur nemo nam iusto tempora vel, </p>
      </div>
      </div>
      <div className='dots'>
      </div>
      <div className='g'></div>
      <div className='dots'>
      </div>
      
    </div>
  )
}

export default Account
