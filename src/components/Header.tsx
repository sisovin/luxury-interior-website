"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, User, LogOut, Settings, LayoutDashboard } from "lucide-react"
import Link from "next/link"

type User = {
    id: number
    email: string
    role: string
    name: string
}

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [user, setUser] = useState<User | null>(null)
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)
    const dropdownRef = useRef<HTMLDivElement>(null)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen)
    }

    // Check authentication status on component mount
    useEffect(() => {
        checkAuth()
    }, [])

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const checkAuth = async () => {
        try {
            const res = await fetch('/api/auth/me')
            if (res.ok) {
                const data = await res.json()
                setUser(data.user)
            }
        } catch (error) {
            console.error('Auth check failed:', error)
        }
    }

    const handleSignOut = async () => {
        try {
            await fetch('/api/auth/signout', { method: 'POST' })
            setUser(null)
            setIsDropdownOpen(false)
            location.href = '/'
        } catch (error) {
            console.error('Sign out failed:', error)
        }
    }

    const getDashboardLink = () => {
        return user?.role === 'admin' ? '/admin' : '/dashboard'
    }

    return (
        <header className="fixed top-0 w-full bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="text-2xl font-serif font-bold text-gray-800">LUXE<span className="text-gold">INTERIORS</span></div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex space-x-8">
                    <Link href="/" className="text-gray-700 hover:text-gold transition-colors">Home</Link>
                    <Link href="/about" className="text-gray-700 hover:text-gold transition-colors">About</Link>
                    <Link href="/services" className="text-gray-700 hover:text-gold transition-colors">Services</Link>
                    <Link href="/projects" className="text-gray-700 hover:text-gold transition-colors">Projects</Link>
                    <Link href="/contact" className="text-gray-700 hover:text-gold transition-colors">Contact</Link>
                </nav>



                {/* Sign in / Sign up (desktop) */}
                <div className="hidden md:flex items-center gap-2">
                    <Button
                        onClick={() => location.href = '/consultation'}
                        variant="luxury"
                        className="hidden md:block"
                    >
                        Consultation
                    </Button>

                    {user ? (
                        // User is signed in - show avatar and dropdown
                        <div className="relative" ref={dropdownRef}>
                            <button
                                onClick={toggleDropdown}
                                className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 transition-colors"
                            >
                                <div className="w-8 h-8 bg-gold text-white rounded-full flex items-center justify-center font-medium">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-gray-700 font-medium">{user.name}</span>
                            </button>

                            {isDropdownOpen && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 py-1 z-50">
                                    <div className="px-4 py-2 border-b border-gray-100">
                                        <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>

                                    <Link
                                        href={getDashboardLink()}
                                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        onClick={() => setIsDropdownOpen(false)}
                                    >
                                        <LayoutDashboard size={16} />
                                        {user.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
                                    </Link>

                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                        onClick={() => setIsDropdownOpen(false)}
                                    >
                                        <Settings size={16} />
                                        Settings
                                    </Link>

                                    <button
                                        onClick={handleSignOut}
                                        className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                                    >
                                        <LogOut size={16} />
                                        Sign Out
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        // User is not signed in - show sign in/up buttons
                        <>
                            <Button onClick={() => location.href = '/signin'} variant="outline" className="md:inline-flex">
                                Sign in
                            </Button>
                            <Button onClick={() => location.href = '/signup'} variant="ghost" className="md:inline-flex bg-gray-900/5 hover:bg-gray-900/10">
                                Sign up
                            </Button>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <Button className="md:hidden" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </Button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <nav className="container mx-auto px-4 py-4 flex flex-col space-y-4">
                        <Link href="/" className="text-gray-700 hover:text-gold transition-colors py-2">Home</Link>
                        <Link href="/about" className="text-gray-700 hover:text-gold transition-colors py-2">About</Link>
                        <Link href="/services" className="text-gray-700 hover:text-gold transition-colors py-2">Services</Link>
                        <Link href="/projects" className="text-gray-700 hover:text-gold transition-colors py-2">Projects</Link>
                        <Link href="/contact" className="text-gray-700 hover:text-gold transition-colors py-2">Contact</Link>

                        {user ? (
                            // User is signed in - show user info and actions
                            <div className="border-t border-gray-100 pt-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 bg-gold text-white rounded-full flex items-center justify-center font-medium">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900">{user.name}</p>
                                        <p className="text-sm text-gray-500">{user.email}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <Button
                                        onClick={() => location.href = '/consultation'}
                                        variant="luxury"
                                        className="w-full">
                                        Consultation
                                    </Button>

                                    <Link
                                        href={getDashboardLink()}
                                        className="w-full text-center px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:text-gold"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {user.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
                                    </Link>

                                    <button
                                        onClick={handleSignOut}
                                        className="w-full text-center px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:text-gold"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // User is not signed in - show sign in/up buttons
                            <div className="flex gap-3 mt-2">
                                <Button
                                    onClick={() => location.href = '/consultation'}
                                    variant="luxury"
                                    className="mt-4">
                                    Consultation
                                </Button>
                                <Link href="/signin" className="flex-1 text-center px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:text-gold">Sign in</Link>
                                <Link href="/signup" className="flex-1 text-center px-4 py-2 border border-gray-200 rounded-md text-gray-700 hover:text-gold">Sign up</Link>
                            </div>
                        )}
                    </nav>
                </div>
            )}
        </header>
    )
}