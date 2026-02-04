import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'id';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation dictionary
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Header & Navigation
    'nav.women': 'Women',
    'nav.men': 'Men',
    'nav.kids': 'Kids',
    'nav.brands': 'Brands',
    'nav.impact': 'Impact',
    'nav.partner': 'Partner with Us',
    'nav.search': 'Search...',
    'nav.cart': 'Cart',
    'nav.wishlist': 'Wishlist',
    'nav.account': 'Account',
    
    // Common
    'common.viewAll': 'View All',
    'common.learnMore': 'Learn More',
    'common.shopNow': 'Shop Now',
    'common.addToCart': 'Add to Cart',
    'common.buyNow': 'Buy Now',
    'common.viewDetails': 'View Details',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.continue': 'Continue',
    'common.submit': 'Submit',
    'common.cancel': 'Cancel',
    'common.save': 'Save',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.close': 'Close',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.sort': 'Sort',
    'common.items': 'items',
    'common.item': 'item',
    'common.total': 'Total',
    'common.subtotal': 'Subtotal',
    'common.shipping': 'Shipping',
    'common.free': 'Free',
    'common.apply': 'Apply',
    
    // Homepage
    'home.hero.title': 'Circular Fashion for Indonesia',
    'home.hero.subtitle': 'Resale. Repurpose. Recycle.',
    'home.pillars.resale': 'Resale',
    'home.pillars.repurpose': 'Repurpose',
    'home.pillars.recycle': 'Recycle',
    'home.trending': 'Trending Products',
    'home.impact.title': 'Our Impact',
    'home.partners': 'Partner Brands',
    
    // Product
    'product.size': 'Size',
    'product.color': 'Color',
    'product.condition': 'Condition',
    'product.brand': 'Brand',
    'product.category': 'Category',
    'product.description': 'Description',
    'product.details': 'Product Details',
    'product.addedToCart': 'Added to cart!',
    'product.addedToWishlist': 'Added to wishlist!',
    'product.removedFromWishlist': 'Removed from wishlist',
    
    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.continueShopping': 'Continue Shopping',
    'cart.checkout': 'Checkout',
    'cart.remove': 'Remove',
    'cart.quantity': 'Quantity',
    
    // Checkout
    'checkout.title': 'Checkout',
    'checkout.shippingInfo': 'Shipping Information',
    'checkout.paymentMethod': 'Payment Method',
    'checkout.orderSummary': 'Order Summary',
    'checkout.fullName': 'Full Name',
    'checkout.email': 'Email Address',
    'checkout.phone': 'Phone Number',
    'checkout.address': 'Address',
    'checkout.city': 'City',
    'checkout.province': 'Province',
    'checkout.postalCode': 'Postal Code',
    'checkout.useEcoCoins': 'Use Eco Coins',
    'checkout.ecoCoinsAvailable': 'Eco Coins Available',
    'checkout.ecoCoinsToUse': 'Coins to Use',
    'checkout.discount': 'Discount',
    'checkout.placeOrder': 'Place Order',
    'checkout.processing': 'Processing...',
    
    // Search
    'search.title': 'Search Results',
    'search.placeholder': 'Search for products...',
    'search.noResults': 'No results found',
    'search.results': 'results for',
    'search.filters': 'Filters',
    'search.priceRange': 'Price Range',
    'search.categories': 'Categories',
    'search.brands': 'Brands',
    'search.condition': 'Condition',
    'search.clearFilters': 'Clear Filters',
    
    // Wishlist
    'wishlist.title': 'My Wishlist',
    'wishlist.empty': 'Your wishlist is empty',
    'wishlist.addItems': 'Add items you love to your wishlist',
    
    // Drop Off
    'drop.title': 'Drop Off Items',
    'drop.subtitle': 'Send your unwanted clothing and earn BaruCoins. Easy, fast, and eco-friendly!',
    'drop.back': 'Back',
    'drop.estimated': 'Estimated',
    'drop.coins': 'Coins',
    'drop.step1': 'Item Details',
    'drop.step2': 'Categories',
    'drop.step3': 'Drop Method',
    'drop.guidelines': 'Guidelines',
    'drop.whatCanDrop': 'What can you drop off?',
    'drop.guideline1': 'Clothing in good & clean condition',
    'drop.guideline2': 'Wearable shoes',
    'drop.guideline3': 'Branded bags & accessories',
    'drop.guideline4': 'Well-maintained children\'s clothing',
    'drop.guideline5': 'Quality sportswear',
    'drop.howManyItems': 'How many items do you want to drop off?',
    'drop.minMaxItems': 'Minimum 1 item, maximum 50 items per drop',
    'drop.estimatedEarnings': 'Estimated Earnings',
    'drop.instantBonus': 'Instant Bonus',
    'drop.finalAmountNote': 'Final amount depends on item condition, brand, and category. Final coins awarded after sorting (3-7 business days).',
    'drop.uploadPhotos': 'Upload Item Photos (Optional)',
    'drop.photoDesc': 'Maximum 5 photos, each max 10MB. Photos help the verification process.',
    'drop.addPhoto': 'Add Photo',
    'drop.itemDescription': 'Item Description (Optional)',
    'drop.descriptionPlaceholder': 'Example: Several branded t-shirts 90% condition, vintage jeans from 2020, etc...',
    'drop.descriptionHelper': 'Describe the condition or special details of your items',
    'drop.continueToCategories': 'Continue to Categories',
    'drop.selectCategories': 'Select Item Categories',
    'drop.categoriesHelper': 'Select all categories that match your items (you can select more than one)',
    'drop.categoriesSelected': 'Selected Categories:',
    'drop.categories': 'categories',
    'drop.categoryTipsTitle': '💡 Category Selection Tips',
    'drop.categoryTips': 'Choose accurate categories to speed up the sorting process. Branded or limited edition items usually get higher coin values!',
    'drop.selectDropMethod': 'Select Drop Method',
    'drop.chooseMethod': 'Choose Drop-Off Method',
    'drop.recommended': 'Recommended',
    'drop.location': 'Location',
    'drop.verificationTime': 'Verification Time',
    'drop.availability': 'Availability',
    'drop.serviceFee': 'Service Fee:',
    'drop.free': 'Free',
    'drop.method.store.name': 'Drop at Partner Store',
    'drop.method.store.short': 'Partner Store',
    'drop.method.store.desc': 'Visit our partner location in Jakarta',
    'drop.method.store.details': 'Minara Caraka, Jl. Gatot Subroto Kav. 18, Jakarta',
    'drop.method.store.time': 'Instant verification',
    'drop.method.store.availability': 'Mon-Sat: 10:00 - 20:00',
    'drop.method.jnt.name': 'Drop at J&T Express',
    'drop.method.jnt.short': 'J&T Express',
    'drop.method.jnt.desc': 'Drop off at nearest J&T point across Indonesia',
    'drop.method.jnt.details': 'We\'ll generate a drop-off code for you',
    'drop.method.jnt.time': '1-3 days verification',
    'drop.method.jnt.availability': 'Available nationwide',
    'drop.method.pickup.name': 'Home Pickup Service',
    'drop.method.pickup.short': 'Home Pickup',
    'drop.method.pickup.desc': 'We pick up from your doorstep',
    'drop.method.pickup.details': 'Available in Jakarta, Bandung, Surabaya',
    'drop.method.pickup.time': '2-5 days scheduling',
    'drop.method.pickup.availability': 'Schedule via WhatsApp',
    'drop.pickup.title': 'Pickup Details',
    'drop.pickup.subtitle': 'Complete the following information for pickup scheduling',
    'drop.pickup.name': 'Full Name',
    'drop.pickup.phone': 'WhatsApp Number',
    'drop.pickup.address': 'Complete Address',
    'drop.pickup.addressPlaceholder': 'Street, House Number, RT/RW, Village, District, City',
    'drop.pickup.date': 'Preferred Pickup Date',
    'drop.pickup.dateNote': 'Minimum 2 days from today',
    'drop.pickup.notes': 'Notes for Courier (Optional)',
    'drop.pickup.notesPlaceholder': 'Example: Green house, near Alfamart',
    'drop.summary': 'Drop-Off Summary',
    'drop.summary.items': 'Number of Items:',
    'drop.summary.categories': 'Categories:',
    'drop.summary.photos': 'Photos:',
    'drop.summary.noPhotos': 'None',
    'drop.summary.method': 'Drop Method:',
    'drop.summary.fee': 'Service Fee:',
    'drop.summary.time': 'Verification Time:',
    'drop.summary.totalEarnings': 'Estimated Total Earnings:',
    'drop.summary.includes': 'Includes',
    'drop.summary.instantBonus': 'instant bonus',
    
    // Categories
    'category.tops': 'Tops & Shirts',
    'category.jeans': 'Jeans & Pants',
    'category.dresses': 'Dresses & Skirts',
    'category.kidswear': 'Kidswear',
    'category.bags': 'Bags',
    'category.shoes': 'Shoes',
    'category.accessories': 'Accessories',
    'category.sportswear': 'Sportswear',
    
    // Tracking
    'tracking.title': 'Track Drop-Off',
    'tracking.subtitle': 'Monitor your drop-off requests',
    'tracking.status.waiting': 'Waiting',
    'tracking.status.inTransit': 'In Transit',
    'tracking.status.received': 'Received',
    'tracking.status.sorting': 'Sorting',
    'tracking.status.completed': 'Completed',
    
    // Rewards
    'rewards.title': 'Eco Rewards',
    'rewards.subtitle': 'Redeem your BaruCoins for exclusive vouchers',
    'rewards.balance': 'Your Balance',
    'rewards.redeem': 'Redeem',
    'rewards.redeemed': 'Redeemed',
    'rewards.insufficient': 'Insufficient coins',
    
    // Dashboard
    'dashboard.title': 'Member Dashboard',
    'dashboard.welcome': 'Welcome back',
    'dashboard.stats': 'Your Stats',
    'dashboard.transactions': 'Recent Transactions',
    'dashboard.achievements': 'Achievements',
    
    // Footer
    'footer.about': 'About Baru Lagi',
    'footer.shop': 'Shop',
    'footer.support': 'Support',
    'footer.contact': 'Contact Us',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved',
    
    // Buttons
    'button.back': 'Back',
    'button.continue': 'Continue',
    'button.submit': 'Submit Drop Request',
    
    // Toast messages
    'toast.photoAdded': 'photo(s) added',
    'toast.photoRemoved': 'Photo removed',
    'toast.fillRequired': 'Please complete all required fields',
    'toast.success': 'Drop request submitted successfully!',
    'toast.bonusCoins': 'Bonus Coins',
    'toast.finalCoinsNote': 'Final coins awarded after sorting (3-7 days)',
  },
  id: {
    // Header & Navigation
    'nav.women': 'Wanita',
    'nav.men': 'Pria',
    'nav.kids': 'Anak',
    'nav.brands': 'Brand',
    'nav.impact': 'Dampak',
    'nav.partner': 'Jadi Partner',
    'nav.search': 'Cari...',
    'nav.cart': 'Keranjang',
    'nav.wishlist': 'Favorit',
    'nav.account': 'Akun',
    
    // Common
    'common.viewAll': 'Lihat Semua',
    'common.learnMore': 'Pelajari Lebih Lanjut',
    'common.shopNow': 'Belanja Sekarang',
    'common.addToCart': 'Tambah ke Keranjang',
    'common.buyNow': 'Beli Sekarang',
    'common.viewDetails': 'Lihat Detail',
    'common.back': 'Kembali',
    'common.next': 'Lanjut',
    'common.continue': 'Lanjutkan',
    'common.submit': 'Kirim',
    'common.cancel': 'Batal',
    'common.save': 'Simpan',
    'common.edit': 'Edit',
    'common.delete': 'Hapus',
    'common.close': 'Tutup',
    'common.search': 'Cari',
    'common.filter': 'Filter',
    'common.sort': 'Urutkan',
    'common.items': 'barang',
    'common.item': 'barang',
    'common.total': 'Total',
    'common.subtotal': 'Subtotal',
    'common.shipping': 'Pengiriman',
    'common.free': 'Gratis',
    'common.apply': 'Terapkan',
    
    // Homepage
    'home.hero.title': 'Fashion Sirkular untuk Indonesia',
    'home.hero.subtitle': 'Jual Kembali. Daur Ulang. Recycle.',
    'home.pillars.resale': 'Jual Kembali',
    'home.pillars.repurpose': 'Daur Ulang',
    'home.pillars.recycle': 'Recycle',
    'home.trending': 'Produk Trending',
    'home.impact.title': 'Dampak Kami',
    'home.partners': 'Brand Partner',
    
    // Product
    'product.size': 'Ukuran',
    'product.color': 'Warna',
    'product.condition': 'Kondisi',
    'product.brand': 'Brand',
    'product.category': 'Kategori',
    'product.description': 'Deskripsi',
    'product.details': 'Detail Produk',
    'product.addedToCart': 'Ditambahkan ke keranjang!',
    'product.addedToWishlist': 'Ditambahkan ke wishlist!',
    'product.removedFromWishlist': 'Dihapus dari wishlist',
    
    // Cart
    'cart.title': 'Keranjang Belanja',
    'cart.empty': 'Keranjang Anda kosong',
    'cart.continueShopping': 'Lanjut Belanja',
    'cart.checkout': 'Checkout',
    'cart.remove': 'Hapus',
    'cart.quantity': 'Jumlah',
    
    // Checkout
    'checkout.title': 'Checkout',
    'checkout.shippingInfo': 'Informasi Pengiriman',
    'checkout.paymentMethod': 'Metode Pembayaran',
    'checkout.orderSummary': 'Ringkasan Pesanan',
    'checkout.fullName': 'Nama Lengkap',
    'checkout.email': 'Alamat Email',
    'checkout.phone': 'Nomor Telepon',
    'checkout.address': 'Alamat',
    'checkout.city': 'Kota',
    'checkout.province': 'Provinsi',
    'checkout.postalCode': 'Kode Pos',
    'checkout.useEcoCoins': 'Gunakan Eco Coins',
    'checkout.ecoCoinsAvailable': 'Eco Coins Tersedia',
    'checkout.ecoCoinsToUse': 'Koin yang Digunakan',
    'checkout.discount': 'Diskon',
    'checkout.placeOrder': 'Buat Pesanan',
    'checkout.processing': 'Memproses...',
    
    // Search
    'search.title': 'Hasil Pencarian',
    'search.placeholder': 'Cari produk...',
    'search.noResults': 'Tidak ada hasil',
    'search.results': 'hasil untuk',
    'search.filters': 'Filter',
    'search.priceRange': 'Rentang Harga',
    'search.categories': 'Kategori',
    'search.brands': 'Brand',
    'search.condition': 'Kondisi',
    'search.clearFilters': 'Hapus Filter',
    
    // Wishlist
    'wishlist.title': 'Wishlist Saya',
    'wishlist.empty': 'Wishlist Anda kosong',
    'wishlist.addItems': 'Tambahkan produk favorit Anda ke wishlist',
    
    // Drop Off
    'drop.title': 'Drop Off Barang',
    'drop.subtitle': 'Kirim pakaian yang tidak terpakai dan dapatkan BaruCoin. Mudah, cepat, dan ramah lingkungan!',
    'drop.back': 'Kembali',
    'drop.estimated': 'Estimasi',
    'drop.coins': 'Koin',
    'drop.step1': 'Detail Barang',
    'drop.step2': 'Kategori',
    'drop.step3': 'Metode Drop',
    'drop.guidelines': 'Pedoman',
    'drop.whatCanDrop': 'Apa yang bisa didrop?',
    'drop.guideline1': 'Pakaian dalam kondisi baik & bersih',
    'drop.guideline2': 'Sepatu yang masih layak pakai',
    'drop.guideline3': 'Tas & aksesoris branded',
    'drop.guideline4': 'Pakaian anak-anak terawat',
    'drop.guideline5': 'Item olahraga berkualitas',
    'drop.howManyItems': 'Berapa banyak barang yang ingin didrop?',
    'drop.minMaxItems': 'Minimum 1 barang, maksimum 50 barang per drop',
    'drop.estimatedEarnings': 'Estimasi Penghasilan',
    'drop.instantBonus': 'Bonus Instant',
    'drop.finalAmountNote': 'Jumlah akhir tergantung kondisi, brand, dan kategori barang. Koin final diberikan setelah proses sorting (3-7 hari kerja).',
    'drop.uploadPhotos': 'Upload Foto Barang (Opsional)',
    'drop.photoDesc': 'Maksimal 5 foto, masing-masing max 10MB. Foto membantu proses verifikasi.',
    'drop.addPhoto': 'Tambah Foto',
    'drop.itemDescription': 'Deskripsi Barang (Opsional)',
    'drop.descriptionPlaceholder': 'Contoh: Beberapa kaos branded kondisi 90%, celana jeans vintage tahun 2020, dll...',
    'drop.descriptionHelper': 'Jelaskan kondisi atau detail khusus dari barang Anda',
    'drop.continueToCategories': 'Lanjutkan ke Kategori',
    'drop.selectCategories': 'Pilih Kategori Barang',
    'drop.categoriesHelper': 'Pilih semua kategori yang sesuai dengan barang yang akan didrop (bisa lebih dari satu)',
    'drop.categoriesSelected': 'Kategori Terpilih:',
    'drop.categories': 'kategori',
    'drop.categoryTipsTitle': '💡 Tips Pemilihan Kategori',
    'drop.categoryTips': 'Pilih kategori yang akurat untuk mempercepat proses sorting. Item branded atau limited edition biasanya mendapat nilai koin lebih tinggi!',
    'drop.selectDropMethod': 'Pilih Metode Drop',
    'drop.chooseMethod': 'Pilih Metode Drop-Off',
    'drop.recommended': 'Rekomendasi',
    'drop.location': 'Lokasi',
    'drop.verificationTime': 'Waktu Verifikasi',
    'drop.availability': 'Ketersediaan',
    'drop.serviceFee': 'Biaya Layanan:',
    'drop.free': 'Gratis',
    'drop.method.store.name': 'Drop di Toko Partner',
    'drop.method.store.short': 'Toko Partner',
    'drop.method.store.desc': 'Kunjungi lokasi partner kami di Jakarta',
    'drop.method.store.details': 'Minara Caraka, Jl. Gatot Subroto Kav. 18, Jakarta',
    'drop.method.store.time': 'Verifikasi instan',
    'drop.method.store.availability': 'Senin-Sabtu: 10:00 - 20:00',
    'drop.method.jnt.name': 'Drop di J&T Express',
    'drop.method.jnt.short': 'J&T Express',
    'drop.method.jnt.desc': 'Drop di J&T terdekat di seluruh Indonesia',
    'drop.method.jnt.details': 'Kami akan generate kode drop-off untuk Anda',
    'drop.method.jnt.time': 'Verifikasi 1-3 hari',
    'drop.method.jnt.availability': 'Tersedia di seluruh Indonesia',
    'drop.method.pickup.name': 'Layanan Penjemputan',
    'drop.method.pickup.short': 'Penjemputan',
    'drop.method.pickup.desc': 'Kami jemput dari rumah Anda',
    'drop.method.pickup.details': 'Tersedia di Jakarta, Bandung, Surabaya',
    'drop.method.pickup.time': 'Penjadwalan 2-5 hari',
    'drop.method.pickup.availability': 'Jadwal via WhatsApp',
    'drop.pickup.title': 'Detail Penjemputan',
    'drop.pickup.subtitle': 'Lengkapi data berikut untuk penjadwalan pickup',
    'drop.pickup.name': 'Nama Lengkap',
    'drop.pickup.phone': 'Nomor WhatsApp',
    'drop.pickup.address': 'Alamat Lengkap',
    'drop.pickup.addressPlaceholder': 'Jalan, Nomor Rumah, RT/RW, Kelurahan, Kecamatan, Kota',
    'drop.pickup.date': 'Tanggal Pickup yang Diinginkan',
    'drop.pickup.dateNote': 'Minimum H+2 dari hari ini',
    'drop.pickup.notes': 'Catatan untuk Kurir (Opsional)',
    'drop.pickup.notesPlaceholder': 'Contoh: Patokan rumah cat hijau, dekat alfamart',
    'drop.summary': 'Ringkasan Drop-Off',
    'drop.summary.items': 'Jumlah Barang:',
    'drop.summary.categories': 'Kategori:',
    'drop.summary.photos': 'Foto:',
    'drop.summary.noPhotos': 'Tidak ada',
    'drop.summary.method': 'Metode Drop:',
    'drop.summary.fee': 'Biaya Layanan:',
    'drop.summary.time': 'Waktu Verifikasi:',
    'drop.summary.totalEarnings': 'Estimasi Total Penghasilan:',
    'drop.summary.includes': 'Termasuk',
    'drop.summary.instantBonus': 'bonus instant',
    
    // Categories
    'category.tops': 'Tops & Kemeja',
    'category.jeans': 'Jeans & Celana',
    'category.dresses': 'Dress & Rok',
    'category.kidswear': 'Pakaian Anak',
    'category.bags': 'Tas',
    'category.shoes': 'Sepatu',
    'category.accessories': 'Aksesoris',
    'category.sportswear': 'Pakaian Olahraga',
    
    // Tracking
    'tracking.title': 'Lacak Drop-Off',
    'tracking.subtitle': 'Monitor permintaan drop-off Anda',
    'tracking.status.waiting': 'Menunggu',
    'tracking.status.inTransit': 'Dalam Perjalanan',
    'tracking.status.received': 'Diterima',
    'tracking.status.sorting': 'Sorting',
    'tracking.status.completed': 'Selesai',
    
    // Rewards
    'rewards.title': 'Eco Rewards',
    'rewards.subtitle': 'Tukar BaruCoin Anda untuk voucher eksklusif',
    'rewards.balance': 'Saldo Anda',
    'rewards.redeem': 'Tukar',
    'rewards.redeemed': 'Ditukar',
    'rewards.insufficient': 'Koin tidak cukup',
    
    // Dashboard
    'dashboard.title': 'Dashboard Member',
    'dashboard.welcome': 'Selamat datang kembali',
    'dashboard.stats': 'Statistik Anda',
    'dashboard.transactions': 'Transaksi Terbaru',
    'dashboard.achievements': 'Pencapaian',
    
    // Footer
    'footer.about': 'Tentang Baru Lagi',
    'footer.shop': 'Belanja',
    'footer.support': 'Bantuan',
    'footer.contact': 'Hubungi Kami',
    'footer.follow': 'Ikuti Kami',
    'footer.rights': 'Hak cipta dilindungi',
    
    // Buttons
    'button.back': 'Kembali',
    'button.continue': 'Lanjutkan',
    'button.submit': 'Kirim Drop Request',
    
    // Toast messages
    'toast.photoAdded': 'foto ditambahkan',
    'toast.photoRemoved': 'Foto dihapus',
    'toast.fillRequired': 'Lengkapi semua data yang diperlukan',
    'toast.success': 'Drop request berhasil dikirim!',
    'toast.bonusCoins': 'Bonus Koin',
    'toast.finalCoinsNote': 'Koin final akan diberikan setelah sorting (3-7 hari)',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('baruLagiLanguage');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('baruLagiLanguage', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
