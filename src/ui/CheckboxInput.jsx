import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSquare, faCheckSquare } from '@fortawesome/free-solid-svg-icons';

function CheckboxInput({ formik, name, label, containerClassName }) {
    return (
        <div className={`flex flex-col cursor-pointer ${containerClassName}`}>
            <div>
                <input
                    type="checkbox"
                    id={name}
                    className="absolute h-0 w-0 opacity-0"
                    name={name}
                    checked={formik.values[name]}
                    onChange={formik.handleChange}
                />
                <label htmlFor={name} className="flex gap-2 items-center cursor-pointer">
                    {formik.values[name] ? (
                        <FontAwesomeIcon icon={faCheckSquare} className={`text-lg rounded-md text-secondary-300 ${formik.values[name] ? '!text-primary-800' : ''}`} />
                    ) : (
                        <FontAwesomeIcon icon={faSquare} className={`text-lg rounded-md text-secondary-300 ${formik.values[name] ? '!text-primary-800' : ''}`} />
                    )}
                    <span className="text-primary-700 hover:underline text-sm">
                        {label}
                    </span>
                </label>
            </div>
            {formik.errors[name] && formik.touched[name] && <p className='text-error text-sm'>{formik.errors[name]}</p>}
        </div>
    )
}

export default CheckboxInput
