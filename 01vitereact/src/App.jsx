import { lazy, Suspense, useRef, useState } from "react";
import "./App.css";
import Chai from "./Chai";
// import User from "./User";
const User = lazy(() => import("./User"));

/* */

const fruits = ["Apple", "Banana", "Mango", "Orange"];

function FruitList() {
  return (
    <>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </>
  );
}

function ControlledComponent() {
  const [name, setName] = useState("");

  return (
    <>
      <br />
      <br />
      <input
        type="text"
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          console.log(e.target.value);
        }}
      />
    </>
  );
}

// function UncontrolledComponent(){
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const user = document.querySelector("#user").value;
//     const password = document.querySelector("#password").value;

//     console.log(user);
//     console.log(password);
//   }

//   return (
//     <>
//       <h1>Uncontrolled Component</h1>
//       <form onSubmit={handleSubmit}>
//         <input type="text" id="user" placeholder="Enter user name" />
//         <br /><br />
//         <input type="password" id="password" placeholder="Enter user password"/>
//         <br />
//         <br />
//         <button>
//           Submit
//         </button>
//       </form>
//     </>
//   )
// }

function UncontrolledComponentWithRef() {
  const userRef = useRef(null);
  const passwordRef = useRef(null);

  const handleSubmitWithRef = (e) => {
    e.preventDefault();
    const user = userRef.current?.value;
    const password = passwordRef.current?.value;

    console.log(user);
    console.log(password);
  };

  return (
    <form onSubmit={handleSubmitWithRef}>
      <br />
      <input type="text" ref={userRef} placeholder="Enter user name" />
      <br />
      <br />
      <input
        type="password"
        ref={passwordRef}
        placeholder="Enter user password"
      />
      <br />
      <br />
      <button>Submit</button>
    </form>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  const displayCount =
    count < 0 ? count : count == 0 ? "00" : count < 10 ? `0${count}` : count;

  return (
    <>
      <h1>Counter : {displayCount}</h1>
      <button
        style={{ backgroundColor: count >= 10 ? "gray" : "red" }}
        onClick={() => setCount(count + 1)}
        disabled={count >= 10}
      >
        Increase
      </button>
      <button
        style={{ backgroundColor: count <= -10 ? "gray" : "blue" }}
        onClick={() => setCount(count - 1)}
        disabled={count <= -10}
      >
        Decrease
      </button>
      <button style={{ backgroundColor: "green" }} onClick={() => setCount(0)}>
        Reset
      </button>
    </>
  );
}

function Card() {
  const [textColor, setTextColor] = useState("black");
  const [grid, setGrid] = useState(false);
  console.log(grid);
  const [cardStyle, setCardStyle] = useState({
    border: "3px solid black",
    width: "300px",
    padding: "10px",
  });

  const updateTheme = (bgColor, textColor) => {
    console.log(bgColor, textColor);

    setCardStyle((prev) => ({
      ...prev,
      backgroundColor: bgColor,
    }));
    setTextColor(textColor);
  };

  return (
    <>
      <button onClick={() => updateTheme("gray", "green")}>Grey theme</button>
      <button onClick={() => updateTheme("white", "black")}>
        Default theme
      </button>
      <button onClick={() => setGrid((prev) => !prev)}>Toggle Grid</button>
      <div style={{ display: grid ? "flex" : "block" , gap: "5px", flexWrap:"wrap" }}>
        {/* Card 1 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 2 */}
        <div style={{ ...cardStyle, color: textColor }}>
        {/* Card 2 */}  <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 3 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 4 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 5 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 6 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 7 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
        {/* Card 8 */}
        <div style={{ ...cardStyle, color: textColor }}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>Muhammad Sulman</h1>
          <p>Software developer</p>
        </div>
      </div>
    </>
  );
}

function App() {
  const [load, setLoad] = useState(false);
  // const username = "Chai or code";
  // const firstName = "Muhammad";
  // const lastName = "Sulman";
  // const fullName = firstName + lastName;
  return (
    <>
      {/* <h1 style={{color:"green",backgroundColor:"grey",fontFamily:"sans-serif"}}>Hello Sulman Welcome to React with Vite. Date 4 Feb 2026 {fullName}</h1> */}
      {/* <Chai/> */}
      {/* <Counter/> */}
      {/* {
        load ? <Suspense fallback={<h2>Loading.....</h2>}> <User/> </Suspense> : null
      } */}
      {/* <br /> */}
      {/* <button onClick={() => setLoad(true)}>Load User</button> */}
      {/* <FruitList/> */}
      {/* <ControlledComponent/> */}
      {/* <UncontrolledComponent/> */}
      {/* <UncontrolledComponentWithRef/> */}
      <Card />
    </>
  );
}

export default App;
