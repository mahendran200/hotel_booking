 import React, { useState } from 'react'
import Title from '../../Components/Title'
import { assets, dashboardDummyData } from '../../assets/assets'
 
 const Dashboard = () => {
    const[Dashboard , setDashboard]=useState(dashboardDummyData)
   return (
     <div>
         <Title align='left' font='outfit' title='Dashboard' subtitle='monitor you romms listing track bookings and analyze  revenue al in one place stay updated with real sights to ensure smooth  operation' />
         <div className='flex gap-4 my-8'>
            <div className='bg-primary/3 border border-primary/10 rounded-flex p-4 pr-8'>
                <img src={assets.totalBookingIcon} alt='' className='max-sm:hidden h-10'/>
                    <div className='flex flex-col sm:ml-4 font-medium'>
                      <p className='text-blue-500 text-lg'>Total bookings</p>
                      <p className='text-neural-400 text-base'>{Dashboard.totalBookings}</p>
                    </div>
            </div>
              <div className='bg-primary/3 border border-primary/10 rounded-flex p-4 pr-8'>
                <img src={assets.totalRevenueIcon} alt='' className='max-sm:hidden h-10'/>
                    <div className='flex flex-col sm:ml-4 font-medium'>
                      <p className='text-blue-500 text-lg'>Total revenue</p>
                      <p className='text-neural-400 text-base'>${Dashboard.totalRevenue}</p>
                    </div>
            </div>


         </div>


             <h2 className='text-xl text-blue-950/70 font-medium mb-5 '>Recent booking</h2>
             <div  className='w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll'>
                <table>
                      <tr>
                          <th className='py-3 px-4 text-gray-800 font-medium'>username</th>
                            <th className='py-3 px-4 text-gray-800 font-medium max-sm:hidden'>Room name</th>
                              <th className='py-3 px-4 text-gray-800 font-medium text-center'>total amount</th>
                                <th className='py-3 px-4 text-gray-800 font-medium text-center'>payment status</th>
                      </tr>
                       <tbody className='text-sm'>
                              {Dashboard.bookings.map((item,index)=>(
                                   <tr >
                                      <td className='py-3 px-4  text-gray-700 border-t border-gray-300'>{item.user.username}</td>
                                      <td className='py-3 px-4  text-gray-700 border-t border-gray-300 max-sm:hidden'>{item.room.roomType}</td>
                                      <td className='py-3 px-4  text-gray-700 border-t border-gray-300'>${item.totalPrice}</td>
                                      <td className='py-3 px-4 border-t border-gray-300 flex'>
                                        <button className={`py-1 px-4 text-xs rounded-full mx-auto ${item.isPaid?'bg-green-200 text-green-600':'bg-amber -200 text-yellow-600'}`}>
                                              {item.isPaid?'completed':'pending'}
                                        </button>
                                      </td>
                                   </tr>
                              ))}

                       </tbody>
                </table>

             </div>
     </div>
   )
 }
 
 export default Dashboard