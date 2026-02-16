import React from 'react'
import Hero from '../components/Hero'
import ProductListings from '../components/ProductListings'

function Home() {
  return (
    <div>
      <div className='relative'>
        <Hero />
        {/* overlay gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent pointer-events-none z-10" />
      </div>
      <span className='my-5 mx-5 text-2xl'>New releases</span>
      <div className='mx-5 mb-5'>
        <ProductListings />
      </div>
    </div>
  )
}

export default Home