"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function ConsultationPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        service: "Interior Design",
        date: "",
        message: ""
    })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMessage, setErrorMessage] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setForm(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setErrorMessage('')

        // Basic client-side validation
        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            setErrorMessage('Please fill out name, email and message.')
            setStatus('error')
            return
        }

        try {
            const res = await fetch('/api/consultation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            })

            const data = await res.json().catch(() => ({}))

            if (!res.ok) {
                setErrorMessage(data?.error || 'Submission failed')
                setStatus('error')
                return
            }

            setStatus('success')
            setForm({ name: "", email: "", phone: "", service: "Interior Design", date: "", message: "" })
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : String(err))
            setStatus('error')
        }
    }

    return (
        <main className="min-h-screen bg-gray-50 py-12 px-4">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto bg-white rounded-lg shadow p-8">
                <h1 className="text-2xl font-serif font-bold mb-2">Request a Consultation</h1>
                <p className="text-gray-600 mb-6">Tell us about your project and preferred times. We will contact you to schedule a consultation.</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {status === 'success' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-green-50 text-green-700 rounded">Thanks! Your request has been received. We will contact you shortly.</motion.div>
                    )}
                    {status === 'error' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3 bg-red-50 text-red-700 rounded">{errorMessage}</motion.div>
                    )}

                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
                        <input id="name" name="name" value={form.name} onChange={handleChange} disabled={status === 'loading'} required className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} disabled={status === 'loading'} required className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold" />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone (optional)</label>
                            <input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} disabled={status === 'loading'} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">Service</label>
                            <select id="service" name="service" value={form.service} onChange={handleChange} disabled={status === 'loading'} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold">
                                <option>Interior Design</option>
                                <option>Commercial Project</option>
                                <option>Remodeling</option>
                                <option>Consultation Only</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Preferred date (optional)</label>
                            <input id="date" name="date" type="date" value={form.date} onChange={handleChange} disabled={status === 'loading'} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold" />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} disabled={status === 'loading'} required className="w-full px-4 py-2 border border-gray-200 rounded-md focus:ring-gold focus:border-gold"></textarea>
                    </div>

                    <motion.div whileTap={{ scale: 0.995 }}>
                        <Button type="submit" variant="luxury" size="lg" className="w-full" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Sending…' : 'Request Consultation'}
                        </Button>
                    </motion.div>
                </form>
            </motion.div>
        </main>
    )
}
