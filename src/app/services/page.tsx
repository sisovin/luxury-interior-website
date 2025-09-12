"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

const services = [
    {
        id: 'interior-residential',
        title: 'Residential Design',
        description: 'Full-service residential design from concept through installation — tailored to how you live.',
        image: '/images/service/service-cate-1.jpeg'
    },
    {
        id: 'commercial',
        title: 'Commercial & Hospitality',
        description: 'Brand-aligned spaces that balance aesthetics, function and operational needs.',
        image: '/images/service/service-cate-2.jpg'
    },
    {
        id: 'project-management',
        title: 'Project Management',
        description: 'End-to-end management: scheduling, procurement and on-site supervision.',
        image: '/images/service/service-cate-3.jpg'
    },
    {
        id: 'consultation',
        title: 'Consultation & Styling',
        description: 'One-off consultations, styling and procurement services for smaller projects.',
        image: '/images/service/service-cate-4.jpg'
    }
]

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero */}
            <section className="relative py-20">
                <div className="container mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Services</h1>
                        <p className="max-w-3xl mx-auto text-lg text-gray-700 mb-8">We provide thoughtful interior design solutions for residential and commercial clients — combining craftsmanship, careful sourcing and clear project management.</p>
                        <div className="flex justify-center gap-3">
                            <Button variant="luxury" size="lg" onClick={() => (location.href = '/consultation')}>Request Consultation</Button>
                            <Button variant="outline" size="lg" onClick={() => (location.href = '/projects')}>View Projects</Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((s, idx) => (
                        <motion.article key={s.id} className="bg-white rounded-lg shadow overflow-hidden" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.08 }}>
                            <div className="relative h-44 w-full">
                                <Image src={s.image} alt={s.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 25vw" />
                            </div>
                            <div className="p-6">
                                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                                <p className="text-gray-600 mb-4">{s.description}</p>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" onClick={() => location.href = `/services#${s.id}`}>Learn more</Button>
                                    <Button variant="outline" size="sm" onClick={() => location.href = '/consultation'}>Book</Button>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            {/* Deep Dives */}
            <section className="container mx-auto px-4 py-12 space-y-12">
                {services.map((s, idx) => (
                    <motion.section key={s.id} id={s.id} className="bg-white rounded-lg shadow overflow-hidden" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 * idx }}>
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="relative h-64 md:h-auto md:min-h-[320px]">
                                <Image src={s.image} alt={s.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
                            </div>
                            <div className="p-8 flex flex-col justify-center">
                                <h3 className="text-2xl font-semibold mb-3">{s.title}</h3>
                                <p className="text-gray-700 mb-4">{s.description}</p>
                                <ul className="list-disc pl-5 text-gray-600 mb-4 space-y-2">
                                    <li>Concept development and mood boards</li>
                                    <li>Space planning and detailed drawings</li>
                                    <li>Material sourcing and procurement</li>
                                    <li>Installation and styling</li>
                                </ul>
                                <div className="flex gap-3">
                                    <Button variant="luxury" onClick={() => location.href = '/consultation'}>Request Consultation</Button>
                                    <Button variant="outline" onClick={() => location.href = '/projects'}>See related projects</Button>
                                </div>
                            </div>
                        </div>
                    </motion.section>
                ))}
            </section>

            {/* Testimonials */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4">
                    <h3 className="text-2xl font-semibold mb-6 text-center">What clients say</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { quote: 'Luxe transformed our penthouse into a calm, elegant home. Their attention to detail is unmatched.', author: '— Rachel T.' },
                            { quote: 'The team delivered on time and with care. The space functions beautifully for our staff and guests.', author: '— Jordan P.' },
                            { quote: 'Professional, creative and responsive — highly recommended.', author: '— Michael S.' }
                        ].map((t, i) => (
                            <motion.blockquote key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="p-6 bg-gray-50 rounded-lg border">
                                <p className="text-gray-700">{t.quote}</p>
                                <cite className="block mt-4 text-sm text-gray-500">{t.author}</cite>
                            </motion.blockquote>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="container mx-auto px-4 py-12">
                <h3 className="text-2xl font-semibold mb-6">Frequently asked questions</h3>
                <div className="space-y-3">
                    {[
                        { q: 'How long does a typical project take?', a: 'Project timelines vary by scope. A small renovation may take 8–12 weeks while larger projects typically take longer. We provide timelines during the proposal.' },
                        { q: 'Do you manage contractors?', a: 'Yes — we coordinate contractors, procurement and manage on-site installation to ensure a seamless process.' },
                        { q: 'Can you work with my architect?', a: 'Absolutely — we collaborate with architects, engineers and specialty consultants as needed.' }
                    ].map((f, i) => (
                        <details key={i} className="bg-white rounded-lg shadow p-4">
                            <summary className="cursor-pointer font-medium">{f.q}</summary>
                            <div className="mt-2 text-gray-600">{f.a}</div>
                        </details>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <h3 className="text-2xl font-semibold mb-3">Ready to begin?</h3>
                        <p className="text-gray-300 mb-6">Schedule a consultation and let’s discuss your project goals.</p>
                        <div className="flex justify-center gap-3">
                            <Button variant="luxury" size="lg" onClick={() => (location.href = '/consultation')}>Request Consultation</Button>
                            <Button variant="outline" size="lg" onClick={() => (location.href = '/contact')}>Contact Us</Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    )
}
