import { Instagram, Facebook } from 'lucide-react';

// Footer Component
export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-4">CatsShoes</h3>
            <p className="text-gray-300 text-sm">
              Sepatu berkualitas tinggi dengan desain modern dan nyaman untuk aktivitas sehari-hari Anda.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Beranda</li>
              <li>Produk Kami</li>
              <li>Hubungi Kami</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Ikuti Kami</h4>
            <div className="flex space-x-4">
              <Instagram className="hover:text-amber-400 cursor-pointer" size={20} />
              <Facebook className="hover:text-amber-400 cursor-pointer" size={20} />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          © 2026 CatsShoes. Semua hak cipta dilindungi.
        </div>
      </div>
    </footer>
  );
};