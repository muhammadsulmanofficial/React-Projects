// import { createContext, useContext } from "react";


// export const TodoContext = createContext({ /* createContext → React ka function hai jo global data container banata hai. */
//     todos: [
//         {
//             id : 1,
//             todo : "Todo msg",
//             completed : false,
//         }
//     ],
//     addTodo : (todo) => {},
//     updateTodo : (id, todo) => {},
//     deleteTodo : (id) => {},
//     toggleComplete : (id) => {}
// });

// export const TodoProvider = TodoContext.Provider; /* Provider ka kaam data ko wrap kar key children ko dena */


// export const useTodo = () => {
//     return useContext(TodoContext); /* useContext → us container ka data use karne ke liye. */
// }

// /* useTodo is Custom Hook ha, iska matlab ha ab kisi bhi component me sirf yeah likho ( const { addTodo } = useTodo(); ) or apko data mil jae ga */
















// import { useContext, createContext } from "react";


// export const TodoContext = createContext({
//     todos : [
//         {
//             id : 1,
//             todo : "some todo",
//             completed : false
//         }
//     ],
//     addTodo: (todo) => {},
//     updateTodo:(id, todo) => {},
//     deleteTodo: (id) => {},
//     toggleComplete : (id) => {}
// });


// export const TodoProvider = TodoContext.Provider;

// export const useTodo = () => {
//     return useContext(TodoContext);
// }




















// import React from "react";
// import { createContext, useContext } from "react";

// export const TodoContext = createContext({
//     todos : [
//         {
//             id:1,
//             todo: "some todo",
//             completed : false
//         }
//     ],
//     addTodo:(todo) => {},
//     updateTodo: (id, todo) => {},
//     deleteTodo: (id) => {},
//     toggleComplete : (id) => {}
// });

// export const TodoProvider = TodoContext.Provider;

// export const useTodo = () => {
//     return useContext(TodoContext);
// }






import React, { createContext, use, useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id:1,
            todo:"Some msg",
            completed:false
        }
    ],
    addTodo: (todo)=> {},
    updateTodo: (id,todo)=> {},
    deleteTodo: (id) => {},
    toggleComplete: (id)=>{}
});

export const TodoProvider = TodoContext.Provider;


export const useTodo = () => {
    return useContext(TodoContext);
}











