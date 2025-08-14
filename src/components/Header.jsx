import React from 'react'
import { Icon } from '@iconify/react'
import { PiSunDuotone } from "react-icons/pi";
import { PiMoonDuotone } from "react-icons/pi";
import Button from './../ui/Button'
import { useDarkMode } from '../context/DarkModeProvider';


function Header() {
    const { isDarkMode, ToggleDarkMode } = useDarkMode();
    return (
        <div className='w-full '>
            <div className='container lg:mx-0 mx-auto flex items-center justify-between py-2'>
                <div className='flex items-center gap-x-4'>
                    <Icon icon={`circle-flags:ir`} className="text-blue-500 text-3xl" />
                    <Button
                        onClick={ToggleDarkMode}
                        variant='secondary'
                    >
                        {isDarkMode ?
                            <PiSunDuotone className='w-7 h-7 text-secondary-500' />
                        :
                        <PiMoonDuotone className='w-7 h-7 text-secondary-500' />}
                    </Button>

                </div>
                <div className='flex lg:hidden'>
                    {
                        isDarkMode ?
                            <img src="./images/logo-dark.png" alt="" className='h-8' />
                            : <img src="./images/logo-light.png" alt="" className='h-8' />
                    }
                </div>
            </div>
        </div>
    )
}

export default Header
