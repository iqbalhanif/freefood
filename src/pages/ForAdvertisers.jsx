import { motion } from 'framer-motion';
import { useState } from 'react';
import { TrendingUp, Award, Users, CheckCircle, DollarSign, Package } from 'lucide-react';

const ForAdvertisers = () => {
    const [formData, setFormData] = useState({
        company: '',
        contact: '',
        email: '',
        phone: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Advertiser inquiry:', formData);
        setSubmitted(true);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const benefits = [
        { icon: TrendingUp, title: 'Brand Visibility', desc: 'Logo Anda di setiap box makanan' },
        { icon: Users, title: 'Social Impact', desc: 'Bantu ribuan orang setiap bulan' },
        { icon: Award, title: 'CSR Opportunity', desc: 'Tingkatkan reputasi brand' },
    ];

    const packages = [
        {
            name: 'Bronze',
            meals: '100',
            price: 'Rp 5.000.000',
            features: ['Logo di box makanan', 'Mention di social media', 'Laporan bulanan']
        },
        {
            name: 'Silver',
            meals: '500',
            price: 'Rp 20.000.000',
            features: ['Logo di box & container', 'Featured partner status', 'Laporan mingguan', 'Event sponsorship'],
            popular: true
        },
        {
            name: 'Gold',
            meals: '1000+',
            price: 'Custom',
            features: ['Full branding package', 'Exclusive partnership', 'Real-time dashboard', 'Custom distribution']
        },
    ];

    return (
        <div className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Untuk Partner Advertiser
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Tingkatkan brand visibility sambil menciptakan dampak sosial positif
                    </p>
                </motion.div>

                {/* Benefits */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={benefit.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-xl p-8 shadow-lg text-center"
                        >
                            <benefit.icon size={48} className="text-primary mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                            <p className="text-gray-600">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Pricing Packages */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mb-16"
                >
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Paket Partnership</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {packages.map((pkg, index) => (
                            <div
                                key={pkg.name}
                                className={`rounded-2xl p-8 ${pkg.popular
                                        ? 'bg-gradient-to-br from-primary to-green-600 text-white shadow-2xl scale-105'
                                        : 'bg-white border-2 border-gray-200'
                                    }`}
                            >
                                {pkg.popular && (
                                    <div className="text-center mb-4">
                                        <span className="bg-white text-primary px-4 py-1 rounded-full text-sm font-bold">
                                            PALING POPULER
                                        </span>
                                    </div>
                                )}
                                <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                                    {pkg.name}
                                </h3>
                                <div className="mb-6">
                                    <span className={`text-4xl font-bold ${pkg.popular ? 'text-white' : 'text-primary'}`}>
                                        {pkg.price}
                                    </span>
                                    <p className={`text-sm mt-2 ${pkg.popular ? 'text-white/80' : 'text-gray-600'}`}>
                                        {pkg.meals} makanan/bulan
                                    </p>
                                </div>
                                <ul className="space-y-3 mb-8">
                                    {pkg.features.map((feature, i) => (
                                        <li key={i} className="flex items-start gap-2">
                                            <CheckCircle size={20} className={pkg.popular ? 'text-white' : 'text-primary'} />
                                            <span className={pkg.popular ? 'text-white' : 'text-gray-700'}>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                                    className={`w-full py-3 rounded-lg font-semibold transition-colors ${pkg.popular
                                            ? 'bg-white text-primary hover:bg-gray-100'
                                            : 'bg-primary text-white hover:bg-green-600'
                                        }`}
                                >
                                    Hubungi Kami
                                </button>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    id="contact-form"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8"
                >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Hubungi Tim Kami</h2>

                    {submitted ? (
                        <div className="text-center py-8">
                            <CheckCircle size={64} className="text-primary mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Terima Kasih!</h3>
                            <p className="text-gray-600">
                                Tim kami akan menghubungi Anda dalam 1x24 jam.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Nama Perusahaan *
                                    </label>
                                    <input
                                        type="text"
                                        name="company"
                                        required
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Nama Kontak *
                                    </label>
                                    <input
                                        type="text"
                                        name="contact"
                                        required
                                        value={formData.contact}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Telepon *
                                    </label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Pesan
                                </label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                    placeholder="Ceritakan kebutuhan Anda..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-green-600 transition-colors"
                            >
                                Kirim Inquiry
                            </button>
                        </form>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default ForAdvertisers;
