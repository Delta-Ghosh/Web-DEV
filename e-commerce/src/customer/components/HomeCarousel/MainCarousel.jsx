import React from 'react'
import { MainCarouselData } from './MainCarouseldata'
import AliceCarousel from 'react-alice-carousel'
import 'react-alice-carousel/lib/alice-carousel.css'

const MainCarousel = () => {

    const items = MainCarouselData.map((item, index) => (
        <img
          key={index}
          className="w-full h-[500px] object-cover object-center"
          src={item.image}
          alt=""
        />
      ))

  return (
    <AliceCarousel
      items={items}
      autoPlay
      infinite
      disableButtonsControls
      autoPlayInterval={2000}
    />
  )
}

export default MainCarousel