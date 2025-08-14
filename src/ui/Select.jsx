import React from 'react'
import { JurisdictionItems } from '../data/JurisdictionItemData'

function Select({ name, label, formik, className, placeholder, containerClassName }) {
    return (
        <div className={`flex flex-col gap-y-1 ${containerClassName}`}>
            <label htmlFor={name} className='label'>
                {label}
            </label>
            <select
                name={name}
                id={name}
                {...formik.getFieldProps(name)}
                placeholder={placeholder}
                className={`textFeiled appearance-none text-secondary-800 ${formik.errors[name] && formik.touched[name] ? 'border-2 !border-error bg-red-100 placeholder:text-error focus:bg-white' : ''} ${className}`}
            >
                <option
                    value="" selected disabled>select Jurisdiction</option>
                {
                    JurisdictionItems.map(jurisdication => (
                        <option className='text-secondary-500 hover:bg-secondary-0 hover:text-secondary-900' value={jurisdication.value} key={jurisdication.id}>{jurisdication.label}</option>
                    ))
                }
            </select>

            {formik.errors[name] && formik.touched[name] && <p className='text-error text-sm'>{formik.errors[name]}</p>}
        </div>
    )
}

export default Select
