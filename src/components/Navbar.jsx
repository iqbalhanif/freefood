import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Heart } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { to: '/', label: 'Beranda' },
        { to: '/recipients', label: 'Penerima' },
        { to: '/advertisers', label: 'Pengiklan' },
        { to: '/about', label: 'Tentang' },
        { to: '/contact', label: 'Kontak' },
    ];

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
                        <Heart className="fill-primary" size={32} />
                        <span>FreeFood</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className="text-gray-700 hover:text-primary font-medium transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            to="/recipients"
                            className="bg-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors"
                        >
                            Daftar Sekarang
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-gray-700"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden pb-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setIsOpen(false)}
                                className="block py-2 text-gray-700 hover:text-primary font-medium"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <Link
                            to="/recipients"
                            onClick={() => setIsOpen(false)}
                            className="block mt-4 bg-primary text-white px-6 py-2 rounded-lg font-semibold text-center hover:bg-green-600"
                        >
                            Daftar Sekarang
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
