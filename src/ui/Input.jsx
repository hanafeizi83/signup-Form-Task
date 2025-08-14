import React from 'react'

function Input({ name, type = 'text', label, formik, className,placeholder,containerClassName }) {
    return (
        <div className={`flex flex-col gap-y-1 ${containerClassName}`}>
            <label htmlFor={name} className='label' id={name}>
                {label}
            </label>
            <input
                type={type}
                name={name}
                id={name}
                {...formik.getFieldProps(name)}
                placeholder={placeholder}
                className={`textFeiled ${formik.errors[name] && formik.touched[name] ? 'border-error bg-red-100 placeholder:text-error focus:bg-secondary-0' : ''} ${className}`}
            />
            {formik.errors[name] && formik.touched[name] && <p className='text-error text-sm'>{formik.errors[name]}</p>}
        </div>
    )
}

export default Input