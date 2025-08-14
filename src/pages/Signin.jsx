import React, { useState } from 'react'
import SigninWithEmail from '../feature/auth/signin/SigninWithEmail';
import SigninWithPhone from '../feature/auth/signin/SigninWithPhone';
import videoDark from '../../public/vidoe/gif-dark.mp4'
import videoLight from '../../public/vidoe/gif-light.mp4'
import { useDarkMode } from '../context/DarkModeProvider';


function Signin() {
    const [withPhone, setWithPhone] = useState(false);
    const {isDarkMode}=useDarkMode();
    return (
        <div className='grid lg:grid-cols-[1fr_1fr] grid-cols-[1fr] mx-auto max-w-md lg:max-w-screen-lg h-[60vh] items-center justify-center'>
            <div className='container flex flex-col items-center justify-center'>
                <div className='mb-4'>
                    <h1 className='font-bold text-secondary-900 text-4xl text-center'>Sign In</h1>
                    <p className='text-secondary-900 font-bold text-sm text-center mb-4'>Please enter your credentials to sign in!</p>
                </div>
                <div className='w-full relative'>
                    <div className='grid grid-cols-2 w-full mb-4'>
                        <button
                            onClick={() => setWithPhone(false)}
                            className={`btn py-2 text-sm text-secondary-400 hover:text-secondary-900 
                            ${!withPhone ? '!text-primary-800 border-b-2 border-primary-800' : ''}
                            `}
                        >
                            Email
                        </button>
                        <button
                            onClick={() => setWithPhone(true)}
                            className={`btn py-2 text-sm text-secondary-400 hover:text-secondary-900
                            ${withPhone ? '!text-primary-800 border-b-2 border-primary-800' : ''}`}
                        >
                            Phone
                        </button>
                    </div>
                    {/* <span className={`absolute  bg-primary-800 w-50 left-0 h-[.2rem] bottom-0 ${withPhone ? 'animate-movementPhone':'animate-movementEmail'}`}></span> */}
                </div>

                {
                    withPhone ? <SigninWithPhone /> : <SigninWithEmail />
                }
            </div>
            <video
                muted
                loop
                preload="auto"
                autoPlay
                playsInline
                className='lg:flex hidden h-[88vh] w-full'
            >
                <source src={isDarkMode ? videoDark: videoLight} type="video/mp4" />
            </video>
        </div>
    )
}

export default Signin
