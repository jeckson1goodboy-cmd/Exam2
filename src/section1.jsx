import React from 'react'
import { BiSearchAlt2, BiCalendar } from 'react-icons/bi'
import { CiLocationOn } from 'react-icons/ci'
import { LuUsers } from 'react-icons/lu'
import { FiHelpCircle } from 'react-icons/fi'

import googlePlay from './assets/8619e277fe55e59dd45633c908779ad11546574d.png'
import appStore from './assets/dba3e8a87fcd04f635b9a4b48ae46914e8573cf9.png'
import back from './assets/0b73245cb21e4b18084fb81ddcb3ad4fb00878e3.png'

const HeroSection = () => {
    return (
        <div className="w-[96%] m-auto my-6 rounded-3xl overflow-hidden relative min-h-[750px] lg:min-h-[580px] flex items-center bg-sky-200">
            <img
                src={back}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sky-400/30 via-transparent to-transparent hidden lg:block" />

            <div className="relative z-10 w-[90%] m-auto flex flex-col lg:flex-row justify-between items-center gap-12 py-12 lg:py-0">

                <div className="flex flex-col items-start max-w-xl text-left">
                    <button className="bg-[#FEFA17] text-black font-bold rounded-full px-5 py-2.5 text-xs md:text-sm tracking-wide shadow-sm mb-6">
                        Luxury Travel Redefined
                    </button>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-black leading-tight mb-4 tracking-tight">
                        Your Passport to <br /> Global Glamour
                    </h1>

                    <div className="space-y-1 text-gray-900 text-sm md:text-base font-medium mb-10 opacity-80">
                        <p>Personalized Travel Experiences</p>
                        <p>Expert Destination Knowledge</p>
                        <p>Exceptional Customer Service</p>
                    </div>

                    <div className="flex flex-wrap gap-3 items-center">
                        <img src={googlePlay} alt="Google Play" className="h-11 object-contain cursor-pointer" />
                        <img src={appStore} alt="App Store" className="h-11 object-contain cursor-pointer" />
                    </div>

                    <div className="flex gap-1.5 mt-10">
                        <span className="w-4 h-1.5 bg-black rounded-full" />
                        <span className="w-1.5 h-1.5 bg-white rounded-full opacity-60" />
                        <span className="w-1.5 h-1.5 bg-white rounded-full opacity-60" />
                    </div>
                </div>

                <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 lg:p-8 w-full max-w-[540px] shadow-xl border border-white/20">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-4 mb-5">
                        {['Tours', 'Hotels', 'Tickets', 'Rental', 'Activities'].map((tab, idx) => (
                            <button
                                key={tab}
                                className={`text-sm font-semibold px-4 py-2 rounded-full transition-colors ${idx === 0 ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-100 hover:text-black'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    <div className="bg-[#F2F4F6] rounded-xl border border-[#E4E6E8] p-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                        <div className="flex flex-col gap-1 border-b sm:border-b-0 sm:border-r border-gray-200/80 pb-3 sm:pb-0 sm:pr-4">
                            <span className="text-xs text-gray-400 font-medium">Location</span>
                            <div className="flex items-center justify-between text-sm font-bold text-black cursor-pointer">
                                <span className="flex items-center gap-1.5">
                                    <CiLocationOn className="text-base text-gray-500" /> New York, USA
                                </span>
                                <span className="text-[10px] text-gray-500">▼</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1 pb-3 sm:pb-0">
                            <span className="text-xs text-gray-400 font-medium">Check In</span>
                            <div className="flex items-center justify-between text-sm font-bold text-black cursor-pointer">
                                <span className="flex items-center gap-1.5">
                                    <BiCalendar className="text-base text-gray-500" /> 02 January 2024
                                </span>
                                <span className="text-[10px] text-gray-500">▼</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1 border-t border-gray-200/80 pt-3 sm:border-r sm:pr-4">
                            <span className="text-xs text-gray-400 font-medium">Check Out</span>
                            <div className="flex items-center justify-between text-sm font-bold text-black cursor-pointer">
                                <span className="flex items-center gap-1.5">
                                    <BiCalendar className="text-base text-gray-500" /> 02 January 2024
                                </span>
                                <span className="text-[10px] text-gray-500">▼</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-1 border-t border-gray-200/80 pt-3">
                            <span className="text-xs text-gray-400 font-medium">Guest</span>
                            <div className="flex items-center justify-between text-sm font-bold text-black cursor-pointer">
                                <span className="flex items-center gap-1.5">
                                    <LuUsers className="text-base text-gray-500" /> 2 adults, 2 children
                                </span>
                                <span className="text-[10px] text-gray-500">▼</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-6 gap-4">
                        <button className="flex items-center justify-center gap-2 bg-black hover:bg-gray-800 text-white font-bold px-7 py-3 rounded-full text-sm transition-colors shadow-md">
                            <BiSearchAlt2 className="text-base" /> Search
                        </button>
                        <span className="flex items-center gap-1.5 text-xs text-gray-500 font-medium cursor-pointer hover:text-black transition-colors">
                            <FiHelpCircle className="text-sm" /> Need some help?
                        </span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default HeroSection