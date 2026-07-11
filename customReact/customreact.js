
const customRender = (reactElement,container) => {
   const domElement = document.createElement(reactElement.type);
   domElement.textContent = "Click me to visit google";

   for(const prop in reactElement.props){  /* prop humey jo hamara props object ha uskey key de raha ha or phir hum us key ko setAttribute ki value me de rahaey hein loop ki zariyey key ko pirnt karwa key */
       if(prop === "children") continue;
       domElement.setAttribute(prop, reactElement.props[prop]); /*pehley baar yeah ban jata ha reactElement.props["href"] jo value de ga https://google.com phir doosrey baar 
       reactElement.props["target"] jo value de ga _blank is tarah kaam karraha ha hamra setAttribute   */
    }

    container.appendChild(domElement);

}

const reactElement = {
    type : 'a',
    props : { //props hamrey pass object hota ha iskey andar hum jitney chahein value add kar sakhtey hein 
        href : 'https://google.com',
        target : '_blank'
    },
    children : 'Click me to visit google'
}


const mainContainer = document.querySelector("#root");
console.dir(mainContainer);
customRender(reactElement, mainContainer);