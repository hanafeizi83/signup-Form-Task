import { Icon } from '@iconify/react'
import React from 'react'
import { TiTick } from 'react-icons/ti'
import useOutsideClick from '../hook/useOutsideClick'

function SelectOption({ countries, variant, selectCountry, handleSelectCountry, onClose }) {
    const ref = useOutsideClick(onClose);
    return (
        <div ref={ref} className='absolute w-full z-50 space-y-2 mt-2 p-2 border-2 border-secondary-200 shadow-md shadow-secondary-200  bg-secondary-0 rounded-xl max-h-[20rem] overflow-auto'>
            {
                countries.map(country => (
                    <button
                        key={country.code}
                        onClick={(e) => {
                            handleSelectCountry(country);
                            e.preventDefault();
                            onClose()
                        }}
                        className={`btn option ${country.code == selectCountry?.code ? 'text-primary-900 bg-primary-100' : ''}`}>
                        <div className='flex items-center space-x-2'>
                            <Icon icon={`circle-flags:${country.code.toLowerCase()}`} className="text-blue-500 text-2xl" />
                            <span>{variant == 'phone' && '+'}{country[variant]}</span>
                        </div>
                        {country.code == selectCountry?.code && <TiTick />}
                    </button>
                ))
            }
        </div>
    )
}

export default SelectOption
