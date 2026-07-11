import React from 'react'
import { AiOutlineFileSearch } from "react-icons/ai";
import { GoDownload } from "react-icons/go";
import { IoCloseSharp } from "react-icons/io5";
import { motion } from "motion/react"


function Card({data,reference}) {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} className='relative flex-shrink-0 w-60 h-72 rounded-[40px] bg-zinc-900/90 text-white px-5 py-10 overflow-hidden'> {/* Drag say card dragabble ban jai ga, drangConstarints say card contianer ki andar hi move karey ga, whileDrag drag kartey waqt zoom */}
        <AiOutlineFileSearch/>
        <p className='text-sm leading-tight font-semibold mt-5 '>{data.desc}</p>
        <div className="footer absolute bottom-0 w-full left-0">
            <div className='flex items-center justify-between px-8 mb-3'>
                <h5>{data.filesize}</h5>
                <span className='w-7 h-7 bg-zinc-600 rounded-full flex items-center justify-center'>
                    {data.close ? <IoCloseSharp /> : <GoDownload size={15} color='#fff'/>}
                </span>
            </div>
            {data.tag.isOpen && ( /* yeah pure js ka logic ha agar pehlye value true ha to && doosri value chalata ha jo true ha */
                <div className={`tag w-full py-4 ${data.tag.tagColor==="blue" ? "bg-blue-600" : "bg-green-600" } flex items-center justify-center`}>
                    <h3 className='text-sm font-semibold'>{data.tag.tagTittle}</h3>
                </div>
            )}            
        </div>
    </motion.div>
    
  )
}

export default Card