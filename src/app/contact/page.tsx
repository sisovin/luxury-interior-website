import Contact from "@/components/Contact"

export const metadata = {
    title: 'Contact — Luxe Interiors',
    description: 'Get in touch with Luxe Interiors for consultations, projects and general inquiries.'
}

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-gray-50">
            {/* Hero */}
            <section className="relative h-56 md:h-72 flex items-center">
                <div className="absolute inset-0 bg-[url('/images/banner/contact-banner.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="container mx-auto px-4 z-10 text-white">
                    <div>
                        <h1 className="text-2xl md:text-4xl font-serif font-bold">Get in touch</h1>
                        <p className="text-gray-200 max-w-2xl mt-2">Questions about a project, press, or collaboration? We&apos;d love to hear from you.</p>
                    </div>
                </div>
            </section>

            {/* Contact form + Info */}
            <section className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        {/* Reuse existing Contact component (client component handles submission) */}
                        <Contact />
                    </div>

                    <aside className="space-y-6">
                        <div className="bg-white rounded-lg p-6 shadow">
                            <h3 className="text-lg font-semibold mb-2">Office</h3>
                            <p className="text-gray-600">Luxe Interiors — Creative District<br />123 Design Avenue<br />New York, NY 10001</p>
                            <div className="mt-4 text-sm text-gray-500">
                                <div><strong>Email:</strong> info@luxeinteriors.com</div>
                                <div><strong>Phone:</strong> +1 (555) 123-4567</div>
                                <div className="mt-2"><strong>Hours:</strong> Mon–Fri 9:00–18:00</div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow">
                            <h4 className="font-medium mb-2">Follow Us</h4>
                            <div className="flex gap-3">
                                <a href="#" className="text-gray-600 hover:text-gold">Instagram</a>
                                <a href="#" className="text-gray-600 hover:text-gold">Pinterest</a>
                                <a href="#" className="text-gray-600 hover:text-gold">Houzz</a>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg p-6 shadow">
                            <h4 className="font-medium mb-2">Visit Us</h4>
                            <div className="w-full h-48 bg-gray-100 rounded overflow-hidden">
                                {/* Lightweight map embed (replace with your maps URL) */}
                                <iframe
                                    title="office-map"
                                    src="https://www.google.com/maps?q=New+York+City&output=embed"
                                    className="w-full h-full border-0"
                                />
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <div>
                        <h3 className="text-2xl font-semibold mb-3">Ready to start?</h3>
                        <p className="text-gray-700 mb-6">Schedule a consultation and let&apos;s discuss your project.</p>
                        <a href="/consultation" className="inline-flex items-center px-6 py-3 bg-gold text-white rounded hover:bg-gold/90 transition-colors">Request Consultation</a>
                    </div>
                </div>
            </section>
        </main>
    )
}
