import React, { useState } from 'react'
import logo from './assets/Link (7).png'
import logo2 from './assets/Background (2).png'
import logo3 from './assets/light.svg fill.png'
import DropDown from './DropDawn'
import { Button } from '@mui/material';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [menus] = useState([
        { menu: 'Home' },
        { menu: 'Tours' },
        { menu: 'Destinations' },
        { menu: 'Activities' },
        { menu: 'Hotel' },
        { menu: 'Rental' },
        { menu: 'Tickets' },
        { menu: 'Pages' },
        { menu: 'Blog' }
    ]);

    return (
        <>
            <header className='flex items-center justify-between lg:justify-around px-4 sm:px-6 py-4 bg-white shadow-sm relative z-40'>
                <div className='flex items-center gap-3'>
                    <img src={logo} alt="Travila logo" className='h-10 w-35' />
                </div>

                <div className='hidden lg:flex items-center gap-3 text-sm text-gray-700'>
                    {menus.map((menu) => (
                        <DropDown key={menu.menu} title={menu.menu} text1='Menu' text2='Menus' />
                    ))}
                    <span className='text-gray-700 hover:text-black cursor-pointer text-[18px]'>Contact</span>
                </div>

                <div className='flex items-center gap-2 sm:gap-3'>
                    <div className='hidden sm:flex items-center gap-2'>
                        <DropDown title='EN' text1='RU' text2='TJ' />
                        <DropDown title='USD' text1='RUB' text2='TJS' />
                    </div>
                    
                    <Button sx={{ height: '45px', minWidth: '45px', bgcolor: '#F2F4F6', borderRadius: '25px', p: 0 }}>
                        <img src={logo3} alt="" />
                    </Button>
                    
                    <Button sx={{ border: '2px solid #F2F4F6', height: '43px', width: '90px', borderRadius: '20px', color: 'black', fontWeight: '700', display: { xs: 'none', sm: 'inline-flex' } }}>
                        Signin
                    </Button>

                    <button 
                        onClick={() => setIsOpen(true)}
                        className='flex h-11 w-11 items-center justify-center rounded-xl bg-[#FEFA17] hover:bg-[#e6e115] transition-colors'
                    >
                        <img src={logo2} alt="menu icon" className='h-[70%] w-[70%]' />
                    </button>
                </div>
            </header>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div 
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="relative w-full max-w-xs bg-white h-full p-6 shadow-2xl flex flex-col overflow-y-auto animate-fade-in-right">
                        <div className="flex items-center justify-between mb-8">
                            <img src={logo} alt="Travila logo" className='h-8 w-auto' />
                            <button 
                                onClick={() => setIsOpen(false)}
                                className="w-8 h-8 rounded-full bg-[#f1f5f9] flex items-center justify-center text-black font-bold hover:bg-gray-200"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="flex flex-col gap-1 mb-6">
                            {menus.map((menu) => (
                                <div key={menu.menu} className="border-b border-[#f1f5f9] py-1">
                                    <DropDown title={menu.menu} text1='Menu' text2='Menus' />
                                </div>
                            ))}
                            <span className='text-gray-700 hover:text-black cursor-pointer text-[16px] py-3 px-4 font-medium'>
                                Contact
                            </span>
                        </div>

                        <div className="mt-auto pt-6 border-t border-[#e2e8f0] space-y-4">
                            <div className="flex gap-4">
                                <DropDown title='EN' text1='RU' text2='TJ' />
                                <DropDown title='USD' text1='RUB' text2='TJS' />
                            </div>
                            <Button sx={{ border: '2px solid #F2F4F6', height: '45px', width: '100%', borderRadius: '20px', color: 'black', fontWeight: '700' }}>
                                Signin
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}