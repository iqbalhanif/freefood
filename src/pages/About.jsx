import { motion } from 'framer-motion';
import { Heart, Target, Users, TrendingUp } from 'lucide-react';

const About = () => {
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
                        Tentang FreeFood
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Gerakan sosial yang menghubungkan brand dengan masyarakat yang membutuhkan
                    </p>
                </motion.div>

                {/* Mission */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-12 mb-16"
                >
                    <div className="max-w-3xl mx-auto text-center">
                        <Heart size={64} className="text-primary mx-auto mb-6 fill-primary" />
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Misi Kami</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Kami percaya bahwa tidak ada seorang pun yang harus tidur dalam keadaan lapar.
                            FreeFood hadir untuk menjembatani brand yang ingin berkontribusi dengan masyarakat
                            yang membutuhkan makanan bergizi. Melalui model bisnis yang inovatif, kami menciptakan
                            win-win solution untuk semua pihak.
                        </p>
                    </div>
                </motion.div>

                {/* Values */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {[
                        {
                            icon: Target,
                            title: 'Transparansi',
                            desc: 'Setiap rupiah iklan tercatat dan dilaporkan secara transparan'
                        },
                        {
                            icon: Users,
                            title: 'Inklusivitas',
                            desc: 'Terbuka untuk semua yang membutuhkan tanpa diskriminasi'
                        },
                        {
                            icon: TrendingUp,
                            title: 'Keberlanjutan',
                            desc: 'Model bisnis yang sustainable untuk dampak jangka panjang'
                        },
                    ].map((value, index) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + index * 0.1 }}
                            className="bg-white rounded-xl p-8 shadow-lg text-center"
                        >
                            <value.icon size={48} className="text-primary mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                            <p className="text-gray-600">{value.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Story */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white rounded-2xl shadow-lg p-12"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Cerita Kami</h2>
                    <div className="prose prose-lg max-w-none text-gray-700">
                        <p className="mb-4">
                            FreeFood dimulai dari sebuah pertanyaan sederhana: "Bagaimana jika kita bisa memberikan
                            makanan gratis kepada yang membutuhkan tanpa meminta donasi?"
                        </p>
                        <p className="mb-4">
                            Terinspirasi dari model FreeWater.io, kami menyadari bahwa advertising space bisa menjadi
                            sumber pendanaan yang sustainable. Setiap box makanan yang kami distribusikan menjadi media
                            iklan yang efektif untuk brand, dan setiap iklan yang terpasang berarti satu keluarga
                            mendapatkan makanan bergizi.
                        </p>
                        <p>
                            Hari ini, kami telah mendistribusikan lebih dari 10,000 makanan kepada 5,000+ orang,
                            bekerja sama dengan 50+ brand partner. Dan ini baru permulaan.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
