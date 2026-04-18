import React from 'react'
import Header from './Header'

const Browser = () => {
  return (
    <div>
         <Header/>
      <img
      src='https://assets.nflxext.com/ffe/siteui/vlv3/6a77b075-d304-4342-a055-c9e435c98b6f/web/IN-en-20260406-TRIFECTA-perspective_82b47017-148f-45be-8db8-d82a0f936d18_large.jpg'
         alt='browser'
      />
      <div className="absolute top-24 left-0 w-full ">
      <h1 className='text-3xl font-bold text-white absolute top-20 left-20 font-bold text-6xl'>Unlimited movies,</h1>
      <h1 className='text-3xl font-bold text-white absolute top-29 left-20 font-bold text-6xl'>shows, and more</h1>
      </div>
    </div>
  )
}

export default Browser
