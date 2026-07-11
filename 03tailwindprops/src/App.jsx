import { useState } from "react";
import Card from "./components/card";

function App() {
  const [count, setCount] = useState(0);
  
  return (
    <>
      <h1 className="bg-green-500 text-center p-4 rounded-2xl">
        Tailwind test
      </h1>
      <Card username="Sulman Programmer" btnText="Click me"/>
      <Card username="Sulman Coder" paraText="Lorem Ipsum dolor at the certain point"/>
    </>
  );
}

export default App;
