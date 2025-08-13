import React, { useState } from 'react'
import SigninWithEmail from '../components/auth/SigninWithEmail';
import SigninWithPhone from '../components/auth/SigninWithPhone';

function Signin() {
    const [withPhone, setWithPhone] = useState(false);
    return (
        <div className='grid lg:grid-cols-[1fr_35rem] grid-cols-[1fr] mx-auto max-w-md lg:max-w-screen-lg h-screen items-center justify-center'>
            <div className='container flex flex-col items-center justify-center'>
                <div className='mb-4'>
                    <h1 className='font-bold text-secondary-900 text-4xl text-center'>Sign In</h1>
                    <p className='text-secondary-900 font-bold text-sm text-center mb-4'>Please enter your credentials to sign in!</p>
                </div>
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
                {
                    withPhone ? <SigninWithPhone /> : <SigninWithEmail />
                }
            </div>
        </div>
    )
}

export default Signin
