import React from 'react'
import { useNavigate } from 'react-router-dom'

function RelatedDoctors({ docId, doctors = [], currentDoctor }) {
    const navigate = useNavigate()
    const relatedDoctors = doctors
        .filter((doctor) => doctor._id !== docId)
        .filter((doctor) => !currentDoctor || doctor.speciality === currentDoctor.speciality)
        .slice(0, 5)

    if (!relatedDoctors.length) {
        return null
    }

    return (
        <div className='text-center my-12'>
            <h1 className='text-3xl font-medium'>Related Doctors</h1>

            <p className='text-sm text-gray-600 mt-2'>Browse similar trusted specialists</p>

            <div className='w-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 pt-5 px-3 sm:px-0'>
                {relatedDoctors.map((item) => (
                    <div
                        onClick={() => {
                            navigate(`/appoinment/${item._id}`)
                            window.scrollTo(0, 0)
                        }}
                        className='border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500 bg-white'
                        key={item._id}
                    >
                        <img className='w-full h-60 object-cover bg-blue-50' src={item.image} alt={item.name}></img>
                        <div className='flex items-center gap-2 text-green-600 text-sm mt-2 ml-2'>
                            <p>Available</p>
                        </div>
                        <div className='p-4'>
                            <p className='font-medium text-gray-800'>{item.name}</p>
                            <p className='text-sm text-gray-500'>{item.speciality}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default RelatedDoctors
