import { motion } from 'framer-motion';
import { useState } from 'react';
import { MapPin, Clock, Users, CheckCircle } from 'lucide-react';

const ForRecipients = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        familySize: '',
        reason: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // In real app, send to backend
        console.log('Form submitted:', formData);
        setSubmitted(true);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const locations = [
        { area: 'Jakarta Pusat', address: 'Jl. Sudirman No. 123', schedule: 'Senin & Kamis, 10:00-14:00' },
        { area: 'Jakarta Utara', address: 'Jl. Ancol Raya No. 45', schedule: 'Selasa & Jumat, 10:00-14:00' },
        { area: 'Jakarta Selatan', address: 'Jl. Fatmawati No. 67', schedule: 'Rabu & Sabtu, 10:00-14:00' },
    ];

    return (
        <div className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Untuk Penerima Manfaat
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Daftar untuk mendapatkan makanan bergizi gratis. Kami siap membantu Anda.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Registration Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Form Pendaftaran</h2>

                            {submitted ? (
                                <div className="text-center py-8">
                                    <CheckCircle size={64} className="text-primary mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Pendaftaran Berhasil!</h3>
                                    <p className="text-gray-600">
                                        Tim kami akan menghubungi Anda segera. Terima kasih telah mendaftar.
                                    </p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Nama Lengkap *
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Masukkan nama lengkap"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Nomor Telepon *
                                        </label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            required
                                            value={formData.phone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="08xx xxxx xxxx"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Alamat Lengkap *
                                        </label>
                                        <textarea
                                            name="address"
                                            required
                                            value={formData.address}
                                            onChange={handleChange}
                                            rows="3"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Masukkan alamat lengkap"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Jumlah Anggota Keluarga *
                                        </label>
                                        <input
                                            type="number"
                                            name="familySize"
                                            required
                                            min="1"
                                            value={formData.familySize}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Contoh: 4"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                                            Alasan Membutuhkan Bantuan *
                                        </label>
                                        <textarea
                                            name="reason"
                                            required
                                            value={formData.reason}
                                            onChange={handleChange}
                                            rows="4"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                                            placeholder="Ceritakan situasi Anda..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg hover:bg-green-600 transition-colors"
                                    >
                                        Kirim Pendaftaran
                                    </button>
                                </form>
                            )}
                        </div>
                    </motion.div>

                    {/* Distribution Locations */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="space-y-6"
                    >
                        <div className="bg-primary/10 rounded-2xl p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Lokasi Distribusi</h2>
                            <div className="space-y-4">
                                {locations.map((location, index) => (
                                    <div key={index} className="bg-white rounded-lg p-6 shadow">
                                        <h3 className="font-bold text-lg text-gray-900 mb-3 flex items-center gap-2">
                                            <MapPin size={20} className="text-primary" />
                                            {location.area}
                                        </h3>
                                        <p className="text-gray-600 mb-2">{location.address}</p>
                                        <p className="text-sm text-gray-500 flex items-center gap-2">
                                            <Clock size={16} />
                                            {location.schedule}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-secondary/10 rounded-2xl p-8">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Users size={24} className="text-secondary" />
                                Syarat & Ketentuan
                            </h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span>Terbuka untuk semua yang membutuhkan</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span>Tidak dipungut biaya apapun</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span>Makanan bergizi dan higienis</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                                    <span>Distribusi sesuai jadwal</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ForRecipients;
