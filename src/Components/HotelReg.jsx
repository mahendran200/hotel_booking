 import React from 'react'
import { assets, cities } from '../assets/assets'
 
 const HotelReg = () => {
   return (
     <div className='fixed top-0  left-0 bottom-0  right-0 z-100 flex items-center justify-center bg-black/50'>
                   <form className='flex bg-white  rounded-xl max-w-8xl mx-md:mx-7 '>
                     <img src={assets.regImage} alt='' className='w-1/2 rounded-xl hidden md:block  ' />
                      <div className='relative flex flex-col items-center md:w-1/2 p-8 md:p-10'>
                         <img src={assets.closeIcon} alt='' className='absolute top-4 right-4  h-4 w-4  cursor-pointer '/>
                         <p className='text-2xl font-semibold mt-6 '>register you hotel</p>

                         <div className='w-full mt-4 '>
                              <label className='font-medium text-gray-500'> hotel</label>
                                  <input id='name' type='text' placeholder='type her'  className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required/>
                         </div>
                          <div className='w-full mt-4 '>
                              <label className='font-medium text-gray-500'> phone</label>
                                  <input type='number' id='contact' placeholder='type her'  className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required/>
                         </div>
                          <div className='w-full mt-4 '>
                              <label className='font-medium text-gray-500'> phone</label>
                                  <input type='text' id='address' placeholder='type her'  className='border border-gray-200 rounded w-full px-3 py-2.5 mt-1 outline-indigo-500 font-light' required/>
                         </div>
                         <div className='w-full mt-4 maz-w-60 mr-auto'>
                                <label>city</label> <select id='city' className='border border-gray-200 rounded w-full px-3  py-2.5  mt-1  outline-indigo-500 font-light' required>
                                          <option>select city</option>
                                          {cities.map((city)=>(
                                            <option value={city}>{city}</option>
                                          ))}
                                </select>
                         </div>
                         <button className='bg-indigo-500 hover:bg-indigo-600 transition-all text-white mr-auto  px-6  py-2  rounded cursor-pointer mt-6'>register</button>
                      </div>
                   </form>
     </div>
   )
 }
 
 export default HotelReg