import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Welcomepage from '../src/components/welcome/Welcomepage'

import './App.css'
import Account from './components/account/Account'
import Create from './components/create/Create'
import Signin from './components/signin/Signin'
import { useState } from 'react'

function App() {
  const[welcome,setwelcome]=useState(true)
  const[signin,setsignin]=useState(false)
  const[create,setcreate]=useState(false)
  const[account,setaccount]=useState(false)
 const signinhandler=()=>{
        setwelcome(false);
        setaccount(false);
        setcreate(false);
        setsignin(true)
 }
 const createhandler=()=>{
        setwelcome(false);
        setaccount(false);
        setcreate(true);
        setsignin(false)
 }
 const accounthandler=()=>{
        setwelcome(false);
        setaccount(true);
        setcreate(false);
        setsignin(false)
 }
  return (
    <>
    <div className='welcomecontainer'>

{welcome&&<Welcomepage  signinhandler={signinhandler} createhandler={createhandler}/>}
{signin&&<Signin accounthandler={accounthandler}/>}
{create&&<Create accounthandler={accounthandler}/>}
{account&&<Account/>}

      
      
      
      
    </div>
    </>
  )
}

export default App
