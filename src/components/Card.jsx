import React from 'react'
import { RiDownload2Fill } from "react-icons/ri";
import { FaRegFileAlt } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { motion } from "motion/react"

const Card = ({data,reference}) => {
  return (
    <motion.div drag dragConstraints={reference} whileDrag={{scale:1.2}} dragElastic={0.2}  dragTransition={{
    bounceStiffness: 600,
    bounceDamping: 10
  }} className=' relative shrink-0 w-60 h-72 rounded-[45px] text-white bg-zinc-900/90 overflow-hidden py-10 px-8'>
      <FaRegFileAlt />
      <p className='text-sm leading-tight 
      font-semibold mt-5'>{data.desc} </p>
      <div className='footer absolute bottom-0 w-full   left-0' >
        <div className='flex items-center px-8 mb-3  py-3 justify-between '>
        <h5>{data.filesize}</h5>
<span className=' bg-zinc-600 h-7 w-7 rounded-full flex items-center justify-center '>
  {data.close?<IoClose />:<RiDownload2Fill size=".8em" color='#fff' />}
   
</span>
      </div>
      {
        data.tag.isOpen&&(
           <div className={`tag w-full flex items-center justify-center py-4 ${data.tag.tagColor === "blue"?"bg-blue-600":"bg-green-600"}`}>
        <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
      </div>
        )
      }
     
      </div>
      
    </motion.div>
    
  
  )
}

export default Card