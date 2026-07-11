import React from "react";
import { motion } from "motion/react"

function Background() {
  return (
    <>
      <div className="fixed z-[2] w-full h-screen">
        <div className="absolute top-[5%] w-full py-10 flex justify-center text-zinc-300 text-xl font-semibold">
          Documents
        </div>
        <motion.h1 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 2 }}
          className="absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%] text-[10vw] leading-none tracking-tight font-semibold text-zinc-900">
          Docs
        </motion.h1>
      </div>
    </>
  );
}

export default Background;
