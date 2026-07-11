// //ik me hum dekh lein data kis tarah send hota ha wo dekh lein gi

import React, { useContext, useState } from 'react'
import UserContext from '../context/UserContext';

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  
  const {setUser} = useContext(UserContext);


  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({username, password});
    setUsername("");
    setPassword("");
  }

  return (
    <div>
      <input type="text" placeholder='Enter username'  value={username} onChange={(e) => setUsername(e.target.value)}/>
      {" "}
      <input type="password" placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)}/>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login;







// import React from 'react'
// import { useState, useContext } from 'react'
// import UserContext from '../context/UserContext'

// function Login() {
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");

//     const {setUser} = useContext(UserContext); /* useContext -> yeah box khol raha ha or setUser nikaal raha ha */
//     //useContext hum userContext me say data ko fetch karney ki liyey use kartey hein

//     /* const {setUser} = useContext(UserContext);
//       idhar {setUser} yeah destructuring karraha ha.

//       useContext kya karta hai?

//       Ye Provider wala box kholta hai 📦

//       Yani internally ye milta hai:

//       {
//         user: null,
//         setUser: function
//       }

//       Hum sirf destructing kar key is object me say setUser nikaal rahey hein

//     */

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setUser({username, password});
//         /* Box update ho gaya 📦 Box me ab:
//         user = {
//             username: Sulman
//             password: 123
//           }

//           setUser({ 
//             username:username, 
//             password:password
//            });

//           Yahan kya ho raha hai?

//           Tum box update kar rahe ho 📦

//           Pehle box:

//           user = null

//           Submit ke baad:

//           user = {
//             username: "Sulman",
//             password: "123"
//           }

//         Yani:

//         👉 Tum ek object store kar rahe ho state me

//         Is liye curly braces {} lagai kyunki object bana rahe ho.
//         */
//     }

//   return (
//     <div>
//         <h2>Login</h2>
//         <input type="text"
//         value={username}
//         onChange={(e) => setUsername(e.target.value)}
//         placeholder='username' />
//         {" "}
//         <input type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder='password' />
//         <button onClick={handleSubmit}>Submit</button>
//     </div>
//   )
// }

// export default Login;
 
// /*
 
//  //Purey code ko summarize kar key
 
//                   Context = 📦 Box
//                   Provider = Box banane wala
//                   useContext = Box kholne wala
//                   setUser = Box update karne wala
//  */








