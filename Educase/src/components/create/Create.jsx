import React, { useEffect, useState } from 'react'
import './create.css'

const Create = ({accounthandler}) => {
  const [data,setdata]=useState({
    FullName:"",
    PhoneNumber:"",
    Email:"",
    Password:"",
    Companyname:"",
    Agency:""
  })
  const{FullName,PhoneNumber,Email,Password,Companyname,Agency}=data;
  const inputhandler = (e) => {
    const { name, value } = e.target;
    setdata((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };
const account = (e) => {
    e.preventDefault(); 
   
    sessionStorage.setItem('FullName',FullName);
    sessionStorage.setItem('Email',Email);
    sessionStorage.setItem('Password',Password);
    
    
    accounthandler();
    console.log(data); 
  };
  return (
    <div className='createcontainer'>
        <div>
            <h1>Create your<br></br>
        PopX account</h1>
        </div>
        
        <div>
            <form action="" onSubmit={account}>
                <label htmlFor="" className='formcreate-label'>Full Name</label><br></br>
                <input type="text" className='formcreate' name='FullName' value={FullName} onChange={inputhandler}/><br></br>
                <label htmlFor="" className='formcreate-label'>Phone number</label><br></br>
                <input type="text" className='formcreate' name='PhoneNumber' value={PhoneNumber} onChange={inputhandler}/><br></br>
                <label htmlFor="" className='formcreate-label'>Email address</label><br></br>
                <input type="text" className='formcreate' name='Email' value={Email} onChange={inputhandler}/><br></br>
                <label htmlFor="" className='formcreate-label'>Password</label><br></br>
                <input type="text" className='formcreate' name='Password' value={Password} onChange={inputhandler}/><br></br>
                <label htmlFor="" className='formcreate-label'>Company name</label><br></br>
                <input type="text" className='formcreate' name='Companyname' value={Companyname} onChange={inputhandler}/><br></br>
                <div className='radiobtn'>
                <p>Are you an Agency?</p>
                <input type="radio" name='Agency' value={"Yes"} checked={Agency==="Yes"} onChange={inputhandler}/>Yes
                <input type="radio" name='Agency' value={"No"} checked={Agency==="No"} onChange={inputhandler}/>No
                </div>
                <button type='submit' className='bb create' >Create Account</button>

            </form>
        </div>
        
    </div>
  )
}

export default Create