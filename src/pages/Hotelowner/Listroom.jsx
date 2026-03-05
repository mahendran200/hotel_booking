 import React, { useState } from 'react'
import { roomsDummyData } from '../../assets/assets'
import Title from '../../Components/Title'
  const Listroom = () => {
  const[room ,setroom]=useState(roomsDummyData)
   return (
     <div>
      <Title  align='left' title='room listing' subtitle='view edit  or manage all listed rooms  keep the informatiom up to date  experirnce the user'/>
          <p className='text-gray-500 opacity-80'>All rooms</p>
                       <div  className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll mt-3'>
                            <table className='w-full'>
                                <thead className='bg-gray-50'>
                                     <tr>
                                       <th className='py-3 px-4 text-gray-800 font-medium'>name</th>
                                        <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>facility</th>
                                        <th className='py-3 px-4 text-gray-800 font-medium text-center'>price per night</th>
                                           <th className='py-3 px-4 text-gray-800 font-medium text-center'>Actions</th>
                                       </tr>
                                </thead>
                                <tbody className='text-sm'>
                                  {room.map((item,index)=>(
                                     <tr key={index}>
                                        <td className='py-3 px-4 text-gray-700 border-t border-gray-300'>
                                          {item.roomType}
                                        </td>
                                        <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                                          {item.amenities.join(', ')}
                                        </td>
                                          <td className='py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden'>
                                          {item.pricePerNight}
                                        </td>
                                          <td className='py-3 px-4 border-t border-gray-300 text-sm text-red-300'>
                                          {/* {item.amenities.join(', ')} */}
                                          <label className='relative inline-flex items-center cursor-pointer text-gray-900'>
                                                    <input type='checkbox' className='sr-only-peer' checked={item.isAvailable}/>
                                          </label>
                                        </td>
                                     </tr>
                                  ))}

                                </tbody>

                            </table>
                       </div>

     </div>
   )
 }
 
 export default Listroom