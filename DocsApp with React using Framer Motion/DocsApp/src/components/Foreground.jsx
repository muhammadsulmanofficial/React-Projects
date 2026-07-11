import React, { useRef } from "react";
import Card from "./Card";
import { IoFlask } from "react-icons/io5";

function Foreground() {
  const ref = useRef(null);
  const data = [ //yeah hamra array of object ha, yeah multiple cards ka data store karraha ha 
    {
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
      filesize: ".9mb",
      close: false,
      tag: {isOpen: true, tagTittle: "Download Now", tagColor:"green"},
    },
    {
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
      filesize: ".9mb",
      close: false,
      tag: {isOpen: true, tagTittle: "Download Now", tagColor:"blue"},
    },
    {
      desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
      filesize: ".9mb",
      close: true,
      tag: {isOpen: false, tagTittle: "Download Now", tagColor:"green"},
    }
  ];
  return (
    <div ref={ref} className="fixed top-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5">
      {/* {data.map((item,index) => (
        <Card key={index} data={item} reference={ref} /> //har Object ik card ban raha ha
        // console.log(item)
      ))} */}
      {data.map((item, index) => (
        <Card key={index} data={item} reference={ref}/> //har object ik card ban raha ha
      ))}
    </div>
  );
}

export default Foreground;
