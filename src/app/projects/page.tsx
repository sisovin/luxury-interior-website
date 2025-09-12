"use client"

import { useMemo, useState, MouseEvent } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"

type Project = {
    id: number
    title: string
    category: string
    image: string
    description?: string
    gallery?: string[]
}

const PROJECTS: Project[] = [
    { id: 1, title: "Modern Penthouse", category: "Residential", image: "/images/interior/interior-image-01.jpg", description: "A refined penthouse renovation with layered textures and city views.", gallery: ["/images/interior/interior-image-01.jpg", "/images/interior/interior-image-02.jpg"] },
    { id: 2, title: "Corporate Office", category: "Commercial", image: "/images/interior/interior-image-02.jpg", description: "Brand-forward workplace redesign to improve flow and collaboration.", gallery: ["/images/interior/interior-image-02.jpg", "/images/interior/interior-image-03.jpg"] },
    { id: 3, title: "Luxury Villa", category: "Residential", image: "/images/interior/interior-image-03.jpg", description: "Coastal villa with a warm material palette and indoor-outdoor connections.", gallery: ["/images/interior/interior-image-03.jpg", "/images/interior/interior-image-04.jpg"] },
    { id: 4, title: "Boutique Hotel", category: "Commercial", image: "/images/interior/interior-image-04.jpg", description: "Boutique hospitality project with custom joinery and curated finishes.", gallery: ["/images/interior/interior-image-04.jpg", "/images/interior/interior-image-05.jpg"] },
    { id: 5, title: "Urban Loft", category: "Residential", image: "/images/interior/interior-image-05.jpg", description: "An adaptive reuse loft with clean lines and layered lighting.", gallery: ["/images/interior/interior-image-05.jpg", "/images/interior/interior-image-06.jpg"] },
    { id: 6, title: "Restaurant Design", category: "Commercial", image: "/images/interior/interior-image-06.jpg", description: "Hospitality interior focused on materiality and guest experience.", gallery: ["/images/interior/interior-image-06.jpg", "/images/interior/interior-image-01.jpg"] }
]

export default function ProjectsPage() {
    const [filter, setFilter] = useState<"All" | "Residential" | "Commercial">("All")
    const [query, setQuery] = useState("")
    const [selected, setSelected] = useState<Project | null>(null)
    const [galleryIndex, setGalleryIndex] = useState(0)

    const filters = ["All", "Residential", "Commercial"] as const

    const filtered = useMemo(() => {
        return PROJECTS.filter(p => (filter === "All" ? true : p.category === filter) && p.title.toLowerCase().includes(query.toLowerCase()))
    }, [filter, query])

    function openProject(p: Project) {
        setSelected(p)
        setGalleryIndex(0)
    }

    function closeModal() {
        setSelected(null)
        setGalleryIndex(0)
    }

    function prevImage() {
        if (!selected?.gallery) return
        setGalleryIndex(i => (i - 1 + selected.gallery!.length) % selected.gallery!.length)
    }
    function nextImage() {
        if (!selected?.gallery) return
        setGalleryIndex(i => (i + 1) % selected.gallery!.length)
    }

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero */}
            <section className="relative h-[60vh] md:h-[70vh] flex items-center">
                <div className="absolute inset-0 bg-[url('/images/banner/banner-1.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="container mx-auto px-4 z-10 text-white">
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
                        <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">Our Projects</h1>
                        <p className="max-w-2xl text-lg md:text-xl text-gray-100/90 mb-6">Explore our portfolio of residential and commercial spaces — each project showcasing thoughtful design and meticulous attention to detail.</p>
                        <div className="flex gap-3 flex-wrap">
                            <Button variant="luxury" size="lg" onClick={() => (location.href = '/consultation')}>Start Your Project</Button>
                            <Button variant="outline" size="lg" onClick={() => (location.href = '/services')}>Our Services</Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl font-serif font-bold">Featured Work</h2>
                        <p className="text-gray-600">Browse our collection of residential and commercial projects.</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex gap-2">
                            {filters.map(f => (
                                <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-full border ${filter === f ? 'bg-gold border-gold text-white' : 'border-gray-200 text-gray-700 hover:border-gold hover:text-gold'}`}>
                                    {f}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects" className="px-3 py-2 border rounded-md" />
                            <Button variant="outline" onClick={() => { setFilter('All'); setQuery('') }}>Reset</Button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map(p => (
                        <motion.article key={p.id} whileHover={{ scale: 1.02 }} className="group bg-white rounded-lg overflow-hidden shadow cursor-pointer" onClick={() => openProject(p)}>
                            <div className="relative aspect-[4/3]">
                                <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                            </div>
                            <div className="p-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="font-semibold">{p.title}</h3>
                                    <span className="text-sm text-gray-500">{p.category}</span>
                                </div>
                                <p className="text-sm text-gray-600 mt-2">{p.description}</p>
                                <div className="mt-3 flex gap-2">
                                    <Button variant="ghost" size="sm" onClick={(e: MouseEvent<HTMLButtonElement>) => { e.stopPropagation(); openProject(p) }}>View</Button>
                                    <Link href="/consultation" className="ml-auto"><Button variant="outline" size="sm">Enquire</Button></Link>
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <AnimatePresence>
                    {selected && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
                            <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }} transition={{ duration: 0.18 }} className="bg-white rounded-lg max-w-4xl w-full overflow-hidden">
                                <div className="relative h-80 w-full bg-gray-900">
                                    <AnimatePresence mode="wait">
                                        <motion.div key={selected.gallery?.[galleryIndex] ?? selected.image} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }} className="absolute inset-0">
                                            <Image src={selected.gallery?.[galleryIndex] ?? selected.image} alt={selected.title} fill className="object-cover" sizes="100vw" />
                                        </motion.div>
                                    </AnimatePresence>

                                    <button onClick={closeModal} aria-label="Close" className="absolute top-3 right-3 bg-white/80 rounded-full p-2">
                                        ✕
                                    </button>

                                    {selected.gallery && selected.gallery.length > 1 && (
                                        <>
                                            <button onClick={(e) => { e.stopPropagation(); prevImage() }} aria-label="Previous" className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2">‹</button>
                                            <button onClick={(e) => { e.stopPropagation(); nextImage() }} aria-label="Next" className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2">›</button>
                                        </>
                                    )}
                                </div>

                                <div className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="flex-1">
                                            <h2 className="text-2xl font-semibold">{selected.title}</h2>
                                            <p className="text-sm text-gray-500">{selected.category}</p>
                                            <p className="mt-4 text-gray-700">{selected.description}</p>
                                        </div>
                                        <div className="w-40 text-right">
                                            <Link href="/consultation">
                                                <Button variant="luxury">
                                                    Request Consultation
                                                </Button>
                                            </Link>
                                            <div className="mt-3 text-sm text-gray-500">Share or export project</div>
                                        </div>
                                    </div>

                                    {selected.gallery && (
                                        <div className="mt-6 grid grid-cols-4 gap-2">
                                            {selected.gallery.map((g, i) => (
                                                <Button key={g} onClick={() => setGalleryIndex(i)} className={`relative h-20 w-full overflow-hidden rounded ${i === galleryIndex ? 'ring-2 ring-gold' : ''}`}>
                                                    <Image src={g} alt={`${selected.title} ${i + 1}`} fill className="object-cover" sizes="80px" />
                                                </Button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    )
}
