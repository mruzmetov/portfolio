import { assets } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
    <div className='w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4'>
      <div>
        <Image src={assets.profile_img} alt='' className='rounded-full w-32'/>
      </div>
      <h3 className='flex items-end gap-2 text-xl md:text-2xl mb-3 font-ovo'>
          Hi! I'm Mohirbek Ruzmetov <Image src={assets.hand_icon} alt='' className='w-7'/>
        </h3>
        <h1 className='text-3xl sm:text-6xl lg:text-[66px] font-ovo'>
          fullstack web developer from Khorezm</h1>
          <p className='max-w-2xl mx-auto font-ovo'>
            I am a full-stack developer from Khorezm, Uzbekistan. I work as a 
            freelancer with 3 years of experience developing and delivering 
            software products for clients across various industries. I build
            React web apps, REST APIs and Telegram bots.
          </p>
          <div className='flex flex-col sm:flex-row items-center gap-4 mt-4'>
            <a href='#contact' 
            className='px-10 py-3 border border-white rounded-full bg-black text-white
            flex items-center gap-2'>contact me <Image src={assets.right_arrow_white} alt=''
            className='w-4'/></a>

            <a href='/rezume.pdf' download
              className='px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2'
            >my rezume <Image src={assets.download_icon} alt=''
            className='w-4'/></a>
          </div>
    </div>
  )
}

export default Header
