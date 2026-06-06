import React from "react";
import bottomimg from "../assets/appointment_img.jpg";
import { Navigate, useNavigate } from "react-router-dom";

function Banner() {
    const Navigate=useNavigate();
    return (
        <div className="w-[90%] mx-auto h-145 my-10 bg-blue-500 rounded-xl flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-10 ">

            {/* -------left side------- */}
            <div className="text-center md:text-left md:w-1/2">
                <h1 className="text-white text-3xl md:text-5xl font-bold leading-tight">
                    Book Appointment <br />
                    With 100+ Trusted Doctors
                </h1>

                <button onClick={() => {Navigate('/login')}} className="mt-6 px-8 py-3 bg-white text-gray-700 rounded-full 
        hover:bg-blue-100 hover:text-blue-600 hover:scale-105 transition-all duration-300 ">
                    Create account
                </button>
            </div>

            {/* -------right side------- */}
            <div className="mt-8 md:mt-0 md:w-1/2 flex overflow-hidden justify-center">
                <img src={bottomimg} alt="doctor" className=" object-contain"
                />
            </div>
        </div>
    );
}

export default Banner;