
import { Phone, Mail, MapPin } from 'lucide-react';

export const HomePage = ({ setCurrentPage }) => {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] bg-gradient-to-r from-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white z-10 px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Langkah Sempurna Dimulai di Sini
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Sepatu premium dengan kenyamanan maksimal untuk gaya hidup aktif Anda
            </p>
            <button 
              onClick={() => setCurrentPage('products')}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Lihat Koleksi
            </button>
          </div>
        </div>
      </div>

      {/* Products Preview Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Produk Kami
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl">
            Temukan koleksi sepatu terbaik kami yang dirancang dengan teknologi terkini 
            dan bahan berkualitas tinggi. Setiap pasang sepatu dibuat dengan perhatian 
            terhadap detail untuk memberikan kenyamanan maksimal sepanjang hari.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="bg-amber-100 p-3 rounded-lg">
                <div className="w-6 h-6 bg-amber-500 rounded"></div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Kualitas Premium</h3>
                <p className="text-gray-600 text-sm">
                  Material pilihan dan proses produksi terjamin
                </p>
              </div>
            </div>
            
            <div className="flex items-start space-x-4">
              <div className="bg-amber-100 p-3 rounded-lg">
                <div className="w-6 h-6 bg-amber-500 rounded"></div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Desain Modern</h3>
                <p className="text-gray-600 text-sm">
                  Mengikuti tren fashion terkini namun tetap timeless
                </p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => setCurrentPage('products')}
            className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Jelajahi Semua Produk →
          </button>
        </div>
      </div>

      {/* Contact Preview Section */}
      <div className="bg-gradient-to-r from-amber-50 to-amber-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Hubungi Kami
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl">
              Punya pertanyaan atau butuh bantuan? Tim kami siap membantu Anda. 
              Hubungi kami melalui WhatsApp untuk respons cepat atau kunjungi toko kami.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <Phone className="text-amber-500" size={24} />
                <div>
                  <p className="font-semibold">Telepon</p>
                  <p className="text-sm text-gray-600">+6285171206615</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="text-amber-500" size={24} />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-sm text-gray-600">hafidzashshafiawwaluddin@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MapPin className="text-amber-500" size={24} />
                <div>
                  <p className="font-semibold">Lokasi</p>
                  <p className="text-sm text-gray-600">Sumampir, Purwokerto, Indonesia</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg transition-colors"
            >
              Hubungi Kami Sekarang →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};