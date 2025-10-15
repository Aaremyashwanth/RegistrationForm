import React from 'react'
import './welcome.css'
import { Link } from 'react-router-dom'
const Welcomepage = ({signinhandler, createhandler}) => {
  const login=()=>{
signinhandler()
  }
  const create=()=>{
createhandler()
  }
  return (
    <div className='welcome'>
      <div className='hero'>
        <div className='heading'>
        <h1>Welcome to PopX</h1> 
       <p>Lorem ipsum dolor sit amet,<br></br> 
        impedit accusamus quos.</p>
        </div>
       
        <div>
          
        <button className='btn create' onClick={()=>create()}>Create Account</button>
       
        </div>
        <div>
          
        <button className='btn login' onClick={()=>login()}>Already Registered? Login</button>
        
        </div>
        </div>
        </div>
  )
}

export default Welcomepage