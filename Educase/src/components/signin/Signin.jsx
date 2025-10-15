import React, { useState } from 'react'
import './signin.css'
const Signin = ({accounthandler}) => {
  const[Error,setError]=useState()
  const[data,setdata]=useState(
    {email:"",
    password:""}
  )
  const{email,password}=data
  const handle=(e)=>{
    const{name,value}=e.target
    setdata((pre)=>({...pre,[name]:value}));
  }
  const account=(e)=>{
    e.preventDefault()
    const p=sessionStorage.getItem("Password");
const em=sessionStorage.getItem("Email");
try {
  if(email==em &&p== password){

      accounthandler()
    }else{
      setError("Enter correct password & email")
    }
} catch (error) {
  setError("Something went wrong")
}
    
  }
  return (
    <div className='signincontainer'>
        <div >
            <h1>Signin to your<br></br>
            PopX account</h1>
            <p>Lorem ipsum dolor sit amet,<br></br>
            consectetur adipiscing elit,</p>
        </div>
        <div>
            <form action="" className='form' onSubmit={account}>
            <label htmlFor="">Email Address</label><br></br>
            <input type="text" placeholder='Enter email address' name='email' value={email} onChange={handle}/><br></br>
            <label htmlFor="">Password</label><br></br>
            <input type="text" placeholder='Enter password' name='password' value={password} onChange={handle}/><br></br>
            <button type='submit' className='loginbtn' >Login</button>
            </form>
            {Error&&<p style={{color:"red"}}>{Error}</p>}
        </div>
    </div>
  )
}

export default Signin