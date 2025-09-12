export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-2xl font-serif font-bold mb-4">LUXE<span className="text-gold">INTERIORS</span></h3>
                        <p className="text-gray-400">
                            Creating beautiful, functional spaces that inspire and delight.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><a href="#home" className="text-gray-400 hover:text-gold transition-colors">Home</a></li>
                            <li><a href="#about" className="text-gray-400 hover:text-gold transition-colors">About</a></li>
                            <li><a href="#services" className="text-gray-400 hover:text-gold transition-colors">Services</a></li>
                            <li><a href="#projects" className="text-gray-400 hover:text-gold transition-colors">Projects</a></li>
                            <li><a href="#contact" className="text-gray-400 hover:text-gold transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Services</h4>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Residential Design</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Commercial Spaces</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Luxury Properties</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Kitchen & Bath</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                        <address className="not-italic text-gray-400">
                            <p>123 Design Avenue</p>
                            <p>Creative District, NY 10001</p>
                            <p className="mt-2">info@luxeinteriors.com</p>
                            <p>+1 (555) 123-4567</p>
                        </address>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Luxe Interiors. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}