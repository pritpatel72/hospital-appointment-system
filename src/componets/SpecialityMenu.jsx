import React from 'react'
import { Link } from 'react-router-dom'
import { specialityData } from '../assets/speciality'

function SpecialityMenu() {
    return (
        <div id='speciality'>
            <h1 className='flex justify-center text-3xl md:text-4xl lg:text-5xl  font-semibold  mt-15 mb-4'>Find by Speciality</h1>
            <p className='flex justify-center text-center mb-10'>Simply browse through our extensive list of trusted doctors,schedule <br />      your appoinmnent hassle-free</p>

            <div className='flex flex-wrap justify-center gap-6 items-center'>
                {
                    specialityData.map((item, index) => (
                        <Link key={index} to={`/doctors/${item.speciality}`}>
                            <img src={item.image} alt='special doctor' className='mx-auto hover:-translate-y-2 transition-all duration:500'  />
                            <p className='text-center'>{item.speciality}</p>
                        </Link>
                    ))

                }
            </div>
        </div>
    )
}

export default SpecialityMenu
