
export const ProductsPage = () => {
  const products = [
    {
      name: "Urban Runner Pro",
      price: "Rp 899.000",
      description: "Sepatu lari dengan teknologi cushioning terbaru, sempurna untuk jogging pagi atau marathon. Sol karet anti-slip dan upper breathable mesh."
    },
    {
      name: "Classic Leather Casual",
      price: "Rp 1.299.000",
      description: "Sepatu kasual premium dari kulit asli, cocok untuk acara formal maupun santai. Desain minimalis yang elegan dan tahan lama."
    },
    {
      name: "Sport Max Elite",
      price: "Rp 1.099.000",
      description: "Sepatu olahraga multiguna dengan dukungan ankle yang kuat. Ideal untuk basket, gym, atau training intensif. Teknologi anti-shock maksimal."
    },
    {
      name: "Sneaker Street Style",
      price: "Rp 799.000",
      description: "Sneaker trendy dengan desain streetwear modern. Nyaman untuk penggunaan sehari-hari dengan tampilan yang stylish dan colorful."
    }
  ];

  const reviews = [
    {
      name: "Budi Santoso",
      rating: 5,
      text: "Sepatu Urban Runner Pro benar-benar nyaman! Saya pakai untuk lari marathon dan kaki tidak terasa pegal. Kualitas jahitan juga rapi sekali."
    },
    {
      name: "Siti Rahma",
      rating: 5,
      text: "Classic Leather Casual ini worth it banget! Kulitnya halus dan desainnya timeless. Sudah 6 bulan pakai masih seperti baru."
    },
    {
      name: "Andi Wijaya",
      rating: 5,
      text: "Sport Max Elite adalah sepatu olahraga terbaik yang pernah saya punya. Stabil saat main basket dan tidak licin. Highly recommended!"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
        Koleksi Produk Kami
      </h1>
      <p className="text-gray-600 mb-12 max-w-2xl">
        Pilihan sepatu berkualitas tinggi untuk setiap gaya dan kebutuhan Anda
      </p>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        {products.map((product, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
            <div className="h-48 bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center">
              <div className="text-6xl">👟</div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 text-slate-900">{product.name}</h3>
              <p className="text-amber-600 font-bold text-2xl mb-3">{product.price}</p>
              <p className="text-gray-600 text-sm mb-4">{product.description}</p>
              <button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-2 rounded-lg transition-colors">
                Beli Sekarang
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reviews Section */}
      <div className="bg-gradient-to-r from-amber-50 to-amber-100 rounded-xl p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
          Apa Kata Pelanggan Kami
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white rounded-lg p-6 shadow-md">
              <div className="flex mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-amber-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic">"{review.text}"</p>
              <p className="font-semibold text-slate-900">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
