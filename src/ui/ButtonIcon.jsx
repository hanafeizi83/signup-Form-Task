import React from 'react'

function ButtonIcon({ onClick, className, children, ...rest }) {
    return (
        <button
            onClick={onClick}
            {...rest}
            className={`${className} flex items-center justify-center !p-0.5 rounded-md gap-x-1
            [&>svg]:w-5 [&>svg]:h-5  [&>svg]:text-secondary-500 [&>svg]:cursor-pointer
            text-xs lg:text-sm
            transition-all duration-300 ease-out
            `}
        >
            {children}
        </button>
    )
}

export default ButtonIcon
