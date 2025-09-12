"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero */}
            <section className="relative h-[60vh] md:h-[70vh] flex items-center">
                <div className="absolute inset-0 bg-[url('/images/about/about.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="container mx-auto px-4 z-10 text-white">
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">We craft thoughtful, timeless interiors</h1>
                        <p className="max-w-2xl text-lg md:text-xl text-gray-100/90 mb-6">Luxe Interiors blends refined aesthetics with practical function — delivering residential and commercial spaces that elevate everyday life.</p>
                        <div className="flex gap-3 flex-wrap">
                            <Button variant="luxury" size="lg" onClick={() => (location.href = '/consultation')}>Request Consultation</Button>
                            <Button variant="outline" size="lg" onClick={() => (location.href = '/projects')}>View Projects</Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mission + Values */}
            <section className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <h2 className="text-2xl font-serif font-bold mb-4">Our Mission</h2>
                        <p className="text-gray-700 mb-4">We design elevated spaces built around your lifestyle and brand. From initial concept through installation, we focus on quality materials, timeless composition, and a collaborative process that puts your vision first.</p>
                        <ul className="space-y-3 text-gray-600">
                            <li><strong>Client-first process:</strong> Clear communication and collaborative design.</li>
                            <li><strong>Sustainable choices:</strong> Responsible material selections and lasting finishes.</li>
                            <li><strong>Attention to detail:</strong> Craftsmanship and curated sourcing for every project.</li>
                        </ul>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold text-lg">Design Philosophy</h3>
                                <p className="text-gray-600 mt-2">Balance, texture and light — we design spaces that feel curated and welcoming.</p>
                            </div>
                            <div className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold text-lg">Commercial Excellence</h3>
                                <p className="text-gray-600 mt-2">We deliver projects that align with operations and brand identity while prioritizing human experience.</p>
                            </div>
                            <div className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold text-lg">Residential Craft</h3>
                                <p className="text-gray-600 mt-2">Personalized homes with thoughtful layouts and enduring materials.</p>
                            </div>
                            <div className="bg-white rounded-lg p-6 shadow">
                                <h3 className="font-semibold text-lg">Project Management</h3>
                                <p className="text-gray-600 mt-2">Detailed timelines and clear milestones to keep projects on track.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Timeline / Process */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4">
                    <h3 className="text-2xl font-semibold mb-6">Our Process</h3>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[
                            { title: 'Discover', desc: 'Initial consultation and site review.' },
                            { title: 'Concept', desc: 'Design direction, mood boards and schematic plans.' },
                            { title: 'Design', desc: 'Detailed drawings, selections and procurement.' },
                            { title: 'Deliver', desc: 'Installation, styling and final walkthrough.' }
                        ].map((step, i) => (
                            <motion.div key={step.title} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-6 border rounded-lg text-center">
                                <div className="text-gold font-semibold mb-2">Step {i + 1}</div>
                                <div className="font-medium mb-2">{step.title}</div>
                                <div className="text-sm text-gray-600">{step.desc}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="container mx-auto px-4 py-16">
                <div className="text-center mb-10">
                    <h3 className="text-2xl font-serif font-bold">Meet the Team</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto">A small atelier of designers and makers focused on exceptional results.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                        { name: 'Alex Rivera', role: 'Creative Director', img: '/images/team/team-3.jpg' },
                        { name: 'Maya Chen', role: 'Lead Designer', img: '/images/team/team-4.jpg' },
                        { name: 'Liam Walker', role: 'Project Manager', img: '/images/team/team-5.jpg' }
                    ].map((m, idx) => (
                        <motion.div key={m.name} initial={{ opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.06 }} className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="relative h-56 w-full">
                                <Image src={m.img} alt={m.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                            </div>
                            <div className="p-4">
                                <div className="font-semibold">{m.name}</div>
                                <div className="text-sm text-gray-500">{m.role}</div>
                                <p className="text-gray-600 mt-3 text-sm">Passionate about materiality, proportion and the client experience.</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA / Contact */}
            <section className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                        <h3 className="text-2xl font-semibold mb-3">Ready to transform your space?</h3>
                        <p className="text-gray-300 mb-6">Schedule a consultation and start the conversation with our team.</p>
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
