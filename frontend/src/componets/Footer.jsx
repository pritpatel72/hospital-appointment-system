import React from 'react'
import logo1 from '../assets/logo1.jpg'

function Footer() {
    return (
        <div className=' px-6 md:px-16 lg:px-24 pt-10'>

            <div className='flex flex-col md:flex-row justify-center gap-10 text-sm text-gray-600'>

                {/* LEFT */}
                <div className='md:w-1/2'>
                    <img src={logo1} alt="logo1" className="h-10 mb-5" />
                    <p className='leading-6'>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Velit earum dolores vel quaerat molestias quisquam dolorem hic qui exercitationem.
                    </p>
                </div>

                {/* CENTER */}
                <div>
                    <p className='font-bold text-gray-800 mb-4'>COMPANY</p>
                    <ul className='flex flex-col gap-2'>
                        <li className=''>Home</li>
                        <li >About Us</li>
                        <li >Contact Us</li>
                        <li >Privacy Policy</li>
                    </ul>
                </div>

                {/* RIGHT */}
                <div>
                    <p className='font-bold text-gray-800 mb-4'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2'>
                        <li>+9988776655</li>
                        <li>helthappoinment@gmail.com</li>
                    </ul>
                </div>

            </div>

            {/* COPYRIGHT */}
            <div className='border-t mt-10 py-5 text-center text-gray-500 text-sm'>
                <p>Copyright © 2026 Healthcare - All Right Reserved.</p>
            </div>

        </div>
    )
}

export default Footer
