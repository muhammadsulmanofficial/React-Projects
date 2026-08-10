// import React, { useState } from 'react'
// import { useTodo } from '../contexts';

// function TodoForm() {
//     const [todo, setTodo] = useState("");

//     const {addTodo} = useTodo();

//     const add = (e) => {
//         e.preventDefault();

//         if(!todo) return; /* Agar todo empty false ya invalid ho to function yhi ruk jai */

//         addTodo({todo:todo, completed: false}); /* Yhan tum ik object pass karrahey ho

//         {
//             todo: "koi text",
//             completed: false
//         }

//         Step 2: Function kya receive kar raha hai?
//         const addTodo = (todo) => {

//         Yahan jo (todo) parameter hai, wo actually poora object hai, na ke sirf text.

//         Matlab:

//                 todo = {
//                     todo: "koi text",
//                     completed: false
//                 }

//         */
//         setTodo(""); /* todo state ko empty string me reset kar deta ha, matlab app jab new todo add kar dein to input field khaali ho jai
//         */
//     }

//     return (
//         <form onSubmit={add}  className="flex">
//             <input
//                 type="text"
//                 placeholder="Write Todo..."
//                 className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
//                 value={todo}
//                 onChange={(e) => setTodo(e.target.value)}
//             />
//             <button type="submit" className="rounded-r-lg px-3 cursor-pointer py-1 bg-green-600 text-white shrink-0">
//                 Add
//             </button>
//         </form>
//     );
// }

// export default TodoForm;

// import React, { useState } from "react";
// import { useTodo } from "../contexts";

// function TodoForm() {
//     const [todo, setTodo] = useState("");

//     const { addTodo } = useTodo();

//   const add = (e) => {
//     e.preventDefault();

//     if(!todo) return;

//     addTodo({todo:todo, completed:false});
//     setTodo("");
//   }

//   return (
//     <form onSubmit={add} className="flex">
//       <input
//         type="text"
//         placeholder="Write Todo..."
//         className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
//         value={todo}
//         onChange={(e) => setTodo(e.target.value)}
//       />
//       <button
//         type="submit"
//         className="rounded-r-lg px-3 cursor-pointer py-1 bg-green-600 text-white shrink-0"
//       >
//         Add
//       </button>
//     </form>
//   );
// }

// export default TodoForm;

// import React, { useState } from "react";
// import { useTodo } from "../contexts";

// function TodoForm() {
//   const [todo, setTodo] = useState("");

//   const { addTodo } = useTodo();

//   const add = (e) => {
//     e.preventDefault();

//     if(!todo) return; /*Agar todo empty,false,invalid ho to function yhi ruk jai */

//     addTodo({todo:todo, completed:false}); /* yhan hum object bheej rahey hein */
//     setTodo("");
//   }

//   return (
// <form onSubmit={add} className="flex">
//   <input
//     type="text"
//     placeholder="Write Todo..."
//     className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
//     value={todo}
//     onChange={(e) => setTodo(e.target.value)}
//   />
//   <button
//     type="submit"
//     className="rounded-r-lg px-3 cursor-pointer py-1 bg-green-600 text-white shrink-0"
//   >
//     Add
//   </button>
// </form>
//   );
// }

// export default TodoForm;














import React, { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function TodoForm() {
  const [todo, setTodo] = useState("");

  const { addTodo } = useTodo();

  const add = (e) => {
    e.preventDefault();

    if (!todo) return;
    
    addTodo({todo:todo, completed:false});
    setTodo("");
  };

  return (
    <form onSubmit={add} className="flex">
      <input
        type="text"
        placeholder="Write Todo..."
        className="w-full border border-black/10 rounded-l-lg px-3 outline-none duration-150 bg-white/20 py-1.5"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button
        type="submit"
        className="rounded-r-lg px-3 cursor-pointer py-1 bg-green-600 text-white shrink-0"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
