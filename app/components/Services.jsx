import { assets, fiverrProfile, serviceData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const Services = () => {
  return (
    <div id='services' className='w-full px-[12%] py-10 scroll-mt-20'>
      <h4 className='text-center max-w-2xl mx-auto mt-5 mb-2 text-lg font-Ovo'>
        What I offer</h4>
      <h2 className='text-center text-5xl font-Ovo'>
        My Services</h2>
        <p className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
          I am a fullstack developer from Khorezm, Uzbekistan with 3 years of experience in
          multiple companies like Microsoft, HighsoftElectronics and other.
        </p>

        <div className='grid grid-cols-auto gap-6 my-10'>
          {serviceData.map(({icon: Icon, title, description, link}, index)=>(
            <div key={index} className='border border-gray-400 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightHover hover: -translate-y-1 duration-500'>
              <span className='w-10 h-10 rounded-lg bg-[#ff388b] flex items-center justify-center'>
                <Icon className='w-6 h-6 text-white' aria-hidden='true' />
              </span>
              <h3 className='text-lg my-4 text-gray-700'>{title}</h3>
              <p className='text-sm text-gray-600 leading-5'>{description}</p>
              {link && (
                <a href={link} target='_blank' rel='noopener noreferrer' className='flex items-center gap-2 text-sm mt-5'>
                  View on Fiverr <Image src={assets.right_arrow} alt='' className='w-4'/>
                </a>
              )}
            </div>
          ))}
        </div>

        <a href={fiverrProfile} target='_blank' rel='noopener noreferrer'
          className='w-max flex items-center gap-2 mx-auto px-10 py-3 rounded-full bg-black text-white'>
          Hire me on Fiverr <Image src={assets.right_arrow_white} alt='' className='w-4'/>
        </a>
    </div>
  )
}

export default Services
