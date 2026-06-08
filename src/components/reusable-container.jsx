import React from 'react'

const Container = ({ children }) => {
    return (
        <div className="max-w-[1700px] mx-auto">
            {children}
        </div>
    )
}

export { Container }