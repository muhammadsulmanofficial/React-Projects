import React from "react";

function Card({username,btnText="Visit me",paraText="Lorem ipsul dolor at the certain point 1 with para text 1"}) {
  return (
    <div className="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
      <div>
        <img
          className="size-48 shadow-xl rounded-md"
          alt=""
          src="https://images.pexels.com/photos/35640747/pexels-photo-35640747.jpeg"
        />
      </div>

      <div className="flex flex-col items-center md:items-start">
        <span className="text-2xl font-medium">{username}</span>
        <span className="font-medium text-sky-500">{paraText}</span>
        <span className="flex gap-2 font-medium text-gray-600 mb-5">
          <span>No. 4</span>
          <span>·</span>
          <span>2025</span>
        </span>
        <button
          type="button"
          className="py-2 px-4  active:scale-105 scale-125 active:transition-all duration-50 font-semibold rounded bg-black text-white">
          {btnText}
        </button>
      </div>
    </div>
  );
}

export default Card;
