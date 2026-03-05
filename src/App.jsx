import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './Components/Footer'
import Allrooms from './pages/Allrooms'
import RoomDetails from './pages/RoomDetails'
import MyBooking from './pages/MyBooking'
import HotelReg from './Components/HotelReg'
import Layout from './pages/Hotelowner/Layout'
import Dashboard from './pages/Hotelowner/Dashboard'
import Addroom from './pages/Hotelowner/Addroom'
import Listroom from './pages/Hotelowner/Listroom'

const App = () => {
  const isOwnnerpath = useLocation().pathname.includes("owner")
  return (
    <div>
      {!isOwnnerpath &&<Navbar/>}
     {false&&<HotelReg/>} 
      <div className='min-h-[70vh]'>
            <Routes>
               <Route path='/' element={<Home/>}/>
                <Route path='/rooms' element={<Allrooms/>}/>
                 <Route path='/rooms/:id' element={<RoomDetails/>}/>
                  <Route path='/my-bookings' element={<MyBooking/>}/>
                  <Route path='/owner' element={<Layout/>}>
                      <Route index element={<Dashboard/>}/>
                      <Route path='add-room' element={<Addroom/>}/>
                           <Route path='List-room' element={<Listroom/>}/>

                  </Route>
                  
            </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App