import Image from "next/image"

export default function About() {
    return (
        <section id="about" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">About Our Studio</h2>
                        <p className="text-gray-600 mb-6">
                            Founded in 2010, Luxe Interiors has established itself as a premier interior design firm
                            specializing in creating sophisticated, functional, and beautiful spaces for discerning clients.
                        </p>
                        <p className="text-gray-600 mb-8">
                            Our team of experienced designers brings a unique blend of creativity, technical expertise,
                            and attention to detail to every project. We believe that exceptional interior design should
                            not only be visually stunning but also enhance the way you live and work.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-4xl font-bold text-gold mb-2">500+</h3>
                                <p className="text-gray-600">Projects Completed</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-gold mb-2">15+</h3>
                                <p className="text-gray-600">Years Experience</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-gold mb-2">50+</h3>
                                <p className="text-gray-600">Awards Received</p>
                            </div>
                            <div>
                                <h3 className="text-4xl font-bold text-gold mb-2">100%</h3>
                                <p className="text-gray-600">Client Satisfaction</p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute -top-6 -left-6 w-2/3 h-2/3 border-2 border-gold rounded-lg z-10">
                            <Image
                                src="/images/about/about-slide-1.jpg"
                                alt="About Luxe Interiors"
                                className="object-cover w-full h-full rounded-lg"
                                fill
                            />
                        </div>
                        <div className="aspect-square relative overflow-hidden rounded-lg">
                            <Image
                                src="/images/about/about-slide-2.jpg"
                                alt="About Luxe Interiors"
                                className="object-cover w-full h-full"
                                fill
                            />
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border-2 border-gold rounded-lg z-10">
                            <Image
                                src="/images/about/about-slide-3.jpg"
                                alt="About Luxe Interiors"
                                className="object-cover w-full h-full rounded-lg"
                                fill
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}