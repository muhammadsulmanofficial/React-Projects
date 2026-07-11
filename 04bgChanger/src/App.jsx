// import { useState } from "react";

// function App() {
//   const [color, setColor] = useState("olive");
//   return (
//     <div
//       className="w-full h-screen duration-200"
//       style={{ backgroundColor: color }}
//     >
//       <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
//         <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
//           <button onClick={()=> setColor("red")}
//             className="outline-none px-4 py-1 rounded-full text-white cursor-pointer shadow-lg"
//             style={{ backgroundColor: "red" }}
//           >
//             Red
//           </button>
//           <button onClick={()=> setColor("green") }
//             className="outline-none px-4 py-1 rounded-full text-white cursor-pointer shadow-lg"
//             style={{ backgroundColor: "green" }}
//           >
//             Green
//           </button>
//           <button onClick={()=> setColor("blue")}
//             className="outline-none px-4 py-1 rounded-full text-white cursor-pointer shadow-lg"
//             style={{ backgroundColor: "blue" }}
//           >
//             Blue
//           </button>
//           <button onClick={()=> setColor("grey")}
//             className="outline-none px-4 py-1 rounded-full text-white cursor-pointer shadow-lg"
//             style={{ backgroundColor: "grey" }}
//           >
//             Grey
//           </button>
//           <button onClick={()=> setColor("black")}
//             className="outline-none px-4 py-1 rounded-full text-white cursor-pointer shadow-lg"
//             style={{ backgroundColor: "black" }}
//           >
//             Black
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;



import {useEffect, useState } from "react";

function App() {

  const [color, setColor] = useState(() => { /* hum idhar jo function pass karrahey hein isko lazy Initialization kehtey hein Matlab: 
  React sirf first render ki waqt hi yeah function call karey, na ki har render me */
    return localStorage.getItem("bgColor") || "olive"; /* is line ka matlab ha agar localStorage me color ha wo use karo, warna default hamara default olive use karo kuch is tarah: return "blue" || "olive";*/
  });


  const colors = ["red", "green", "blue", "grey", "black", "purple", "orange"];

  useEffect(() => {
    localStorage.setItem("bgColor", color);
  }, [color]);



  return (
    <div
      className="w-full h-screen duration-500 flex flex-col items-center justify-center"
      style={{ backgroundColor: color }}
    >
      {/* Current Color Text */}
      <h1 className="text-white text-3xl font-bold mb-6 capitalize">
        Current Color: {color}
      </h1>

    
      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-3 bg-white px-4 py-3 rounded-3xl shadow-xl">
        {colors.map((clr)=> (
          <button 
          key={clr}
          onClick={()=> setColor(clr)}
          className={`px-4 py-1 rounded-full text-white cursor-pointer shadow-lg transition-all duration-300 
              ${color === clr ? "scale-110 ring-4 ring-white" : "hover:scale-105"}
          `}
          style={{backgroundColor:clr}}
          >{clr}</button>
        ))}
      </div>
    </div>
  );
}

export default App;
