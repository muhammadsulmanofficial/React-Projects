import React, { useState } from "react";
import Card from "./components/Card";
import ThemeBtns from "./components/ThemeBtns";

function App() {
  const [cardStyle, setCardStyle] = useState({
    border: "3px solid black",
    width: "300px",
    padding: "10px",
  });

  const [textColor, setTextColor] = useState("black");
  const [grid, setGrid] = useState(false);

  const updateTheme = (bgColor, textColor) => {
    console.log(bgColor, textColor);
    setCardStyle((prev) => ({
      ...prev,
      backgroundColor: bgColor,
    }));
    setTextColor(textColor);
  };

  const cardData = [
    {
      tittle: "Muhammad Sulman",
      field: "Software Developer",
    },
    {
      tittle: "Muhammad Ikram",
      field: "Wordpress Developer",
    },
    {
      tittle: "Muhammad Hamza",
      field: "Electrical Engineer",
    },
    {
      tittle: "Muhammad Junaid",
      field: "Solar Engineer",
    },
    {
      tittle: "Muhammad Waqar",
      field: "Solar Registrar",
    },
    {
      tittle: "Muhammad Qaiser Abbas",
      field: "Solar Chancelor",
    }
  ];

  return (
    <>
      <ThemeBtns updateTheme={updateTheme} setGrid={setGrid} />
      <div /* layout hamesha App.jsx control karey ga */
        style={{
          display: grid ? "flex" : "block",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        {cardData.map((item) => (
          <Card 
            key={item.tittle}
            cardData={item}
            grid={grid}
            textColor={textColor}
            cardStyle={cardStyle}
          />
        ))}
      </div>
    </>
  );
}

export default App;
