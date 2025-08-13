import React, { useState } from 'react'
import { FaRegEyeSlash } from 'react-icons/fa6'
import { IoEyeOutline } from 'react-icons/io5'
import useOutsideClick from '../hook/useOutsideClick';

function PasswordInput({ name, className, placeholder, label, formik }) {
    const [isShowPass, setIsShowPass] = useState(false);
    const [isFocus, setIsFocus] = useState(false)
    const ref = useOutsideClick(() => setIsFocus(false));
    return (
        <div className='col-span-12'>
            <label htmlFor={name} className='text-sm text-secondary-500 font-bold'>
                {label}
            </label>
            <div className={`bg-secondary-100 px-4 !w-full
                 ${formik.errors[name] && formik.touched[name] ? `border-2 !border-error !bg-red-100 placeholder:text-error ${isFocus && '!bg-white'}` : ''} rounded-xl !h-12 outline-none flex items-center justify-between
                 ${isFocus && 'bg-white border-2 border-primary-800'}`}
            >
                <input
                    ref={ref}
                    type={isShowPass ? 'text' : 'password'}
                    name={name}
                    placeholder={placeholder}
                    {...formik.getFieldProps(name)}
                    onFocus={() => setIsFocus(true)}
                    className={`w-full !py-1 h-full outline-none ${className}  placeholder:text-secondary-400 placeholder:font-bold placeholder:text-sm ${formik.errors[name] && formik.touched[name] ? 'placeholder:!text-error' : ''}`}
                />
                <button onClick={() => setIsShowPass((prev) => !prev)}>
                    {
                        isShowPass ?
                            <IoEyeOutline className='text-secondary-500 w-5 h-5 cursor-pointer' />
                            :
                            <FaRegEyeSlash className='text-secondary-500 w-5 h-5 cursor-pointer' />
                    }
                </button>
            </div>
            {formik.errors[name] && formik.touched[name] && <p className='text-error text-sm'>{formik.errors[name]}</p>}
        </div>
    )
}

export default PasswordInput
