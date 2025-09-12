import { Home, Building, Castle, Bath } from "lucide-react"

const services = [
    {
        icon: <Home size={40} className="text-gold" />,
        title: "Residential Design",
        description: "Transform your home into a sanctuary of style and comfort with our residential design services."
    },
    {
        icon: <Building size={40} className="text-gold" />,
        title: "Commercial Spaces",
        description: "Create inspiring work environments that reflect your brand identity and enhance productivity."
    },
    {
        icon: <Castle size={40} className="text-gold" />,
        title: "Luxury Properties",
        description: "Exceptional design for high-end properties, combining opulence with functionality."
    },
    {
        icon: <Bath size={40} className="text-gold" />,
        title: "Kitchen & Bath",
        description: "Specialized design solutions for the most important rooms in your home or property."
    }
]

export default function Services() {
    return (
        <section id="services" className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Our Services</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        We offer a comprehensive range of interior design services tailored to meet your unique needs and vision.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                            <div className="mb-6">{service.icon}</div>
                            <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
                            <p className="text-gray-600">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}