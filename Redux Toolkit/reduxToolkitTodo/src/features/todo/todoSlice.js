// import { createSlice, nanoid } from "@reduxjs/toolkit";

// const initialState = { /* Ye poora object hi state hai, Redux store bnata ha ->  state : { todos: [] }  (initial state say copy) issey wajah say hum keh rahey hein ki state object ha, state meanas jo cheez change ho sakey or issey me tu hum ne todo add karney hein*/
//     todos : [{id:1, text:"Hello Mr. Salman"}]
// }

// export const todoSlice = createSlice({ /* createSlice ik function ha yeah run hota ha or ik object return karta ha */
//     name : "todo",
//     initialState,
//     reducers : {  /* addTodo, removeTodo 👉 state ko change karney waley functions yeah reducers hein, yani multiple chotey chotey functions. createSlice in sab ko combine kar key ik ("single reducer") bnata ha */
//         /* Reducer me hamesha "state" use hota ha kyunki wo current data hota ha */
//         addTodo: (state, action) => { /* 
//             action kia banta ha
//             {
//                 type: "todo/addTodo",
//                 payload: "Learn Redux"
//             } 
//             payload → actual data jo hum ne dispatch kartey waqt diya tha 
//             */
//             const todo = {
//                 id: nanoid(),
//                 text: action.payload
//             }
//             state.todos.push(todo); /* state object ki andar jo todos array he us may add karo hamara todo */
//         },
//         removeTodo: (state, action) => { /* 
//             action kia banta ha  
//             {
//                 type: "todo/removeTodo",
//                 payload: 2
//             }
//             👉 payload = 2 (jis id ko delete karna hai)
//             */
//             state.todos = state.todos.filter((todo) => todo.id !== action.payload)
//         },
//     }
// });


// export const {addTodo, removeTodo} = todoSlice.actions; 
/* 
todoSlice.actions = {
  addTodo: function,
  removeTodo: function
} 
yeah action creators hein matlab yeah functions object bnatey hein,
 internally banega:
{
  type: "todo/addTodo",
  payload: "Hello"
}

*/





// export default todoSlice.reducer /* idhar wo reducer export ho raha jo automatically createSlice ne banya ha means final combined function, yeah store ki liyey hota ha */











// import { createSlice, nanoid } from "@reduxjs/toolkit";

// const initialState = {
//     todos : [{id:1, text:"Hellow World"}]
// }

// export const todoSlice = createSlice({
//     name:"todo",
//     initialState,
//     reducers : {
//         addTodo : (state, action) => {
//             const todo = {
//                 id : nanoid(),
//                 text : action.payload
//             }
//             state.todos.push(todo);
//         },
//         removeTodo = (state, action) => {
//             state.todos = state.todos.filter((todo) => todo.id !== action.payload);
//         }
//     }
// })


// export const { addTodo, removeTodo } = todoSlice.actions;

// export default todoSlice.reducer;














// import { createSlice, nanoid } from "@reduxjs/toolkit";

// const loadFromLocalStorage = () => {
//     const data = localStorage.getItem("todos");
//     return data ? JSON.parse(data) : [{id:1, text:"Hello World"}];
// }

// /* RTK me data slice me load hota ha component me sirf use hota ha */
 
// const initialState = {   /* “initialState ab fixed nahi hai, wo localStorage se dynamically aa raha hai” */
//     todos : loadFromLocalStorage() /* Data pehly localStorage say aye ga (dynamic) */
// };


// export const todoSlice = createSlice({
//     name : "todo",
//     initialState,
//     reducers : {
//         addTodo : (state,action) => {
//             const todo = {
//                 id : nanoid(),
//                 text : action.payload
//             }
//             state.todos.push(todo);
//         },
        
//         removeTodo: (state, action) => {
//             state.todos = state.todos.filter((todo) => todo.id !== action.payload);
//         },

//         updateTodo : (state, action) => {
//             state.todos = state.todos.map((todo) => todo.id === action.payload.id ? {...todo, text: action.payload.text} : todo); 
//         } 
//         /* updateTodo ka action hamara is tarah bney ga 
        
//         {
//             type: "todo/updateTodo",
//             payload: {
//                 id: 2,
//                 text: "new text"
//             }
//         }
        
//         */
//     }
// });

// export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;

// export default todoSlice.reducer;







// import { createSlice, nanoid } from '@reduxjs/toolkit';

// const loadFromLocalStorage = () => {
//     const data = localStorage.getItem("todos");

//     return data ? JSON.parse(data) : [{id:1, text:"Hello World"}];
// }


// const initialState = {
//     todos : loadFromLocalStorage()
// }

// export const todoSlice = createSlice({
//     name : "todo",
//     initialState,
//     reducers : {
//         addTodo : (state, action) => {
//             const todo = {
//                 id : nanoid(),
//                 text : action.payload
//             }
//             state.todos.push(todo);
//         },
//         removeTodo : (state, action) => {
//             state.todos = state.todos.filter((todo) => todo.id !== action.payload)
//         },
//         updateTodo : (state, action) => {
//             state.todos = state.todos.map((todo) => todo.id === action.payload.id ? { ...todo, text: action.payload.text } : todo);
//         }
//     }
// });


// export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;

// export default todoSlice.reducer;





import { createSlice, nanoid } from '@reduxjs/toolkit'

const loadFromLocalStorage = () => {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [{id:1, text: "Hello World"}];
}


const initialState = {
    todos : loadFromLocalStorage()
}


export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers : {
        addTodo : (state, action) => {
            const todo = {
                id : nanoid(),
                text : action.payload
            }
            state.todos.push(todo);
        },
        removeTodo : (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        updateTodo : (state, action) => {
            state.todos = state.todos.map((todo) => todo.id === action.payload.id ? {...todo, text : action.payload.text} : todo)
        }
    }
});


export const { addTodo, removeTodo, updateTodo } = todoSlice.actions;

export default todoSlice.reducer;






















