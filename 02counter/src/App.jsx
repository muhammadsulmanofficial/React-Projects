import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { preconnect } from "react-dom";

function App() {
  const [counter, setCounter] = useState(0);

  const addValue = () => {
    // if (counter < 20) {
    //   setCounter(counter + 1); //set counter value ko fooran change nai karta balkye yeah kehta ha state badal gai ha dubaara render karo
    // }
    setCounter((prev) => prev + 2);
  };

  const removeValue = () => {
    // if (counter > 0) {
    //   setCounter(counter - 1);
    // }
    if (counter > 0) {
      setCounter((prev) => prev - 2);
    }
  };

  return (
    <>
      <h1>Welcome to Mr. Sulman</h1>
      <h2>Counter Value : {counter} </h2>
      <button onClick={removeValue}>Decrease Value</button>{" "}
      <button onClick={addValue}>Increase Value</button>
    </>
  );
}

export default App;
