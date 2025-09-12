"use client"

import { useState } from "react"
import Image from "next/image"

const projects = [
    {
        id: 1,
        title: "Modern Penthouse",
        category: "Residential",
        image: "/images/interior/interior-image-01.jpg"
    },
    {
        id: 2,
        title: "Corporate Office",
        category: "Commercial",
        image: "/images/interior/interior-image-02.jpg"
    },
    {
        id: 3,
        title: "Luxury Villa",
        category: "Residential",
        image: "/images/interior/interior-image-03.jpg"
    },
    {
        id: 4,
        title: "Boutique Hotel",
        category: "Commercial",
        image: "/images/interior/interior-image-04.jpg"
    },
    {
        id: 5,
        title: "Urban Loft",
        category: "Residential",
        image: "/images/interior/interior-image-05.jpg"
    },
    {
        id: 6,
        title: "Restaurant Design",
        category: "Commercial",
        image: "/images/interior/interior-image-06.jpg"
    }
]

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState("All")

    const filters = ["All", "Residential", "Commercial"]

    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(project => project.category === activeFilter)

    return (
        <section id="projects" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Featured Projects</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                        Explore our portfolio of exceptional interior design projects that showcase our creativity and expertise.
                    </p>

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-4">
                        {filters.map(filter => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`px-6 py-2 rounded-full border ${activeFilter === filter
                                        ? "bg-gold border-gold text-white"
                                        : "border-gray-300 text-gray-700 hover:border-gold hover:text-gold"
                                    } transition-colors`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map(project => (
                        <div key={project.id} className="group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow">
                            <div className="relative aspect-[4/3] overflow-hidden">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                                    <div className="p-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform">
                                        <span className="text-gold text-sm">{project.category}</span>
                                        <h3 className="text-xl font-semibold mt-1">{project.title}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}