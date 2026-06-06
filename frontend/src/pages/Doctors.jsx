import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { getDoctors } from '../services/doctorApi'


function Doctors() {
    const { speciality } = useParams()
    const [filterDoc, setFilterDoc] = useState([])
    const [loading, setLoading] = useState(true)
    const navigate=useNavigate()

    useEffect(() => {
        const loadDoctors = async () => {
            setLoading(true)
            const doctors = await getDoctors(speciality)
            setFilterDoc(doctors)
            setLoading(false)
        }

        loadDoctors()
    }, [speciality])

    return (
        <div className="px-6 sm:px-10 md:px-14 lg:px-20 py-10">
            <p className="text-gray-700 text-sm sm:text-base mb-6">
                Browse through the doctors specialist.
            </p>

            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
                {/* Left side category */}
                <div className="flex flex-col gap-3 w-full lg:w-56">
                    <Link to="/doctors/General physician">
                        <p
                            className={`border rounded-lg px-4 py-3 text-sm cursor-pointer transition-all ${speciality === 'General physician'
                                    ? 'bg-indigo-100 text-black'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            General physician
                        </p>
                    </Link>

                    <Link to="/doctors/Gynecologist">
                        <p
                            className={`border rounded-lg px-4 py-3 text-sm cursor-pointer transition-all ${speciality === 'Gynecologist'
                                    ? 'bg-indigo-100 text-black'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Gynecologist
                        </p>
                    </Link>

                    <Link to="/doctors/Dermatologist">
                        <p
                            className={`border rounded-lg px-4 py-3 text-sm cursor-pointer transition-all ${speciality === 'Dermatologist'
                                    ? 'bg-indigo-100 text-black'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Dermatologist
                        </p>
                    </Link>

                    <Link to="/doctors/Pediatricians">
                        <p
                            className={`border rounded-lg px-4 py-3 text-sm cursor-pointer transition-all ${speciality === 'Pediatricians'
                                    ? 'bg-indigo-100 text-black'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Pediatricians
                        </p>
                    </Link>

                    <Link to="/doctors/Neurologist">
                        <p
                            className={`border rounded-lg px-4 py-3 text-sm cursor-pointer transition-all ${speciality === 'Neurologist'
                                    ? 'bg-indigo-100 text-black'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Neurologist
                        </p>
                    </Link>

                    <Link to="/doctors/Gastroenterologist">
                        <p
                            className={`border rounded-lg px-4 py-3 text-sm cursor-pointer transition-all ${speciality === 'Gastroenterologist'
                                    ? 'bg-indigo-100 text-black'
                                    : 'bg-white text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            Gastroenterologist
                        </p>
                    </Link>
                </div>

                {/* Right side doctor cards */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                    {loading && (
                        <p className="text-gray-500 col-span-full">Loading doctors...</p>
                    )}

                    {!loading && filterDoc.length === 0 && (
                        <p className="text-gray-500 col-span-full">No doctors found.</p>
                    )}

                    {!loading && filterDoc.map((item) => (
                        <div onClick={()=>navigate(`/appoinment/${item._id}`)}
                            key={item._id}
                            className="border border-blue-100 rounded-xl overflow-hidden bg-white cursor-pointer hover:-translate-y-2 transition-all duration-500"
                        >
                            <div  className="bg-indigo-50">
                                <img
                                    src={item.image}
                                    alt="special doctor"
                                    className="w-full h-64 object-contain"
                                />
                            </div>

                            <div className="p-4">
                                <p className="text-green-500 text-sm mb-1">• Available</p>
                                <p className="text-gray-900 font-medium text-lg">
                                    {item.name}
                                </p>
                                <p className="text-gray-500 text-sm">{item.speciality}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Doctors
