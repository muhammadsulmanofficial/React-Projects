// import { configureStore } from "@reduxjs/toolkit";
// import todoReducer from '../features/todo/todoSlice' /* idhar hum isko import karrahey hein ("export default todoSlice.reducer"), yeah default export ha jis ki wajah say hum is ka name import kartey waqt hum "apni marzi" say likh sakhtey hein jo ki hum ne likha ha todoReducer, or default export ko import kartey waqt hum curly braces nai lagatey  {} . */

// export const store = configureStore({
//     // reducer : {} /* Multiple reducer ki liyey hum is tarah use kartey hein */
//     reducer : todoReducer
// }); 

// import { configureStore } from "@reduxjs/toolkit";
// import todoReducer from '../features/todo/todoSlice'

// export const store = configureStore({
//     reducer: todoReducer
// })


// import { configureStore } from "@reduxjs/toolkit";
// import todoReducer from '../features/todo/todoSlice'

// export const store = configureStore({
//     reducer: todoReducer
// })







// import { configureStore } from "@reduxjs/toolkit";
// import todoReducer from "../features/todo/todoSlice"

// export const store = configureStore({
//     reducer : todoReducer
// });





import { configureStore } from "@reduxjs/toolkit";
import todoReducer from '../features/todo/todoSlice';

export const store = configureStore({
    reducer : todoReducer
});


















