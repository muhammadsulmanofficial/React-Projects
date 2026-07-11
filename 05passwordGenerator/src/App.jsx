import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = useCallback(()=>{

    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(numberAllowed) {
      str = str + "0123456789";
    }

    if(charAllowed) {
      str = str + "!@#$%^&*()_+[]{}|<>?";
    }

    for (let i=1; i<=length; i++) {
        let char = Math.floor(Math.random()*str.length)+1;
        pass = pass+str.charAt(char);
    }

    setPassword(pass);

  }, [length, numberAllowed, charAllowed, setPassword]); /* State updater functions jaise setPassword ko useCallback me dependency me include karna React ki best practice hai taake function reference hamesha stable aur updated rahe. */

  //useRef hook
  const passwordRef = useRef(null);

  //useEffect hook
  useEffect(()=> {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);/* useEffect me passwordGenerator ko dependency me dena zaruri hai taake React latest function reference use kare aur updated state ke saath correct result mile.
  Means : useEffect me function ko dependency me dena chahiye, taake React latest memorized function call kare aur updated state use ho. */

  const copyPasswordToClipboard = useCallback(()=> {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 100);
    window.navigator.clipboard.writeText(password);  //window browser ka global object ha
    alert("Password copied successfully");
  },[password])

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-7 my-10 text-black-300 bg-gray-800">
        <h1 className="text-white text-center my-3">Password Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4 ">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-white placeholder-fuchsia-600 truncate"
            placeholder="password"
            readOnly
            ref={passwordRef}
          />
          <button className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer" onClick={copyPasswordToClipboard}>
            Copy
          </button>
        </div>

        <div className="flex text-white gap-x-2">
          <div className="flex-1 cursor-pointer accent-yellow-500">
              <input
                type="range"
                min={6}
                max={100}
                value={length}
                className="cursor-pointer"
                onChange={(e) => setLength(Number(e.target.value)) }
              />
            <label>Length : {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev)
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
            <div>
              <input
                type="checkbox"
                checked={charAllowed}
                id="charInput"
                onChange={() => {
                  setCharAllowed((prev) => !prev)
                }}
              />
              <label htmlFor="charInput"> Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

 