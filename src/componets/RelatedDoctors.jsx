import React, { useEffect, useState } from 'react'
import { AllDoctors } from '../assets/AllDoctor'
import { useNavigate } from 'react-router-dom'

function RelatedDoctors( docId) {
    const [relDoc, setRelDoc] = useState([{AllDoctors}])
    const navigate=useNavigate()
    useEffect(() => {
        if (AllDoctors.length <= 0 && speciality) {
            const doctorsData = AllDoctors.filter((doc) => doc.speciality === speciality && doc._id == docId)
        }
    }, [ docId, AllDoctors])
    return (
        <div className='text-center'>
            <h1 className='text-3xl font-medium'>Top Doctors</h1>

            <p className=' text-cente text-sm'>Simple browse through our extensive list of trusted doctors</p>

            <div className='w-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 pt-5 px-3 sm:px-0'>
                {AllDoctors.slice(0, 5).map((item, index) => (
                    <div onClick={() => { navigate(`/appoinment/${item._id}`);window.scrollTo(0, 0) }} className='border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500 bg-white' key={index}>
                        <img className='w-full h-60 object-cover bg-blue-50' src={item.image} alt=''></img>
                        <div className='flex items-center gap-2 text-green-600 text-sm mt-2 ml-2'>
                            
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

        </div>
    )
}

export default RelatedDoctors
