import React from "react";

function ThemeBtns({updateTheme, setGrid}) {
  return (
    <>
      <button onClick={() => updateTheme("#4a4a49", "white")}>Dark theme</button>
      {" "}
      <button onClick={() => updateTheme("white", "black")}>Light theme</button>
      {" "}
      <button onClick={() => setGrid((prev) => !prev)}>Toggle Grid</button>
      <br /><br />
    </>
  );
}

export default ThemeBtns;
