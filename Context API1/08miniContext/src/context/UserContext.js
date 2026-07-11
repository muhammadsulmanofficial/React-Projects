import React from "react";
import { createContext } from "react";


const UserContext = createContext();  

export default UserContext;




 









//yeah to hamara part1 context ka ha
//Context ki saath humey ik provider bhi bnana hota ha jo humey data provide karey


/* userContext.js, UserContextProvider.jsx, Login.jsx, Profile.jsx and App.jsx is hisaab say hamarey files execute ho rahey hein*/

/*   
🧠 Sab se pehle basic concept (Real Life Example)

Socho:

🏫 School hai

Teacher 👨‍🏫 = Context Provider
Students 👦👦 = Components (Login, Profile)
Information 📝 = user data

Teacher sab students ko info deta hai

Isi ko React me kehte hain:

✅ Context API

STEP 1️⃣: Ye file execute hoti hai
📁 UserContext.js
const UserContext = createContext();
🔹 Ye kya hai?

Ye ek box create ho raha hai

Is box ka naam hai:

UserContext

Is box me data store hoga

Real life example:

Box bana:

📦 UserContext = empty box

Abhi isme kuch nahi hai

export:
export default UserContext;

Taake dusri files use kar saken

STEP 2️⃣: Ab ye file execute hoti hai
📁 UserContextProvider.js
const UserContextProvider = ({children}) => {
🔹 children kya hai?

children matlab:

👉 Jo bhi is component ke andar likha hoga

Example:

<UserContextProvider>

<Login/>
<Profile/>

</UserContextProvider>

To:

children = Login + Profile

STEP 3️⃣:
const [user, setUser] = useState(null);
🔹 Ye kya hai?

Ye state hai

Initial value:

user = null

Matlab:

Koi login nahi hai

STEP 4️⃣: Ye sab se important line
<UserContext.Provider value={{user, setUser}}>
🔥 Ye kya kar raha hai?

Ye:

BOX me data daal raha hai

📦 UserContext box me:

value = {

user,
setUser

}
❓ {} me kyun pass kiya?

Kyuki:

Hum multiple cheez pass kar rahe hain

Object form me

Example:

{
user,
setUser
}
Agar {} na lagate:

Error aata

STEP 5️⃣:
{children}

Matlab:

Login

Profile

In dono ko access mil gaya

Ab tak kya hua summary:

📦 Box bana

Box me data dala

Login aur Profile ko access mil gaya

STEP 6️⃣: Ab App.jsx run hota hai
<UserContextProvider>

<Login/>
<Profile/>

</UserContextProvider>
Flow:

UserContextProvider start

↓

Login ko access mil gaya

↓

Profile ko access mil gaya

STEP 7️⃣: Login.js execute hota hai
const {setUser} = useContext(UserContext);
🔥 useContext kya kar raha hai?

Ye:

📦 Box khol raha hai

aur setUser nikal raha hai

Example:

Box me:

{
user,
setUser
}

Login ne nikala:

setUser

STEP 8️⃣:

User input deta hai:

username = Sulman
password = 123
STEP 9️⃣:

Button click:

setUser({username, password})
🔥 Ab kya hua?

Box update ho gaya

📦 Box me ab:

user = {

username: Sulman
password: 123

}
STEP 🔟: Ab Profile.jsx execute hota hai
const {user} = useContext(UserContext);

Profile ne box khola

aur user nikal liya

STEP 11:

Condition check:

if (!user)

Ab user exist karta hai

To ye false

STEP 12:

Ye run hoga:

Welcome Sulman
FINAL FLOW DIAGRAM
STEP 1

Context box bana

↓

STEP 2

Provider ne data dala

↓

STEP 3

Login ne data change kiya

↓

STEP 4

Profile ne data read kiya

↓

STEP 5

Output show
🔥 Real life example

Teacher ne announcement ki:

Sulman monitor hai

Sab students ko pata chal gaya

🔥 Important definitions
UserContext kya hai?

Data box

UserContextProvider kya hai?

Data dene wala

useContext kya hai?

Data lene wala

user kya hai?

Data

setUser kya hai?

Data change karne wala function

children kya hai?

Provider ke andar wale components

🔥 One line me pura concept:

Provider data deta hai

useContext data leta hai

🔥 Ab sab se important question:

Flow order:

Sab se pehle:

✅ App.js

phir:

✅ UserContextProvider

phir:

✅ Login

phir:

✅ Profile

🔥 Visual flow:
App.js

↓

UserContextProvider

↓

Login (data send)

↓

Profile (data receive)
🔥 FINAL RESULT

Screen:

Login:

Sulman

Submit

↓

Profile:

Welcome Sulman
*/