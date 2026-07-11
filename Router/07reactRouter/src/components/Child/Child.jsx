import React from 'react'
import { useParams } from 'react-router-dom'


function Child() {
    const {childName} = useParams();
  return (
    <div className='bg-gray-600 text-black text-3xl p-4'>Child Name : {childName}</div>
  )
}

export default Child