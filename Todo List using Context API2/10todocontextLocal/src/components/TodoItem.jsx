// import React, { useState } from 'react'
// import { useTodo } from '../contexts';

// function TodoItem({ todo }) { 
//     /* 
//     { todo } = props destructuring

//     Matlab parent component ne jo todo object pass kiya hai, wo yahan todo variable me aa gaya.
//     */
    
//     const [isTodoEditable, setIsTodoEditable] = useState(false); /* 
//     Jab user edit button click kare, setIsTodoEditable(true) call hota hai
//     Tab input box me todo ko edit karne ka option dikhaya jata hai 
//     */
//     const [todoMsg, setTodoMsg] = useState(todo.todo);

//     const {updateTodo, deleteTodo, toggleComplete} = useTodo();

//     const editTodo =()=> {
//         updateTodo(todo.id, {...todo, todo: todoMsg});
//         setIsTodoEditable(false); 
//         /*  is line ka means :        
//         Matlab input box ko phir se read-only kar do.
//         Reason: Jab todo update ho jaye, editing mode khatam ho jaye.
//         Agar ye na hota, input box hamesha editable dikhta.
//         */
//     }


//     const toggleCompleted = () => {
//         toggleComplete(todo.id);
//     }
//     return (
//         <div
//             className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
//                 todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
//             }`}
//         >
//             <input
//                 type="checkbox"
//                 className="cursor-pointer"
//                 checked={todo.completed}
//                 onChange={toggleCompleted}
//             />
//             <input
//                 type="text"
//                 className={`border outline-none w-full bg-transparent rounded-lg ${
//                     isTodoEditable ? "border-black/10 px-2" : "border-transparent"
//                 } ${todo.completed ? "line-through" : ""}`}
//                 value={todoMsg}
//                 onChange={(e) => setTodoMsg(e.target.value)}
//                 readOnly={!isTodoEditable} /* readonly ik input attribute ha, readOnly -> (true) input edit nai ho skahta, readonly -> (false) input edit ho sakhta ha   */

//                 /*
//         readOnly={!isTodoEditable} ka matlab

//         !isTodoEditable → NOT operator

//         isTodoEditable = false → !false = true → input box read-only

//         isTodoEditable = true → !true = false → input box editable

//             Simple:

//                 isTodoEditable	!isTodoEditable	        User can edit?
//                 false	        true	                ❌ No
//                 true	        false	                ✅ Yes

//                 So, initially user edit nahi kar sakta.
//                 */

//             />
//             {/* Edit, Save Button */}
//             <button
//                 className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
//                 onClick={() => {
//                     if (todo.completed) return;

//                     if (isTodoEditable) editTodo();
//                     else setIsTodoEditable((prev) => !prev); 
//                 }}
//                 disabled={todo.completed}
//             >
//                 {isTodoEditable ? "Save" : "Edit"}
//             </button>
//             {/* Delete Todo Button */}
//             <button
//                 className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
//                 onClick={() => deleteTodo(todo.id)}
//             >
//                 ❌
//             </button>
//         </div>
//     );
// }

// export default TodoItem;



// import React, { useState } from 'react'
// import { useTodo } from '../contexts';

// function TodoItem({ todo }) { 
    
//     const [isTodoEditable, setIsTodoEditable] = useState(false);
//     const [todoMsg, setTodoMsg] = useState(todo.todo);

//     const { updateTodo, deleteTodo, toggleComplete } = useTodo();

//     const editTodo = () => {
//         updateTodo(todo.id, { ...todo, todo: todoMsg });
//         setIsTodoEditable(false);
//     }

//     const toggleCompleted = () => {
//         toggleComplete(todo.id);
//     }

//     return (
//         <div
//             className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black ${
//                 todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"
//             }`}
//         >
//             <input
//                 type="checkbox"
//                 className="cursor-pointer"
//                 checked={todo.completed}
//                 onChange={toggleCompleted}
//             />
//             <input
//                 type="text"
//                 className={`border outline-none w-full bg-transparent rounded-lg ${
//                     isTodoEditable ? "border-black/10 px-2" : "border-transparent"
//                 } ${todo.completed ? "line-through" : ""}`}
//                 value={todoMsg}
//                 onChange={(e) => setTodoMsg(e.target.value)}
//                 readOnly={!isTodoEditable} /* isTodoEditable false readonly true user edit nai kar sakhta */
//             />
//             <button
//                 className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
//                 onClick={() => {
//                     if (todo.completed) return;

//                     if (isTodoEditable) editTodo();
//                     else setIsTodoEditable((prev) => !prev); 
//                 }}
//                 disabled={todo.completed}
//             >
//                 {isTodoEditable ? "Save" : "Edit"}
//             </button>
//             <button
//                 className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
//                 onClick={() => deleteTodo(todo.id)}
//             >
//                 ❌
//             </button>
//         </div>
//     );
// }

// export default TodoItem;









// import React, { useState } from 'react'
// import { useTodo } from '../contexts';

// function TodoItem({todo}) {
//   const [isTodoEditable, setIsTodoEditable] = useState(false);
//   const [todoMsg, setTodoMsg] = useState(todo.todo);

//   const { updateTodo, deleteTodo, toggleComplete } = useTodo();

//   const editTodo = () => {
//     updateTodo(todo.id, {...todo, todo:todoMsg});
//     setIsTodoEditable(false);
//   }
 
//   const toggleCompleted = () => {
//     toggleComplete(todo.id);
//   }

//   return (
        // <div
        //     className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black 
        //          ${ todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`
        //     }
        // >
        //     <input
        //         type="checkbox"
        //         className="cursor-pointer"
        //         onChange={toggleCompleted}
        //     />
        //     <input
        //         type="text"
        //         className={`border outline-none w-full bg-transparent rounded-lg ${
        //             isTodoEditable ? "border-black/10 px-2" : "border-transparent"
        //         } ${todo.completed ? "line-through" : ""}`}
        //         onChange={(e) => setTodoMsg(e.target.value)}
        //         value={todoMsg}
        //         readOnly={!isTodoEditable}
        //     />
        //     <button
        //         className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        //         onClick={editTodo}
        //         disabled={todo.completed}
        //         onClick={() => {
        //             if(todo.completed) return;

        //             if(isTodoEditable) editTodo();
        //             else setIsTodoEditable((prev) => !prev);
        //         }}
        //     >
        //     {isTodoEditable ? "Save" : "Edit"}
        //     </button>
        //     <button
        //         className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        //         onClick={() => deleteTodo(todo.id)}
        //     >
        //         ❌
        //     </button>
        // </div>
//   )
// }

// export default TodoItem


















// import React, { useState } from 'react'
// import { useTodo } from '../contexts';


// function TodoItem({todo}) {
//     const [isTodoEditable, setIsTodoEditable] = useState(false);
//     const [todoMsg, setTodoMsg] = useState(todo.todo);

//     const { updateTodo, deleteTodo, toggleComplete } = useTodo();


//     const editTodo = () => {
//         updateTodo(todo.id, {...todo, todo:todoMsg});
//         setIsTodoEditable(false);
//     }

//     const toggleCompleted = () => {
//         toggleComplete(todo.id);
//     }

//   return (
        //     <div
        //     className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black 
        //          ${ todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`
        //     }
        // >
        //     <input
        //         type="checkbox"
        //         className="cursor-pointer"
        //         onChange={toggleCompleted}
        //     />
        //     <input
        //         type="text"
        //         className={`border outline-none w-full bg-transparent rounded-lg ${
        //             isTodoEditable ? "border-black/10 px-2" : "border-transparent"
        //         } ${todo.completed ? "line-through" : ""}`}
                
        //         value={todoMsg}
        //         onChange={(e) => setTodoMsg(e.target.value)}
        //         readOnly={!isTodoEditable}
        //     />
        //     <button
        //         className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
        //         onClick={() => {
        //             if(todo.completed) return;

        //             if(isTodoEditable) editTodo();
        //             else setIsTodoEditable((prev) => !prev);
        //         }}
        //         disabled={todo.completed}
        //     >
        //         {isTodoEditable ? "Save" : "Edit"}
        //     </button>
        //     <button
        //         className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
        //         onClick={() => deleteTodo(todo.id)}
        //     >
        //         ❌
        //     </button>
        // </div>
//   )
// }

// export default TodoItem;




import React, { useState } from 'react'
import { useTodo } from '../contexts/TodoContext'

function TodoItem({ todo }) {

    const [todoMsg, setTodoMsg] = useState(todo.todo);
    const [isTodoEditable, setIsTodoEditable] = useState(false);

    const {updateTodo, deleteTodo, toggleComplete} = useTodo();

    const editTodo = () => {
        updateTodo(todo.id, {...todo, todo:todoMsg});
        setIsTodoEditable(false);
    }

    const toggleCompleted = () => {
        toggleComplete(todo.id);
    }
   

  return (
        <div
            className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300 text-black 
                 ${ todo.completed ? "bg-[#c6e9a7]" : "bg-[#ccbed7]"}`
            }
        >
            <input
                type="checkbox"
                className="cursor-pointer"
                checked={todo.completed}
                onChange={toggleCompleted}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    isTodoEditable ? "border-black/10 px-2" : "border-transparent"
                } ${todo.completed ? "line-through" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
                readOnly={!isTodoEditable}
            />
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if(todo.completed) return;

                    if(isTodoEditable) editTodo();

                    else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
                >
                {isTodoEditable ? "Save" : "Edit"}
            </button>
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
  )
}

export default TodoItem















