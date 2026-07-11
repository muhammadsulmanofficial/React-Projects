import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import React from 'react'

function MyApp(){
    return (
        <>
            <h1>Custom App!</h1>
        </>
    )
}

// const reactElement = {
//     type: 'a',
//     props: { //props hamrey pass ik object hota ha iskey andar jitne chahein hum value add kar sakhtey hien
//         href : 'https://google.com',
//         target : '_blank' 
//     },
//     children: 'Click me to visit google'
// }
const anotherUser = "chai or react";


const reactElement = React.createElement( //React.createElement internally ye object bana deta hai automatically jo mene manually khud bnaya tha reactElement kar key
    'a',
    {href: 'https://google.com', target: '_blank'},
    'click me to visit google',
    // anotherUser
)


const anotherElement = ( //anotherElement is a variable
    <a href="https://goggle.com">Visit Google</a>
);

createRoot(document.getElementById('root')).render(
    <App/>
)
