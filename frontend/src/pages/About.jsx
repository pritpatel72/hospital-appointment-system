import React from 'react'
import about_image from '../assets/about_image.jpg'

function About() {
    return (
        <div className='px-6 md:px-16 py-10 text-gray-700'>

            {/* Heading */}
            <h1 className='text-center text-2xl font-semibold text-gray-800'>
                ABOUT <span className='text-gray-500'>US</span>
            </h1>

            {/* Top Section */}
            <div className='flex flex-col md:flex-row gap-10 mt-10 items-center'>

                {/* Image */}
                <img
                    src={about_image}
                    alt="about"
                    className='w-[30%] h-[30%]  md:w-350px rounded-lg'
                />

                {/* Content */}
                <div className='flex flex-col gap-5 text-sm leading-6'>

                    <p>
                        Welcome to Prescripto, your trusted partner in managing your healthcare
                        needs conveniently and efficiently. At Prescripto, we understand the
                        challenges individuals face when it comes to scheduling doctor
                        appointments and managing their health records.
                    </p>

                    <p>
                        Prescripto is committed to excellence in healthcare technology. We
                        continuously strive to enhance our platform, integrating the latest
                        advancements to improve user experience and deliver superior service.
                    </p>

                    <div>
                        <h2 className='font-semibold text-gray-800 mb-2'>Our Vision</h2>
                        <p>
                            Our vision at Prescripto is to create a seamless healthcare experience
                            for every user. We aim to bridge the gap between patients and
                            healthcare providers.
                        </p>
                    </div>

                </div>
            </div>

            {/* WHY CHOOSE US */}
            <div className='mt-16'>
                <h2 className='text-lg font-semibold text-gray-800 mb-6'>
                    WHY CHOOSE US
                </h2>

                <div className='grid grid-cols-1 md:grid-cols-3 border'>

                    {/* Box 1 */}
                    <div className='p-6 border'>
                        <h3 className='font-semibold mb-2'>EFFICIENCY:</h3>
                        <p className='text-sm'>
                            Streamlined appointment scheduling that fits into your busy lifestyle.
                        </p>
                    </div>

                    {/* Box 2 */}
                    <div className='p-6 border'>
                        <h3 className='font-semibold mb-2'>CONVENIENCE:</h3>
                        <p className='text-sm'>
                            Access to a network of trusted healthcare professionals in your area.
                        </p>
                    </div>

                    {/* Box 3 */}
                    <div className='p-6 border'>
                        <h3 className='font-semibold mb-2'>PERSONALIZATION:</h3>
                        <p className='text-sm'>
                            Tailored recommendations and reminders to help you stay on top of your health.
                        </p>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default About