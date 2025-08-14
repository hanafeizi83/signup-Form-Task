import React, { useEffect, useState } from 'react'
import { Icon } from '@iconify/react'
import SelectOption from './SelectOption';
import { IoIosArrowDown } from "react-icons/io";
import useOutsideClick from '../hook/useOutsideClick';

function SelectCountry({ name, options, formik, variant, placeholder, className }) {
    const [countries, setCountries] = useState(options)
    const [selectCountry, setSelectCountry] = useState(null)
    const [isOpen, setIsOpen] = useState(false);
    const [isFocus, setIsFocus] = useState(false)
    const ref = useOutsideClick(() => setIsFocus(false));

    useEffect(() => {
        if (formik.values[name]) {
            const newCountries = options.filter(country => country[variant].toString().toLowerCase().includes(formik.values[name].toString().toLowerCase()))
            setCountries(newCountries)
        } else {
            setCountries(options)
        }
    }, [formik.values[name]])

    const handleSelectCountry = (value) => {
        setSelectCountry(value)
        formik.setFieldValue(name, value[variant])
    }

    return (
        <div className={`w-full ${className} relative`}>
            <div
                onClick={() => setIsOpen((prev) => !prev)}
                className={`bg-secondary-100 px-2 -z-10 !w-full rounded-xl !h-12 outline-none flex items-center justify-between gap-2
                    ${formik.errors[name] && formik.touched[name] ? `border-2 !border-error !bg-red-100 placeholder:text-error ${isFocus && '!bg-white'}` : ''} rounded-xl !h-12 outline-none flex items-center justify-between
                    ${isFocus && 'bg-secondary-0 border-2 border-primary-800'}
                `}>
                {selectCountry && <Icon icon={`circle-flags:${selectCountry.code.toLowerCase()}`} className="text-blue-500 text-2xl" />}
                <input
                    ref={ref}
                    onFocus={() => setIsFocus(true)}
                    type='text'
                    name={name}
                    id={name}
                    {...formik.getFieldProps(name)}
                    placeholder={placeholder}
                    className={`w-full !py-1 h-full text-secondary-800 outline-none ${className}  placeholder:text-secondary-400 placeholder:font-bold placeholder:text-sm ${formik.errors[name] && formik.touched[name] ? 'placeholder:!text-error' : ''}`}
                />
                <IoIosArrowDown className='text-secondary-500 text-lg w-8' />
            </div>
            {
                isOpen && <SelectOption
                    onClose={() => setIsOpen(false)}
                    selectCountry={selectCountry}
                    handleSelectCountry={handleSelectCountry}
                    countries={countries}
                    variant={variant}
                />
            }

            {formik.errors[name] && formik.touched[name] && <p className='text-error text-sm'>{formik.errors[name]}</p>}
        </div>
    )
}

export default SelectCountry
