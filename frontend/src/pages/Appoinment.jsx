import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { VscVerifiedFilled } from "react-icons/vsc";
import RelatedDoctors from '../componets/RelatedDoctors';
import { getDoctorById, getDoctors } from '../services/doctorApi';
import { bookAppointment } from '../services/appointmentApi';

function Appoinment() {
    const { docId } = useParams()
    const [docinfo, setDocinfo] = useState(null)
    const [doctors, setDoctors] = useState([])
    const [loading, setLoading] = useState(true)

    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [timeIndex, setTimeIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')


    useEffect(() => {
        const loadDoctor = async () => {
            setLoading(true)
            const doc = await getDoctorById(docId)
            setDocinfo(doc)
            const doctorList = await getDoctors(doc?.speciality)
            setDoctors(doctorList)
            setLoading(false)
        }

        loadDoctor()
    }, [docId])

    const getAvailableSlots = async () => {
        setDocSlots([])

        let today = new Date()

        for (let i = 0; i <= 7; i++) {
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            // setting end time of the date with index
            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21, 0, 0, 0)

            // setting hours
            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = []

            while (currentDate < endTime) {

                let formattedTime = currentDate.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                })

                // add slot to array
                timeSlots.push({
                    datetime: new Date(currentDate),
                    time: formattedTime
                })
                currentDate.setMinutes(currentDate.getMinutes() + 30)
            }
            setDocSlots(prev => ([...prev, timeSlots]))

        }
    }
    useEffect(() => {
        getAvailableSlots()
    }, [docinfo])

    useEffect(() => {

    }, [docSlots])

    return (
        <>
            <div className='px-6 py-8'>
                {loading ? (
                    <p className='text-gray-600'>Loading doctor...</p>
                ) : docinfo ? (
                    <div className='flex flex-col md:flex-row gap-6'>

                        <div className='bg-[#5f6fff] rounded-xl overflow-hidden   flex items-end justify-center'>
                            <img
                                src={docinfo.image}
                                alt={docinfo.name}
                                className='w-full h-full object-cover'
                            />
                        </div>

                        <div className='flex-1 border rounded-xl p-6'>
                            <div className='flex items-center gap-2 mb-2'>
                                <h2 className='text-3xl font-semibold text-gray-800'>
                                    {docinfo.name}
                                </h2>
                                <span className='text-blue-600 text-lg'><VscVerifiedFilled /></span>
                            </div>

                            <div className='flex items-center gap-3 flex-wrap mb-4'>
                                <p className='text-gray-600'>
                                    {docinfo.degree} - {docinfo.speciality}
                                </p>
                                <span className='border rounded-full px-3 py-1 text-sm text-gray-600'>
                                    {docinfo.experience}
                                </span>
                            </div>

                            <div className='mb-3'>
                                <p className='font-semibold text-gray-800'>About</p>
                                <p className='text-gray-600 mt-2 leading-7'>
                                    {docinfo.about}
                                </p>
                            </div>

                            <p className='text-lg text-gray-700 mt-5'>
                                Appointment fee: <span className='font-semibold'>${docinfo.fees}</span>
                            </p>

                            <div className='mt-4 text-gray-600'>
                                <p>{docinfo.address?.line1}</p>
                                <p>{docinfo.address?.line2}</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <p>Doctor not found</p>
                )}
            </div>


            {docinfo && <div className='p-15 mt-4 md:ml-188px'>
                <p className='text-gray-700 font-medium'>Booking slots</p>

                <div className='mt-4 flex gap-4 items-center overflow-x-auto pb-2'>
                    {docSlots.length > 0 &&
                        docSlots.map((item, index) => (
                            <div
                                onClick={() => setSlotIndex(index)}
                                key={index}
                                className={`text-center py-4 px-4 min-w-70px rounded-full cursor-pointer border transition-all duration-300 ${index === slotIndex
                                    ? 'bg-indigo-600 text-white shadow-md'
                                    : 'border-gray-300 text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <p className='text-sm font-medium'>
                                    {item[0] && daysOfWeek[item[0].datetime.getDay()]}
                                </p>

                                <p className='text-xl font-bold mt-1'>
                                    {item[0] && item[0].datetime.getDate()}
                                </p>
                            </div>
                        ))}
                </div>

                <div className='mt-4 flex items-center gap-3 overflow-x-auto pb-2'>
                    {docSlots.length > 0 && docSlots[slotIndex] &&
                        docSlots[slotIndex].map((item, index) => (
                            <p
                                key={index}
                                onClick={() => {
                                    setTimeIndex(index)
                                    setSlotTime(item.time)
                                }}
                                className={`whitespace-nowrap min-w-90px text-center text-sm font-light px-5 py-2 rounded-full cursor-pointer border ${index === timeIndex ? 'bg-indigo-600 text-white border-indigo-600' : 'text-gray-600 border-gray-300 hover:bg-gray-100'
                                    }`}
                            >
                                {item.time.toLowerCase()}
                            </p>
                        ))}
                </div>

                <div className='my-6'>
                    <button
                        onClick={async () => {
                            try {
                                const token = localStorage.getItem("token")

                                if (!token) {
                                    alert("Please login first")
                                    return
                                }

                                const res = await bookAppointment({
                                    doctorId: docinfo._id,
                                    doctorName: docinfo.name,
                                    speciality: docinfo.speciality,
                                    appointmentDate: docSlots[slotIndex][0]?.datetime.toDateString(),
                                    appointmentTime: slotTime
                                })

                                alert(res.data.message)
                                setSlotTime('')

                            } catch (error) {
                                alert(error.response?.data?.message || "Error booking appointment")
                            }
                        }}
                        className='bg-indigo-600 text-white text-sm font-light px-14 py-3 rounded-full shadow-md hover:bg-indigo-700 transition-all duration-300'
                    >
                        Book an appointment
                    </button>
                </div>
            </div>}

            {docinfo && <RelatedDoctors docId={docId} doctors={doctors} currentDoctor={docinfo} />}
        </>
    )
}

export default Appoinment
