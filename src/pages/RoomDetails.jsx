 import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { roomsDummyData ,assets , facilityIcons, roomCommonData} from '../assets/assets'
 import Starrating from '../Components/Starrating'
 const RoomDetails = () => {
    const {id}=useParams()
    const [room, setroom]=useState(null)
     const [mainImage, setMainImage]=useState(null)


      useEffect(()=>{
       const room = roomsDummyData.find(room=>room._id===id)
       console.log( "room",room);
       
       room&&setroom(room)
       room&&setMainImage(room.images[0]) 
      },[id])

     
   return room && (
     <div className='py-28 md:py-35 px-4  md:px-16 lg:px-24 xl:px-32'>
         <div className='flex flex-col md:flex-row items-start md:items-center gap-2'>
            <h1 className='text-3xl md:text-4xl font-playfair'>{room.hotel.name} <span className='font-inter text-sm'>({room.roomType})</span></h1>
            <p className='text-xs font-inter py-1.5  px-3  text-white bg-orange-500 rounded-full' >20% off</p>
         </div>
         <div className='flex items-center gap-1 mt-2'>
            <Starrating/>
            <p className='ml-2'>200+ reviwes</p>
         </div>

          <div className='flex items-center gap-1 text-gray-500 mt-2'>
            <img src={assets.locationIcon} alt='location icon'/>
            <span>{room.hotel.address}</span>
          </div>
          <div className=' flex flex-col lg:flex-row mt-6 gap-6'>
            <div className='w-1/2 '>
               <img src={mainImage} alt='room Image' className='w-full rounded-xl shadow-lg object-cover'/>
            </div>
            <div className='grid grid-cols-2 gap-4 lg:w-1/2 '>
               {room?.images.length>1&& room.images.map((image,index)=>(
                         <img onClick={()=>setMainImage(image)} key={index} src={image} alt='room Image' className={`w-full rounded-xl shadow-md object-cover  cursor-pointer ${mainImage===image && 'outline-3 outline-orange-500'}`}/>
               ))}
            </div>
          </div>


          <div className='flex flex-col md:flex-row md:justify-between mt-10'>
             <div className='flex flex-col'>
               <h1 className='text-3xl md:text-4xl font-playfair'>Experience luxury like never before</h1>
               <div className='flex flex-wrap items-center mt-3 mb-6 gap-4'>
                  {room.amenities.map((item,index)=>(
                        <div key={index} className='flex items-center gap-2 px-3  py-2 rounded-lg  bg-gray-100'>
                          <img src={facilityIcons[item]} alt={item} className='w-5 h-5'/>
                          <p className='text-xs'>{item}</p>

                        </div>
                  ))}
               </div>
             </div>
                     <p className='text-2xl font-medium '>${room.pricePerNight}/night</p>
          </div>

              <form className='flex flex-col md:flex-row items-start md:items-center justify-between bg-white shadow-[0px_0px_20px_rgba(0,0,0,0.15)] p-6 rounded-xl mx-auto mt-16  max-w-6xl'>
                         <div className='flex flex-col flex-wrap md:flex-row items-start md:items-center gap-4 md:gap-10 text-gray-500'>
                           <div className='flex flex-col'>
                              <label className='font-medium'>check-in</label>
                              <input type="date" id='checkIndate' placeholder='check-in' className='w-full rounded  border border-gray-300 px-3 py-2 mt-1.5 outline-none ' required/>

                           </div>
                           <div className='flex flex-col'>
                              <label className='font-medium'>check-out</label>
                              <input type="date" id='checoutdate' placeholder='check-out' className='w-full rounded  border border-gray-300 px-3 py-2 mt-1.5 outline-none ' required/>

                           </div>
                            <div className='flex flex-col'>
                              <label className='font-medium'>guests</label>
                              <input type="number" id='guests' placeholder='0' className="max-w-20 rounded border border-gray-300 px-3 py-2 mt-1.5  outline-none " required/>
                           </div>
                         </div>

                            

                         <button className='bg-primary hover:bg-primary-dull active:scale-95 transition-all text-white rounded-md max-md:w-full max-md:mt-6 md:px-25 py-3  md:py-4 text-base cursor-pointer '> Booknow</button>
              </form>
              <div className='mt-25 space-y-4'>
               {roomCommonData.map((spec,index)=>(
                       <div key={index} className='flex items-start gap-2'>
                        <img src={spec.icon} alt={`${spec.title}-icon`} className='w-6.5'/>
                        <div>
                           <p className='text-base'>{spec.title}</p>
                            <p className='text-gray-500'>{spec.description}</p>
                           </div>

                       </div>

               ))}
              </div>
              <div className='max-w-3xl border-y border-gray-300  my-15 py-10 text-gray-500'>
                <p>Guest will be allocated to groun d floor allocated  according to availabi;lity  you confortable two bedroom  has true city feeling</p>
              </div>
              <div className='flex flex-col items-start gap-4'>
                 <div className='flex gap-4'>
                     <img src={room.hotel.owner.image} alt='Host' className='h-14 w-14 md:h-16 md:w-16 rounded-full'/>
                     <div>
                        <p className='text-lg md:text-xl'>
                           Hosted by {room.hotel.name}
                        </p>
                        <div className='flex items-center mt-1'>
                            <Starrating/>
                            <p className='ml-2'>200+reviews</p>
                        </div>
                     </div>
                 </div>
                  <button className='px-6 py-2.5  mt-4  rounded  text-white bg-primary hover:bg-primary-dull transition-all cursor-pointer '>Contact now</button>
              </div>
     </div>
   )
 }
 
 export default RoomDetails
// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { roomsDummyData } from "../assets/assets";

// const RoomDetails = () => {
//   const { id } = useParams();
//   const [room, setRoom] = useState(null);
//   const [mainImage, setMainImage] = useState(null);

//   useEffect(() => {
//     console.log("URL param id:", id);
//     console.log("Available room IDs:", roomsDummyData.map((r) => r._id));

//     const foundRoom = roomsDummyData.find((room) => room._id === id);
//     console.log("foundRoom:", foundRoom);

//     if (foundRoom) {
//       setRoom(foundRoom);
//       setMainImage(foundRoom.images[0]);
//     }
//   }, [id]);

//   if (!room) {
//     return (
//       <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32">
//         <p className="text-red-500 text-xl">Room not found</p>
//       </div>
//     );
//   }

//   return (
//     <div className="py-28 md:py-35 px-4 md:px-16 lg:px-24 xl:px-32">
//       <div>
//         <h1 className="text-3xl font-bold">
//           {room.hotel.name} <span>({room.roomType})</span>
//         </h1>
//         <p className="text-green-600 font-medium mt-2">20% off</p>
//         <img
//           src={mainImage}
//           alt={room.hotel.name}
//           className="w-96 rounded-lg mt-4 shadow-lg"
//         />
//         <p className="mt-4 text-gray-700">
//           Price per night: ${room.pricePerNight}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default RoomDetails;
