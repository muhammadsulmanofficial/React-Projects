import React from "react";

function Login({setIsLogin}) {
  return (
    <>
      <div className="form">
        <h2>Login Form</h2>
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <a href="#">Forgot Password?</a>
        <button>Login</button>
        <p>
          Not a member{" "}
          <span>
            <a href="#" onClick={() => setIsLogin(false)}>
              Signup now
            </a>
          </span>
        </p>
      </div>
    </>
  );
}

export default Login;
