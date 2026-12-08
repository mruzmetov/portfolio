import { assets, infoList, skillsData, toolsData } from '@/assets/assets'
import Image from 'next/image'
import React from 'react'

const About = () => {
  return (
    <div id='about' className='w-full px-[12%] py-10 scroll-mt-20'>
      <h4 className='text-center mb-2 text-lg font-Ovo'>
        Introduction</h4>
      <h2 className='text-center text-5xl font-Ovo'>
        About me</h2>

        <div className='flex w-full  flex-col lg:flex-row items-center gap-20 my-20' >
            <div className='w-64 sm:w-80 rounded-3xl max-w-none'>
                <Image src={assets.user_image} alt='user'className='w-full rounded-3xl' />
            </div>
            <div className='flex-1'>
                <p className='mb-10 max-w-2xl font-Ovo'>
                    I am an experienced full-stack developer with over three years of 
                    professional experience in this field. Throughout my career, I have 
                    had the opportunity to collaborate with reputable organizations and 
                    contribute to their success and growth.
                </p>

                <ul className='grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl'>
                  {infoList.map(({icon, iconDark, title, description}, index)=>(
                    <li className='border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-lightHover
                    hover:-translate-y-1 duration-500'
                    key={index}>
                      <Image src={icon} alt={title} className='w-7 mt-3'/>
                      <h3 className='my-4 font-semibold text-gray-700'>{title}</h3>
                      <p className='text-gray-600 text-sm'>{description}</p>
                    </li>
                  ))}
                </ul>

                <h4 className='my-6 text-gray-700 font-Ovo'>Skills</h4>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 max-w-2xl'>
                  {skillsData.map(({group, items})=>(
                    <div key={group}>
                      <p className='text-sm font-semibold text-gray-700 mb-2'>{group}</p>
                      <ul className='flex flex-wrap gap-2'>
                        {items.map((item)=>(
                          <li key={item} className='text-sm leading-6 px-3 py-0.5 border-[0.5px] border-gray-400
                          rounded-full text-gray-600 hover:bg-lightHover duration-500'>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <h4 className='my-6 text-gray-700 font-Ovo'>Tools I use</h4>
                <ul className='flex items-center gap-3 sm:gap-5'>
                  {toolsData.map((tool, index)=>(
                    <li key={index} className='flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 
                    rounded-lg cursor-pointer hover:bg-lightHover
                    hover:-translate-y-1 duration-500'>
                      <Image src={tool} alt='Tool' className='w-5' />
                    </li>
                  ))}
                </ul>

            </div>
        </div>
    </div>
  )
}

export default About
