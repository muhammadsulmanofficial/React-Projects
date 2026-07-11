import React from 'react'
import './CSS/LoginSignup.css'
import { useState } from 'react';

const LoginSignup = () => {

  const [state, setState] = useState("Login");
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{state}</h1>
        <div className="loginsignup-fields">
          {state === "Sign Up" ? <input type="text" placeholder='Your name' /> : <></>}
          <input type="email" placeholder='Email Address' />
          <input type="password" placeholder='Password' />
        </div>
        <button disabled={!isChecked} >Continue</button>
        {state === "Sign Up" ? <p className='loginsignup-login'>
          Already have an account? <span onClick={() => setState("Login")}>Login here</span>
        </p> : <p className='loginsignup-login'>
          Create an account? <span onClick={() => setState("Sign Up")}>Sign Up</span>
        </p>}
        
        <div className="loginsignup-agree">
          <input 
          type="checkbox"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
          />
            <p>By Continuing, i agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  )
}

export default LoginSignup