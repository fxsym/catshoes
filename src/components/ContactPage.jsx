import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';

export const ContactPage = () => {
    const whatsappNumber = "6285171206615";
    const message = "Halo CatsShoes! Saya ingin bertanya tentang produk sepatu Anda.";

    const handleWhatsAppClick = () => {
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                Hubungi Kami
            </h1>
            <p className="text-gray-600 mb-12 max-w-2xl">
                Kami siap membantu Anda dengan pertanyaan, pesanan, atau saran. Jangan ragu untuk menghubungi kami!
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl shadow-lg p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Informasi Kontak</h2>

                        <div className="space-y-6">
                            <div className="flex items-start space-x-4">
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <Phone className="text-amber-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">WhatsApp</h3>
                                    <p className="text-gray-600">+62 851-7120-6615</p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Senin - Sabtu: 09:00 - 20:00 WIB
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <Mail className="text-amber-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                                    <p className="text-gray-600">hafidzashshafiawwaluddin@gmail.com</p>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Respons dalam 24 jam
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <MapPin className="text-amber-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">Alamat Toko</h3>
                                    <p className="text-gray-600">
                                        Jl. Camar 11-13<br />
                                        Sumampir, Kec. Purwokerto Utara<br />
                                        Purwokerto, Jawa Tengah 50132
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start space-x-4">
                                <div className="bg-amber-100 p-3 rounded-lg">
                                    <Instagram className="text-amber-600" size={24} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg mb-1">Media Sosial</h3>
                                    <p className="text-gray-600">@awwaluddinh</p>
                                    <div className="flex space-x-3 mt-2">
                                        <Instagram className="text-gray-600 hover:text-amber-600 cursor-pointer" size={20} />
                                        <Facebook className="text-gray-600 hover:text-amber-600 cursor-pointer" size={20} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* WhatsApp CTA */}
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-8 md:p-12 text-white">
                    <h2 className="text-3xl font-bold mb-4">Chat Langsung dengan Kami</h2>
                    <p className="mb-8 text-green-50">
                        Butuh bantuan segera? Hubungi kami melalui WhatsApp untuk mendapatkan
                        respons cepat. Tim customer service kami siap membantu Anda memilih
                        sepatu yang tepat!
                    </p>

                    <div className="bg-white/10 rounded-lg p-6 mb-8 backdrop-blur-sm">
                        <h3 className="font-semibold mb-3">Keuntungan Chat via WhatsApp:</h3>
                        <ul className="space-y-2 text-green-50">
                            <li>✓ Respons cepat dari tim kami</li>
                            <li>✓ Konsultasi gratis pemilihan produk</li>
                            <li>✓ Cek stok dan size tersedia</li>
                            <li>✓ Info promo dan diskon eksklusif</li>
                        </ul>
                    </div>

                    <button
                        onClick={handleWhatsAppClick}
                        className="w-full bg-white text-green-600 hover:bg-green-50 py-4 rounded-lg font-bold text-lg transition-colors flex items-center justify-center space-x-2"
                    >
                        <Phone size={24} />
                        <span>Chat via WhatsApp</span>
                    </button>

                    <p className="text-center text-sm text-green-50 mt-4">
                        Klik tombol di atas untuk langsung terhubung
                    </p>
                </div>
            </div>

            {/* Map Section */}
            <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Kunjungi Toko Kami</h2>
                <p className="text-gray-600 mb-6">
                    Lihat dan coba langsung koleksi sepatu kami di toko fisik kami di Sumampir
                </p>
                <div className="bg-gradient-to-r from-slate-200 to-slate-300 h-64 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                        <MapPin className="mx-auto mb-2 text-amber-600" size={48} />
                        <p className="text-slate-600 font-semibold">Peta Lokasi Toko</p>
                        <p className="text-sm text-slate-500">Jl. Camar 11-13, Kadisari, Sumampir, Kec. Purwokerto Utara, Kabupaten Banyumas, Jawa Tengah 53127</p>
                    </div>
                </div>
            </div>
        </div>
    );
};