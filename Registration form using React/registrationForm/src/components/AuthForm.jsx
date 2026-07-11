import React, { useState, useEffect } from "react";
import Login from "./Login";
import Signup from "./Signup";

function AuthForm() {

  const [isLogin, setIsLogin] = useState(true);


  return (
    <div className="container">
      <div className="form-container">
        <div className="form-toggle">
          <button className={isLogin ? "active" : ""} onClick={() => setIsLogin(true)}>
            Login
          </button>
          <button className={!isLogin ? "active" : ""} onClick={() => setIsLogin(false)}>
            Signup
          </button>
        </div>
        { isLogin ? <Login setIsLogin={setIsLogin}/> : <Signup/> }

      </div>
    </div>
  );
}

export default AuthForm;

/*

{isLogin ? <> ... </> : <> ... </>}

یہ conditional rendering ہے۔

Dry run:

Initial state
isLogin = true

React یہ render کرے گا:

Login Form
جب Signup button click ہوگا
setIsLogin(false)

اب state:

isLogin = false

React دوبارہ render کرے گا:

Signup Form
3️⃣ React میں یہ طریقہ کیوں استعمال ہوتا ہے

React میں ہم UI کو state کے مطابق change کرتے ہیں۔

یہ concept کہلاتا ہے:

Conditional Rendering

یعنی:

state change → UI change */
