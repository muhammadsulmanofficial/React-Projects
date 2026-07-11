// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { removeTodo } from "../features/todo/todoSlice";

// function Todo({ setInput, setIsEditing, setEditId }) {
//   const todos = useSelector((state) => state.todos);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//    // 🔥 NEW: edit handler
//   const handleEdit = (todo) => {
//     setInput(todo.text);     // input me text dikhado
//     setIsEditing(true);      // edit mode on
//     setEditId(todo.id);      // kaunsa todo edit ho raha hai
//   };

//   return (
//     <>
{
  /* <div>Todo</div> */
}
// <ul className="list-none">
//   {todos.map((todo) => (
//     <li
//       key={todo.id}
//       className="mt-4 flex items-center bg-zinc-800 px-4 py-2 rounded"
//     >
//       {/* Text takes all available space */}
//       <div className="text-white w-full text-left">{todo.text}</div>

//       {/* Buttons group */}
//       <div className="flex gap-2">
//         <button
//            onClick={() => handleEdit(todo)}
//            /* dispatch sirf 1 argument leta hai, agar multipe arguments hon uskey liyey hum ojbect bna kar bheejna hoga */
//           className="text-white border p-1 cursor-pointer"
//         >
//           Update
//         </button>

//         <button
//           onClick={() => dispatch(removeTodo(todo.id))}
//           className="text-white bg-red-500 border-0 py-1 px-4 hover:bg-red-600 rounded text-md"
//         >
//           <svg
//             xmlns="http://www.w3.org/2000/svg"
//             fill="none"
//             viewBox="0 0 24 24"
//             strokeWidth={1.5}
//             stroke="currentColor"
//             className="w-6 h-6"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
//             />
//           </svg>
//         </button>
//       </div>
//     </li>
//   ))}
// </ul>
//     </>
//   );
// }

// export default Todo;

// import React, { useEffect } from 'react'
// import { removeTodo } from "../features/todo/todoSlice";
// import { useDispatch, useSelector } from "react-redux";

// function Todo({setInput, setIsEditing, setEditId}) {
//   const todos = useSelector(state => state.todos);
//   const dispatch = useDispatch();

//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   },[todos]);

//   const handleEdit = (todo) => {
//     setInput(todo.text);
//     setIsEditing(true);
//     setEditId(todo.id);
//   }

//   return (
//     <>
//       <ul className="list-none">
//         {todos.map((todo) => (
//           <li
//             className="mt-4 flex items-center bg-zinc-800 px-4 py-2 rounded"
//             key={todo.id}
//           >
//             {/* Text takes all available space */}
//             <div className="text-white w-full text-left">{todo.text}</div>

//             {/* Buttons group */}
//             <div className="flex gap-2">
//               <button
//                  /* dispatch sirf 1 argument leta hai, agar multipe arguments hon uskey liyey hum ojbect bna kar bheejna hoga */
//                 className="text-white border p-1 cursor-pointer"
//                 onClick={() => handleEdit(todo)}
//               >
//                 Update
//               </button>

//               <button
//                 className="text-white bg-red-500 border-0 py-1 px-4 hover:bg-red-600 rounded text-md"
//                 onClick={() => dispatch(removeTodo(todo.id))}
//               >
//                 <svg
//                   xmlns="http://www.w3.org/2000/svg"
//                   fill="none"
//                   viewBox="0 0 24 24"
//                   strokeWidth={1.5}
//                   stroke="currentColor"
//                   className="w-6 h-6"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
//                   />
//                 </svg>
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </>
//   )
// }

// export default Todo










import React, { useEffect } from "react";
import { removeTodo } from "../features/todo/todoSlice";
import { useDispatch, useSelector } from "react-redux";

function Todo({setInput, setIsEditing, setEditId}) {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();


  const handleEdit = (todo) => {
    setInput(todo.text);
    setIsEditing(true);
    setEditId(todo.id);
  }

  useEffect(()=> {
    localStorage.setItem("todos",JSON.stringify(todos));
  },[todos]);

  return (
    <>
      <div>Todo</div>
      <ul className="list-none">
        {todos.map((todo) => (
          <li key={todo.id} className="mt-4 flex items-center bg-zinc-800 px-4 py-2 rounded">
            {/* Text takes all available space */}
            <div className="text-white w-full text-left">{todo.text}</div>

            {/* Buttons group */}
            <div className="flex gap-2">
              <button /* dispatch sirf 1 argument leta hai, agar multipe arguments hon uskey liyey hum ojbect bna kar bheejna hoga */
                onClick={() => handleEdit(todo)}
                className="text-white border p-1 cursor-pointer"
              >
                Update
              </button>

              <button 
                onClick={() => dispatch(removeTodo(todo.id))}
                className="text-white bg-red-500 border-0 py-1 px-4 hover:bg-red-600 rounded text-md">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
                  />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Todo;
