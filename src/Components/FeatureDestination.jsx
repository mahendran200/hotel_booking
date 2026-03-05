 import React from 'react'
import { roomsDummyData } from '../assets/assets'
import Hotelcard from './Hotelcard'
import Title from './Title'
import { useNavigate } from 'react-router-dom'
 
 const FeatureDestination = () => {
    const navigate=useNavigate()
   return (
     
   <div>
       <Title title='Feature Destination' subtitle='Discover our handpicked selection of exceptional properties around the world,offering unparallel luxury  and unforgettable experience'/>
     <div className='flex flex-wrap items-center justify-center gap-6 mt-20'>

        {roomsDummyData.slice(0,4).map((room,index)=>(
              <Hotelcard key={index} room={room} index={index}/>
        ))}
         {/* <button onClick={()=>{navigate('/rooms');scrollTo(0,0)}} className='my-16 px-4 py-2 text-sm  font-medium border border-gray-300 roundedbg-white hover:bg-gray-50 transition-all cursor-pointer'>view All destination</button> */}
        
     </div>
        <div className=' text-center'>
         <button onClick={()=>{navigate('/rooms');scrollTo(0,0)}} className='my-16 px-4 py-2 text-sm  font-medium border border-gray-300 rounded bg-white hover:bg-gray-50 transition-all cursor-pointer'>view All destination</button>
        
       </div>
     </div>
     
   )
 }
 
 export default FeatureDestination