import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Package, DollarSign, Users, TrendingUp, Heart, Award } from 'lucide-react';

const Home = () => {
    const stats = [
        { icon: Package, label: 'Makanan Terdistribusi', value: '10,000+', color: 'text-primary' },
        { icon: Users, label: 'Orang Terbantu', value: '5,000+', color: 'text-secondary' },
        { icon: Award, label: 'Partner Brand', value: '50+', color: 'text-accent' },
    ];

    const steps = [
        {
            number: '01',
            title: 'Advertiser Pasang Iklan',
            description: 'Brand memasang iklan di box dan container makanan kami',
            icon: DollarSign,
        },
        {
            number: '02',
            title: 'Dana Beli Makanan',
            description: 'Uang iklan digunakan untuk membeli makanan bergizi berkualitas',
            icon: Package,
        },
        {
            number: '03',
            title: 'Distribusi Gratis',
            description: 'Makanan didistribusikan gratis kepada yang membutuhkan',
            icon: Heart,
        },
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary/10 via-white to-secondary/10 py-20 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                Makanan Bergizi.
                                <span className="text-primary"> Gratis.</span>
                                <br />
                                Untuk Semua.
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Didanai oleh iklan, bukan dari kantong Anda. Kami menyediakan makanan bergizi gratis untuk yang membutuhkan.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link
                                    to="/recipients"
                                    className="bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-600 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                                >
                                    Daftar Sekarang
                                    <ArrowRight size={20} />
                                </Link>
                                <Link
                                    to="/advertisers"
                                    className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
                                >
                                    Jadi Partner
                                </Link>
                            </div>
                        </motion.div>

                        {/* Right Image Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 shadow-2xl">
                                <div className="bg-white rounded-xl p-6 text-center">
                                    <Package size={80} className="mx-auto text-primary mb-4" />
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Box Makanan</h3>
                                    <p className="text-gray-600">dengan Iklan Brand Partner</p>
                                    <div className="mt-6 grid grid-cols-2 gap-4">
                                        <div className="bg-gray-100 rounded-lg p-4 text-center">
                                            <p className="text-sm text-gray-600">Logo Brand</p>
                                            <Award size={32} className="mx-auto mt-2 text-accent" />
                                        </div>
                                        <div className="bg-gray-100 rounded-lg p-4 text-center">
                                            <p className="text-sm text-gray-600">Makanan Bergizi</p>
                                            <Heart size={32} className="mx-auto mt-2 text-primary fill-primary" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="py-16 bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <stat.icon size={48} className={`mx-auto mb-4 ${stat.color}`} />
                                <h3 className="text-4xl font-bold mb-2">{stat.value}</h3>
                                <p className="text-gray-400 text-lg">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                            Bagaimana Cara Kerjanya?
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Sistem sederhana yang menciptakan dampak besar
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className="relative"
                            >
                                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-primary transition-all hover:shadow-lg">
                                    <div className="text-6xl font-bold text-primary/20 mb-4">{step.number}</div>
                                    <step.icon size={48} className="text-primary mb-4" />
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h3>
                                    <p className="text-gray-600">{step.description}</p>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                                        <ArrowRight size={32} className="text-primary/30" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-green-600 text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Siap Bergabung dengan Gerakan Ini?
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            Baik sebagai penerima manfaat atau partner advertiser, mari bersama menciptakan dampak positif.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/recipients"
                                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all inline-flex items-center justify-center gap-2"
                            >
                                Saya Butuh Bantuan
                                <Heart size={20} />
                            </Link>
                            <Link
                                to="/advertisers"
                                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all inline-flex items-center justify-center gap-2"
                            >
                                Saya Ingin Membantu
                                <TrendingUp size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
