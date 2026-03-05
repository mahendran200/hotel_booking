 import React, { useState } from 'react'
import Title from '../../Components/Title'
import { assets } from '../../assets/assets'
 
 const Addroom = () => {

   const [images,setimages]=useState({
    1:null,
    2:null,
    3:null,
    4:null,
   })
   const[input,setinput]=useState({
         roomtype:'',
         pricepernight:0,
         amenities:{
          'free wifi':false,
          'free breakfast':false,
          'room service':false,
          'mountain view':false,

         }
   })
   return (
     <div>
          <form>
              <Title align='left' font='outfit' title='Addroom' subtitle='fill in the details carefully and accurate room details, pricing, and amenities , to enhance the user booking experince'/>
              <p className='text-gray-800 mt-10'> images</p>
               <div className='grid grid-cols-2 sm:flex gap-4 my-2 flex-wrap '>
                   {Object.keys(images).map((key)=>(
                     <label htmlFor={`roomimages${key}`} key={key}>
                       <img  className="max-h-13 cursor-pointer opacity-80"src={images[key]? URL.createObjectURL(images[key]):assets.uploadArea} alt=''/>
                        <input type='file'  accept='image/*' id={`roomimages${key}`} hidden onChange={e=>setimages({...images,[key]:e.target.files[0]})}/>
                     </label>
                   ))}
               </div>
                 <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4'>
                    <div className='flex-1 max-w-48'>
                        <p className='text-gray-800 mt-4'>Room type</p>
                        <select value={input.roomtype} onChange={e=>setinput({...input , roomtype:e.target.value})}className='border opacity-70 border-gray-300 mt-1 rounded p-2 w-full'>
                            <option>select room type</option>
                            <option>single bed</option>
                            <option>double bed</option>
                             <option>luxury room</option>
                        </select>
                    </div>
                      <div className='mt-4 text-gray-800'>
                          <p>price<span className='text-xs'>/night</span></p>
                          <input type='number' placeholder='0' className='border border-gray-300 mt-1  rounded p-2 w-24' value={input.pricepernight} onChange={e=>setinput({...input,pricepernight:e.target.value})}/>
                      </div>
                 </div>
                   <p className='text-gray-800 mt-4 '> Amenities</p>
                   <div className='flex flex-col flex-wrap mt-1 text-gray-500 maz-w-sm '>
                       {Object.keys(input.amenities).map((amenity,index)=>(
                               <div key={index}>
                                  
                                  <input type='checkbox' id={`amenities${index+1}`} checked={input.amenities[amenity]} onChange={()=>setinput({...input,amenities:{...input.amenities,[amenity]:!input}})}/>
                                  <label htmlFor={`amenities${index+1}`}>{amenity}</label>
                                </div>
                       ))}
                   </div>
                  <button className="bg-blue-600 mt-4 text-white px-6 py-2 rounded-xl shadow-md hover:bg-blue-700 active:scale-95 transition duration-200">
  Add Room
</button>

          </form>
     </div>
   )
 }
 
 export default Addroom 