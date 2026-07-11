// import React from "react";
// import UserContext from "./UserContext";
// import { useState } from "react";

// const UserContextProvider = ({children}) => { //children ik generic name ha, matlab jo bhi ap ki pass araha ha usko asetis pass karo
//     //children matlab jo bhi is component ki andar likha ho ga

//     const [user, setUser] = useState(null); /* user = null matlab koi login nai ha */

//     return (
//         <UserContext.Provider value={{user, setUser}}>
//         {/*  BOX me data daal raha hai📦 UserContext box me:

//         value = {   // JSX ka JS mode
//            { user, setUser }  // actual object
//         }

//         👉 Pehla {} = JSX ka rule
//         👉 Dusra {} = JavaScript object

//     Tumhara Provider basically ye kar raha hai:

//     const [user, setUser] = useState(null);

//     React ne ek box 📦 bana diya:

//     Box:
//         {
//             user: null,
//             setUser: function
//         }

//     Phir ye box sab children ko de diya:

//         Login
//         Profile

//         UserContextProvider
//               📦
//           /       \
//         Login    Profile

// //   */}
//         {children} {/* Matlab login, profile in donon ko access mil gaya yani login or profile component ko is object ki value mil gai jo provider me de thi*/}
//         </UserContext.Provider>
//     )
// }

// export default UserContextProvider;




import React, { useState } from "react";
import UserContext from "./UserContext";

const UserContextProvider = ({children}) => {
    const [user, setUser] = useState(null);

    return (
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider;

