import React from 'react'
import Hero from '../Components/Hero'
import FeatureDestination from '../Components/FeatureDestination'
import ExclusiveOffers from '../Components/ExclusiveOffers'
import Testimonial from '../Components/Testimonial'
import Newsletter from '../Components/Newsletter'
// import Hotelcard from '../Components/Hotelcard'

const Home = () => {
  return (
    <div>
        <Hero/>
        <FeatureDestination/>
        {/* <Hotelcard  room={room} index={index} key={room.id}/> */}
        <ExclusiveOffers/>
        <Testimonial/>
        <Newsletter/>
    </div>
  )
}

export default Home