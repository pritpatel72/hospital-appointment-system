import React, { useEffect, useState } from 'react'
import { GoDotFill } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import { getDoctors } from '../services/doctorApi';

function TopDoctors() {
    const Navigate=useNavigate();
    const [doctors, setDoctors] = useState([])

    useEffect(() => {
        const loadDoctors = async () => {
            const doctorList = await getDoctors()
            setDoctors(doctorList)
        }

        loadDoctors()
    }, [])

    return (
        <div className='flex flex-col items-center justify-center gap-4 my-16'>
            <h1 className='text-3xl font-medium'>Top Doctors</h1>

            <p className=' text-cente text-sm'>Simple browse through our extensive list of trusted doctors</p>

            <div className='w-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 pt-5 px-3 sm:px-0'>
                {doctors.slice(0, 10).map((item) => (
                    <div className='border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500 bg-white' key={item._id}>
                        <img onClick={()=>{Navigate(`./appoinment/${item._id}`)}} className='w-full h-60 object-cover bg-blue-50' src={item.image} alt=''></img>
                        <div className='flex items-center gap-2 text-green-600 text-sm mt-2 ml-2'>
                            <GoDotFill />
                            <p>Available</p>
                        </div>
                        <div className='p-4'>
                            <p className='font-medium text-gray-800'>{item.name}</p>
                            <p className='text-sm text-gray-500'>{item.speciality}</p>
                        </div>
                    </div>
                ))
                }
            </div>

            <button onClick={() => {Navigate('/doctors')}} className='mt-10 px-8 py-2 bg-blue-200  rounded-full hover:-translate-y-1 hover:text-blue-950  transition-all duration-200'>
                more
            </button>

        </div>
    )
}

export default TopDoctors
