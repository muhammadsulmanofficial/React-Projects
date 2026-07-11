import Login from "./components/Login"
import Profile from "./components/Profile"
import UserContextProvider from "./context/UserContextProvider"

function App() {
  return (
    <UserContextProvider> {/* yeah hamara start howa, login ko access mil gya profile ko access mil gaya */}
      <h1>First Context API video</h1>
      <Login/>
      <Profile/>
    </UserContextProvider>
  )
}

export default App;

