"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function SignUpPage() {
    const router = useRouter()
    const [form, setForm] = useState({ name: "", email: "", password: "", agree: false })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMessage, setErrorMessage] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setErrorMessage('')

        if (!form.name.trim() || !form.email.trim() || !form.password) {
            setErrorMessage('Please fill out all fields.')
            setStatus('error')
            return
        }

        if (form.password.length < 8) {
            setErrorMessage('Password must be at least 8 characters.')
            setStatus('error')
            return
        }

        if (!form.agree) {
            setErrorMessage('You must agree to the terms.')
            setStatus('error')
            return
        }

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: form.name, email: form.email, password: form.password })
            })

            const data = await res.json().catch(() => ({}))

            if (!res.ok) {
                setErrorMessage(data?.error || 'Sign up failed')
                setStatus('error')
                return
            }

            setStatus('success')
            setTimeout(() => router.push('/signin'), 900)
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : String(err))
            setStatus('error')
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-2xl font-serif font-bold mb-2 text-gray-900">Create an account</h1>
                <p className="text-gray-600 mb-6">Sign up to access exclusive features and manage your projects.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {status === 'success' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-green-50 text-green-700 rounded">Account created — redirecting to sign in...</motion.div>
                    )}
                    {status === 'error' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-red-50 text-red-700 rounded">{errorMessage}</motion.div>
                    )}

                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            value={form.name}
                            onChange={handleChange}
                            disabled={status === 'loading'}
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            disabled={status === 'loading'}
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={form.password}
                            onChange={handleChange}
                            disabled={status === 'loading'}
                            required
                            className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold"
                        />
                    </div>

                    <div className="flex items-center text-sm">
                        <input id="agree" name="agree" type="checkbox" checked={form.agree} onChange={handleChange} className="mr-2" />
                        <label htmlFor="agree" className="text-gray-600">I agree to the <a href="#" className="text-gold hover:underline">Terms of Service</a></label>
                    </div>

                    <motion.div whileTap={{ scale: 0.995 }}>
                        <Button type="submit" variant="luxury" size="lg" className="w-full" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Creating account…' : 'Create account'}
                        </Button>
                    </motion.div>

                </form>

                <p className="text-sm text-gray-600 mt-6">Already have an account? <a href="/signin" className="text-gold hover:underline">Sign in</a></p>
            </motion.div>
        </main>
    )
}
