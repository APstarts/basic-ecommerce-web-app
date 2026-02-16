import React from 'react';
import Iphone from '../assets/iphone 17 pro hero.jpg';

function Hero() {
  return (
    <div className='relative'>
        <img src={Iphone} className='object-cover h-120 min-w-screen' alt="iPhone" />
        <span className='absolute bottom-20 left-20 z-20 flex flex-col gap-2'>
            <p className='text-white text-3xl'>
                New Launch!
            </p>
            <p className='text-white     text-5xl'>
                The iPhone 17 Pro
            </p>
        </span>
    </div>
  )
}

export default Hero