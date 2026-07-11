import React, { useState } from "react";

function Signup() {
    
  return (
    <>
      <div className="form">
        <h2>Signup Form</h2>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <input type="password" placeholder="Confirm Password" />
        <button>Signup</button>
      </div>
    </>
  );
}

export default Signup;
