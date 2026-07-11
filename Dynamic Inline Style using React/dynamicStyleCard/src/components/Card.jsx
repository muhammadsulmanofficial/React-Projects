import React from "react";

function Card({cardData, textColor, cardStyle}) { /* Card sirf content show karega */
  return (
    <>
        <div style={{...cardStyle, color:textColor}}>
          <img
            style={{ width: "280px" }}
            src="https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="user"
          />
          <h1>{cardData.tittle}</h1>
          <p>{cardData.field}</p>
        </div>
    </>
  );
}

export default Card;
