// import "./App.css";
// import AddTodo from "./components/AddTodo";
// import Todo from "./components/Todo";

// function App() {

//   return (
//     <>
//       <AddTodo/>
//       <Todo/>
//     </>
//   );
// }

// export default App;

// import "./App.css";
// import AddTodo from "./components/AddTodo";
// import Todo from "./components/Todo";
// import { useState } from "react";

// function App() {

//   // 🔥 NEW: edit mode ke liye state (UI state)
//   const [input, setInput] = useState("");
//   const [isEditing, setIsEditing] = useState(false);
//   const [editId, setEditId] = useState(null);

//   return (
//     <>
//       <AddTodo
//         input={input}
//         setInput={setInput}
//         isEditing={isEditing}
//         setIsEditing={setIsEditing}
//         editId={editId}
//         setEditId={setEditId}
//       />

//       <Todo
//         setInput={setInput}
//         setIsEditing={setIsEditing}
//         setEditId={setEditId}
//       />
//     </>
//   );
// }

// export default App;

// import React, { useState } from "react";
// import AddTodo from "./components/AddTodo";
// import Todo from "./components/Todo";

// function App() {
//   const [input, setInput] = useState("");
//   const [isEditing, setIsEditing] = useState(false);
//   const [editId, setEditId] = useState(null);

//   return (
//     <>
//       <AddTodo
//         input={input}
//         setInput={setInput}
//         isEditing={isEditing}
//         setIsEditing={setIsEditing}
//         editId={editId}
//         setEditId={setEditId}
//       />
//       <Todo
//         setInput={setInput}
//         setIsEditing={setIsEditing}
//         setEditId={setEditId}
//       />
//     </>
//   );
// }

// export default App;





import React, { useState } from 'react'
import AddTodo from './components/AddTodo'
import Todo from './components/Todo'



function App() {
    const [input, setInput] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);

  return (
    <>
      <AddTodo input={input} setInput={setInput} isEditing={isEditing} setIsEditing={setIsEditing} editId={editId} setEditId={setEditId} />
      <Todo setInput={setInput} setIsEditing={setIsEditing} setEditId={setEditId}/>
    </>
  )
}

export default App















