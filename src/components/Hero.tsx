"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function Hero() {
    return (
        <section id="home" className="relative h-screen flex items-center justify-center">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 bg-[url('/images/background/hero-bg.jpg')]"
            >
                <motion.div className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 0.45 }} transition={{ duration: 0.8 }} />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 z-10 text-center text-white">
                <motion.div initial="hidden" animate="show" variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.12 } }
                }}>
                    <motion.h1 className="text-4xl md:text-6xl font-serif font-bold mb-6" variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.6 }}>
                        ELEVATE YOUR SPACE
                    </motion.h1>

                    <motion.p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto" variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.6 }}>
                        Transform your environment with our premium interior design services
                    </motion.p>

                    <motion.div className="flex flex-col sm:flex-row gap-4 justify-center" variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button variant="luxury" size="lg" className="text-lg">
                                Explore Our Work
                            </Button>
                        </motion.div>

                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button variant="outline" size="lg" className="text-lg border-white text-white hover:bg-white/10">
                                Book Consultation
                            </Button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
                    <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
                </div>
            </div>
        </section>
    )
}