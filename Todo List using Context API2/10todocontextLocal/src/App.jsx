// import { useState, useEffect } from "react";
// import { TodoContext, TodoProvider } from "./contexts";
// import { TodoForm, TodoItem } from "./components";

// function App() {
//   const [todos, setTodos] = useState([]);

//   // const addTodo = (todo) => {
//   //   setTodos(prev =>
//   //     [
//   //       {...todo },
//   //        ...prev /* ...prev ka matlab array ki items nikaal kar yhan daal do matlab ...prev = useState me stored current todos array ke items ko copy karna
//   //        prev =
//   //               [
//   //                 { id: 1, todo: "Old Task", completed: false }
//   //               ]

//   //               ...prev me jo data arraha ha wo useState waley state say arraha ha createContext default say nai
//   //        */
//   //     ]
//   //   ); /* Final Array
//   //   [
//   //     {new todo},
//   //     {old todo}
//   //   ]
//   //     // matlab ha new todo add bhi karo or oldTodos bhi rakho
//   //   */
//   // };

//   const addTodo = (todo) => {
//     setTodos((prev) => [{id: Date.now(), ...todo },...prev])
//   }

//   // const updateTodo = (id, todo)=> {
//   //   setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)));
//   //   /*
//   //   prev.map(...) → naya array banata hai

//   //   prev = [
//   //     { id: 1, todo: "Old Task", completed: false },
//   //     { id: 2, todo: "Another Task", completed: false }
//   //   ]

//   //   prevTodo = map ke har iteration ka current item

//   //   prevTodo = { id:1, todo:"Old Task", completed:false }

//   //   prevTodo.id === id? → 1 === 2 → false
//   //       return prevTodo

//   //   */
//   // }

//   const updateTodo = (id, todo) => {
//     setTodos((prev) => prev.map((prevTodo) => (prevTodo.id===id ? todo : prevTodo)))
//   }

//   // const deleteTodo = (id) => {
//   //   setTodos((prev)=> prev.filter((prevTodo) => prevTodo.id !== id)); /* Matlab jis todo ka id equal ho parmeter id ki, usko array me say hata do */
//   // }

//   const deleteTodo = (id) => {
//     setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id))
//   }

//   // const toggleComplete = (id) => { /* is function ka kaam ha Todo ki completed value ko toggle karna , yaani true ho to false karna, false ho to true karna */
//   //   setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo));
//   // }

//   const toggleComplete = (id) => {
//     setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo ))
//   }

//   useEffect(() => {
//     const todos = JSON.parse(localStorage.getItem("todos"));

//     if(todos && todos.length > 0){
//       setTodos(todos);
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   return (
//     <TodoProvider
//       value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
//     >
//       <div className="bg-[#172842] min-h-screen py-8">
//         <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
//           <h1 className="text-2xl font-bold text-center mb-8 mt-2">
//             Manage Your Todos
//           </h1>
//           <div className="mb-4">
//             {/* Todo form goes here */}
//             <TodoForm/>
//             </div>
//           <div className="flex flex-wrap gap-y-3">
//             {/*Loop and Add TodoItem here */}
//             {todos.map((todo) => (
//               <div key={todo.id} className="w-full">
//                 <TodoItem todo={todo}/>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </TodoProvider>
//   );
// }
// export default App;

// import React, { useEffect, useState } from "react";
// import { TodoProvider } from "./contexts/TodoContext";
// import { TodoForm, TodoItem } from './components'

// function App() {
//   const [todos, setTodos] = useState([]);

//   const addTodo = (todo) => {
//     setTodos((prev) => [{id: Date.now(),...todo}, ...prev]); /* [] = naya array bana rahe ho  */
//   }

//   const updateTodo = (id, todo) => {
//     setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? todo : prevTodo))
//   }

//   const deleteTodo = (id) => {
//     setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id));
//   }

//   const toggleComplete = (id) => {
//     setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? {...prevTodo, completed : !prevTodo.completed} : prevTodo )));
//   }

//   useEffect(()=>{
//     const todos = JSON.parse(localStorage.getItem("todos"));

//     if(todos && todos.length > 0){
//       setTodos(todos);
//     }
//   },[]);

//   useEffect(()=>{
//     localStorage.setItem("todos",JSON.stringify(todos));
//   },[todos]);

//   return (
//     <TodoProvider
//       value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
//     >
//       <div className="bg-[#172842] min-h-screen py-8">
//         <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
//           <h1 className="text-2xl font-bold text-center mb-8 mt-2">
//             Manage Your Todos
//           </h1>
//           <div className="mb-4">
//             {/* Todo form goes here */}
//             <TodoForm/>
//           </div>
//           <div className="flex flex-wrap gap-y-3">
//             {/*Loop and Add TodoItem here */}
//             {todos.map((todo) => (
//               <div key={todo.id} className="w-full">
//                 <TodoItem todo={todo} />
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </TodoProvider>
//   );
// }

// export default App;

// import React, { useEffect, useState } from "react";
// import TodoForm from "./components/TodoForm";
// import TodoItem from "./components/TodoItem";
// import { TodoProvider } from "./contexts";

// function App() {
//   const [todos, setTodos] = useState([]);

//   const addTodo = (todo) => {
//     setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
//   };

//   const updateTodo = (id, todo) => {
//     setTodos((prev) =>
//       prev.map((prevTodo) =>
//         prevTodo.id === id ? { ...prevTodo, ...todo } : prevTodo
//       )
//     );
//   }; 

//   const deleteTodo = (id) => {
//     setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id));
//   };

//   const toggleComplete = (id) => {
//     setTodos((prev) =>
//       prev.map((prevTodo) =>
//         prevTodo.id === id
//           ? { ...prevTodo, completed: !prevTodo.completed }
//           : prevTodo,
//       ),
//     );
//   };

//   useEffect(() => {
//     const todos = JSON.parse(localStorage.getItem("todos"));

//     if (todos && todos.length > 0) {
//       setTodos(todos);
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   return (
//     <TodoProvider
//       value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}
//     >
      // <div className="bg-[#172842] min-h-screen py-8">
      //   <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
      //     <h1 className="text-2xl font-bold text-center mb-8 mt-2">
      //       Manage Your Todos
      //     </h1>
      //     <div className="mb-4">
      //       {/* Todo form goes here */}
      //       <TodoForm />
      //     </div>
      //     <div className="flex flex-wrap gap-y-3">
      //       {/*Loop and Add TodoItem here */}
      //       {todos.map((todo) => (
      //         <div key={todo.id} className="w-full">
      //           <TodoItem todo={todo} />
      //         </div>
      //       ))}
      //     </div>
      //   </div>
      // </div>
//     </TodoProvider>
//   );
// }

// export default App;



















import React, { useEffect, useState } from 'react'
import TodoItem from './components/TodoItem';
import TodoForm from './components/TodoForm';
import { TodoProvider } from "./contexts/TodoContext";


function App() {
  
  const [todos, setTodos] = useState([]); 

  const addTodo = (todo) => {
    setTodos((prev) => [{id: Date.now(), ...todo},...prev])
  }

  const updateTodo = (id, todo) => { /* Jis todo ki id match karey usko update karey usko update karo, baqi sab same rehny do */
    setTodos((prev) => 
      prev.map((prevTodo) => 
        prevTodo.id === id ?
        { ...prevTodo, ...todo } : prevTodo
    ));
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id));
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((prevTodo) => prevTodo.id === id ? {...prevTodo, completed: !prevTodo.completed} : prevTodo ))
  }


  useEffect(()=>{
    const todos = JSON.parse(localStorage.getItem("todos"));

    if(todos && todos.length > 0){
      setTodos(todos); //localStorage me jo saved todos hein unko react state me daal do
    }
  },[]);


  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos));
  },[todos]);


  return (
    <TodoProvider value={{todos, addTodo, updateTodo, deleteTodo, toggleComplete}}>
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            Manage Your Todos
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
