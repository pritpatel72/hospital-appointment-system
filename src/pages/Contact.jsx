import React from 'react'

import contact from '../assets/contact.jpg'

function Contact() {
    return (
        <div className='px-6 md:px-16 py-10 text-gray-700'>

            {/* Heading */}
            <h1 className='text-center text-2xl font-semibold text-gray-800'>
                CONTACT <span className='text-gray-500'>US</span>
            </h1>

            {/* Main Section */}
            <div className='flex flex-col md:flex-row gap-10 mt-10 items-center'>

                {/* Image */}
                <img
                    src={contact}
                    alt="contact"
                    className='w-full md:w-[40%] rounded-lg object-cover'
                />

                {/* Right Content */}
                <div className='flex flex-col gap-6 text-sm'>

                    {/* Office */}
                    <div>
                        <h2 className='font-semibold text-gray-800 mb-2'>OUR OFFICE</h2>
                        <p>54709 Willms Station</p>
                        <p>Suite 350, Washington, USA</p>
                    </div>

                    <div>
                        <p>Tel: (415) 555-0132</p>
                        <p>Email: greatstackdev@gmail.com</p>
                    </div>

                    {/* Careers */}
                    <div>
                        <h2 className='font-semibold text-gray-800 mb-2'>
                            CAREERS AT PRESCRIPTO
                        </h2>
                        <p className='mb-4'>
                            Learn more about our teams and job openings.
                        </p>

                        <button className='border border-gray-400 px-6 py-2 text-sm rounded hover:bg-gray-100 transition'>
                            Explore Jobs
                        </button>
                    </div>

                </div>
            </div>

        </div>
    )
}

export default Contact