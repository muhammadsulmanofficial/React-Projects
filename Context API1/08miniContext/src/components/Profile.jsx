// // ik hum dekh lein data kis tarah access hota ha wo dekh lein gi

import React, { useContext } from 'react'
import UserContext from '../context/UserContext'


function Profile() {
    const {user} = useContext(UserContext);

    if(!user) return <div>Please Login</div>

    return <div>Welcome, {user.username}</div>
}

export default Profile






// import React, {useContext} from "react";
// import UserContext from "../context/UserContext";

// function Profile() {
//     const {user} = useContext(UserContext); /* Profile ne box khola aur user nikal liya */
//     if (!user) return <div>please login</div>


//     /* const { user } = useContext(UserContext);

//     Ye kya kar rahi hai?

//     Ye Provider wala box 📦 khol kar sirf user property nikaal rahi hai.

//     Matlab internally mil raha hai:

//     {
//         user: {
//              username: "Sulman",
//             password: "123"
//         },
//         setUser: function
//     }

//     Destructuring ke baad:

//         user = {
//             username: "Sulman",
//             password: "123"
//         } 
            
// */


//     return (
//         <>
//         <h1>Welocome, {user.username} and your password is ({user.password})</h1>
//         </>
//     )
//     //yhan par hum conditional return use karrahey hein, Condition ki mutabiq 1 return select ho raha ha
// }

// export default Profile;



















 