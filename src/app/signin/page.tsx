"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function SignInPage() {
    const router = useRouter()
    const [form, setForm] = useState({ email: "", password: "", remember: false })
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

        try {
            const res = await fetch('/api/auth/signin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: form.email, password: form.password, remember: form.remember })
            })

            const data = await res.json().catch(() => ({}))

            if (!res.ok) {
                setErrorMessage(data?.error || 'Sign in failed')
                setStatus('error')
                return
            }

            setStatus('success')
            // Redirect based on user role
            const redirectUrl = data.user?.role === 'admin' ? '/admin' : '/dashboard'
            setTimeout(() => router.push(redirectUrl), 700)
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : String(err))
            setStatus('error')
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-2xl font-serif font-bold mb-2 text-gray-900">Sign in</h1>
                <p className="text-gray-600 mb-6">Enter your account details to continue.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {status === 'success' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-green-50 text-green-700 rounded">Signed in — redirecting...</motion.div>
                    )}
                    {status === 'error' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-red-50 text-red-700 rounded">{errorMessage}</motion.div>
                    )}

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

                    <div className="flex items-center justify-between">
                        <label className="flex items-center text-sm text-gray-600">
                            <input name="remember" type="checkbox" checked={form.remember} onChange={handleChange} className="mr-2" /> Remember me
                        </label>
                        <a href="#" className="text-sm text-gold hover:underline">Forgot password?</a>
                    </div>

                    <motion.div whileTap={{ scale: 0.995 }}>
                        <Button type="submit" variant="luxury" size="lg" className="w-full" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Signing in…' : 'Sign in'}
                        </Button>
                    </motion.div>

                    <div className="text-center text-sm text-gray-600">or continue with</div>

                    <div className="flex gap-3">
                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" className="flex-1 px-4 py-2 border border-gray-200 rounded-md bg-white">
                            Google
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" className="flex-1 px-4 py-2 border border-gray-200 rounded-md bg-white">
                            GitHub
                        </motion.button>
                    </div>

                </form>

                <p className="text-sm text-gray-600 mt-6">Don’t have an account? <a href="/signup" className="text-gold hover:underline">Sign up</a></p>
            </motion.div>
        </main>
    )
}
