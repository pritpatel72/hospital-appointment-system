import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import logo1 from '../assets/logo1.jpg'
import profile from '../assets/profile_pic.jpg'
import dropdown from '../assets/dropdown__icon.jpg'

function Navbar() {
    const navigate = useNavigate()
    const [showMenu, setShowMenu] = useState(false)
    const [token, setToken] = useState(localStorage.getItem("token"))

    return (
        <div className='relative flex items-center justify-between px-4 py-3 bg-white border-b shadow-sm md:shadow-md'>

            <img
                onClick={() => navigate('/')}
                src={logo1}
                alt="logo1"
                className="h-10 cursor-pointer"
            />

            {/* ------------Desktop Menu --------*/}
            <ul className='hidden md:flex gap-8 text-sm font-medium cursor-pointer items-center'>
                <NavLink to="/"><li className='hover:text-blue-600'>HOME</li></NavLink>
                <NavLink to="/doctors"><li className='hover:text-blue-600'>ALL DOCTORS</li></NavLink>
                <NavLink to="/about"><li className='hover:text-blue-600'>ABOUT</li></NavLink>
                <NavLink to="/contact"><li className='hover:text-blue-600'>CONTACT</li></NavLink>

                {/* 🔵 Doctor Apply Button */}
                <NavLink to="/doctor-apply">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-700 transition">
                        Doctor Apply
                    </button>
                </NavLink>
            </ul>

            {/* -------------------Right Side ---------------*/}
            <div className='flex items-center gap-3'>
                {token ? (
                    <div className='flex items-center cursor-pointer group gap-2 relative'>
                        <img src={profile} alt="profile" className="h-10 rounded-full w-9" />
                        <img src={dropdown} alt="dropdown" className="w-5 h-5" />

                        <div className='absolute top-10 right-0 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
                            <div className='bg-gray-200 border-2 px-5 py-2 rounded-sm'>
                                <button onClick={() => navigate('/my-profile')} className='hover:text-black block'>
                                    My Profile
                                </button>
                                <p onClick={() => navigate('/my-appoinment')} className='hover:text-black'>
                                    My Appoinment
                                </p>
                                <p
                                    onClick={() => {
                                        localStorage.removeItem("token")
                                        setToken(false)
                                        navigate('/login')
                                    }}
                                    className='hover:text-black'
                                >
                                    Logout
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => navigate('/login')}
                        className="hidden md:block bg-blue-500 text-white px-4 py-2 rounded-full"
                    >
                        Create Account
                    </button>
                )}

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setShowMenu(!showMenu)}
                    className='md:hidden text-2xl'
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {showMenu && (
                <div className='absolute top-16 left-0 w-full bg-white border-t shadow-md md:hidden z-30'>
                    <ul className='flex flex-col p-4 gap-4 text-sm font-medium'>
                        <NavLink to="/" onClick={() => setShowMenu(false)}>
                            <li className='hover:text-blue-600'>HOME</li>
                        </NavLink>
                        <NavLink to="/doctors" onClick={() => setShowMenu(false)}>
                            <li className='hover:text-blue-600'>ALL DOCTORS</li>
                        </NavLink>
                        <NavLink to="/about" onClick={() => setShowMenu(false)}>
                            <li className='hover:text-blue-600'>ABOUT</li>
                        </NavLink>
                        <NavLink to="/contact" onClick={() => setShowMenu(false)}>
                            <li className='hover:text-blue-600'>CONTACT</li>
                        </NavLink>

                        {/* 🔵 Mobile Doctor Apply */}
                        <NavLink to="/doctor-apply" onClick={() => setShowMenu(false)}>
                            <li className='bg-blue-600 text-white px-4 py-2 rounded-full text-center'>
                                Doctor Apply
                            </li>
                        </NavLink>

                        {!token && (
                            <button
                                onClick={() => {
                                    navigate('/login')
                                    setShowMenu(false)
                                }}
                                className="bg-blue-500 text-white px-4 py-2 rounded-full"
                            >
                                Create Account
                            </button>
                        )}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default Navbar;