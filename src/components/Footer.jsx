import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 text-2xl font-bold mb-4">
                            <Heart className="fill-primary text-primary" size={32} />
                            <span>FreeFood</span>
                        </div>
                        <p className="text-gray-400">
                            Makanan bergizi gratis untuk semua, didanai oleh iklan.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Menu</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-400 hover:text-primary">Beranda</Link></li>
                            <li><Link to="/recipients" className="text-gray-400 hover:text-primary">Penerima</Link></li>
                            <li><Link to="/advertisers" className="text-gray-400 hover:text-primary">Pengiklan</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-primary">Tentang</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-primary">Kontak</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Kontak</h3>
                        <ul className="space-y-2 text-gray-400">
                            <li className="flex items-center gap-2">
                                <Mail size={18} />
                                <span>info@freefood.id</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <Phone size={18} />
                                <span>+62 812 3456 7890</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <MapPin size={18} />
                                <span>Jakarta, Indonesia</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Ikuti Kami</h3>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Facebook size={24} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Instagram size={24} />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-primary transition-colors">
                                <Twitter size={24} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                    <p>&copy; 2024 FreeFood. Semua hak dilindungi.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
