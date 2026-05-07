import React, { useState } from 'react'
import profile from '../assets/profile_pic.jpg'

function Profile() {
    const [isEdit, setIsEdit] = useState(false)

    const [userData, setUserData] = useState({
        name: 'Prit Patel',
        email: 'pritpatel@gmail.com',
        phone: '+91 9988776655',
        address1: '57th Cross, Richmond',
        address2: 'Circle, Church Road, Valsad',
        gender: 'Male',
        birthday: '2004-12-07',
    })

    return (
        <div className='max-w-4xl mx-auto p-6 text-gray-700'>
            <div className='flex flex-col sm:flex-row gap-8'>
                <div className='relative'>
                    <img
                        src={profile}
                        alt='profile'
                        className='w-40 h-40 object-cover rounded-xl bg-indigo-100'
                    />
                </div>

                <div className='flex-1'>
                    {isEdit ? (
                        <input
                            type='text'
                            value={userData.name}
                            onChange={(e) =>
                                setUserData((prev) => ({ ...prev, name: e.target.value }))
                            }
                            className='text-3xl font-semibold border-b-2 border-gray-300 outline-none mb-4 w-full'
                        />
                    ) : (
                        <p className='text-3xl font-semibold text-gray-800 border-b pb-3'>
                            {userData.name}
                        </p>
                    )}

                    <div className='mt-6'>
                        <p className='text-sm underline text-gray-500 mb-4'>
                            CONTACT INFORMATION
                        </p>

                        <div className='grid gap-4 text-sm'>
                            <div className='grid grid-cols-[100px_1fr] items-start gap-4'>
                                <p className='font-medium'>Email id:</p>
                                {isEdit ? (
                                    <input
                                        type='email'
                                        value={userData.email}
                                        onChange={(e) =>
                                            setUserData((prev) => ({ ...prev, email: e.target.value }))
                                        }
                                        className='border rounded px-3 py-2 outline-none'
                                    />
                                ) : (
                                    <p className='text-blue-500'>{userData.email}</p>
                                )}
                            </div>

                            <div className='grid grid-cols-[100px_1fr] items-start gap-4'>
                                <p className='font-medium'>Phone:</p>
                                {isEdit ? (
                                    <input
                                        type='text'
                                        value={userData.phone}
                                        onChange={(e) =>
                                            setUserData((prev) => ({ ...prev, phone: e.target.value }))
                                        }
                                        className='border rounded px-3 py-2 outline-none'
                                    />
                                ) : (
                                    <p className='text-blue-500'>{userData.phone}</p>
                                )}
                            </div>

                            <div className='grid grid-cols-[100px_1fr] items-start gap-4'>
                                <p className='font-medium'>Address:</p>
                                {isEdit ? (
                                    <div className='flex flex-col gap-2'>
                                        <input
                                            type='text'
                                            value={userData.address1}
                                            onChange={(e) =>
                                                setUserData((prev) => ({ ...prev, address1: e.target.value }))
                                            }
                                            className='border rounded px-3 py-2 outline-none'
                                        />
                                        <input
                                            type='text'
                                            value={userData.address2}
                                            onChange={(e) =>
                                                setUserData((prev) => ({ ...prev, address2: e.target.value }))
                                            }
                                            className='border rounded px-3 py-2 outline-none'
                                        />
                                    </div>
                                ) : (
                                    <div>
                                        <p>{userData.address1}</p>
                                        <p>{userData.address2}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='mt-8'>
                        <p className='text-sm underline text-gray-500 mb-4'>
                            BASIC INFORMATION
                        </p>

                        <div className='grid gap-4 text-sm'>
                            <div className='grid grid-cols-[100px_1fr] items-center gap-4'>
                                <p className='font-medium'>Gender:</p>
                                {isEdit ? (
                                    <select
                                        value={userData.gender}
                                        onChange={(e) =>
                                            setUserData((prev) => ({ ...prev, gender: e.target.value }))
                                        }
                                        className='border rounded px-3 py-2 outline-none w-fit'
                                    >
                                        <option value='Male'>Male</option>
                                        <option value='Female'>Female</option>
                                    </select>
                                ) : (
                                    <p>{userData.gender}</p>
                                )}
                            </div>

                            <div className='grid grid-cols-[100px_1fr] items-center gap-4'>
                                <p className='font-medium'>Birthday:</p>
                                {isEdit ? (
                                    <input
                                        type='date'
                                        value={userData.birthday}
                                        onChange={(e) =>
                                            setUserData((prev) => ({ ...prev, birthday: e.target.value }))
                                        }
                                        className='border rounded px-3 py-2 outline-none w-fit'
                                    />
                                ) : (
                                    <p>{userData.birthday}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className='mt-10 flex gap-4'>
                        {isEdit ? (
                            <button
                                onClick={() => setIsEdit(false)}
                                className='border border-indigo-400 text-indigo-500 px-6 py-2 rounded-full hover:bg-indigo-500 hover:text-white transition-all'
                            >
                                Save information
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsEdit(true)}
                                className='border border-indigo-400 text-indigo-500 px-10 py-2 rounded-full hover:bg-indigo-500 hover:text-white transition-all'
                            >
                                Edit
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile