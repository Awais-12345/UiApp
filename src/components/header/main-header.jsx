'use client'
import { useState } from 'react'
import { Logo } from './logo'
import { Navbar } from './nav-bar'
import { Switcher } from './switcher'
import { LoginSignup } from './login-signup'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import { Container } from '../reusable-container'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    return (
        <header className="fixed top-0 left-0 right-0 bg-white z-50">
            <Container>
                <nav className="max-w-[1400px] mx-auto flex items-center justify-between py-[30px] px-[18px] md:px-[9px] lg:px-[60px] xl:px-[100px] 2xl:px-[150px]">
                    {/* Logo */}
                    <div className="flex items-center space-x-2">
                        <img src="/images/img1.png" alt="logo" className="h-8 w-auto" />
                        <Logo />
                    </div>
                    {/* Desktop Navbar */}
                    <div className="hidden md:flex items-center">
                        <Navbar />
                    </div>

                    {/* Desktop Right: Switcher + Buttons */}
                    <div className="hidden md:flex space-x-5 items-center">
                        <Switcher />
                        <LoginSignup />
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gray-700 focus:outline-none"
                    >
                        {isOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </nav>
            </Container>
            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden flex flex-col items-center space-y-3 py-3 bg-white">
                    <Navbar />
                    <Switcher />
                    <LoginSignup />
                </div>
            )}
        </header >
    )
}

export { Header }
