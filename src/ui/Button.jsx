import React from 'react'

const btnTypes = {
    primary: 'btn-primary',
    secondary: 'btn-secondary'
}

function Button({ className, type = 'submit', children, variant = 'primary', onClick, ...rest }) {
    return (
        <button
            onClick={onClick}
            type={type}
            className={`btn flex items-center justify-center ${btnTypes[variant]} ${className}`}
            {...rest}
        >
            {children}
        </button>
    )
}

export default Button
