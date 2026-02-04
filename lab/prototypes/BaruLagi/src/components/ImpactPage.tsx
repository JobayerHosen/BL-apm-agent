import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Droplets, Leaf, ShoppingBag, Users, TrendingUp, Building2, Recycle, Sparkles, Target, Award, Heart, MapPin, Globe, Factory, TreePine } from 'lucide-react';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ImpactPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export function ImpactPage({ onNavigate }: ImpactPageProps) {
  const stats = {
    totalItems: 52847,
    waterSaved: 142500000,
    co2Reduced: 289000,
    activeUsers: 125000,
    partnerBrands: 30,
    itemsThisMonth: 4823,
  };

  // Indonesian cities with impact
  const cityImpact = [
    { city: 'Jakarta', items: 18547, percentage: 35 },
    { city: 'Surabaya', items: 8912, percentage: 17 },
    { city: 'Bandung', items: 7324, percentage: 14 },
    { city: 'Yogyakarta', items: 5234, percentage: 10 },
    { city: 'Semarang', items: 4156, percentage: 8 },
    { city: 'Lainnya', items: 8674, percentage: 16 }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Indonesian Context */}
      <section className="relative bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/95 to-[#3B9EFF]/90 py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '60px 60px'
            }}
          />
        </div>

        <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="mb-6 bg-[#BFFF00] text-black border-0 px-6 py-2.5">
                <Sparkles className="h-4 w-4 mr-2" />
                Dampak Lingkungan Kami
              </Badge>
              
              <h1 className="text-white mb-6" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1.1 }}>
                Bersama Membangun
                <br />
                <span className="text-[#BFFF00]">Indonesia Berkelanjutan</span>
              </h1>
              
              <p className="text-white/90 text-xl max-w-3xl mx-auto leading-relaxed">
                Dari Jakarta hingga Surabaya, kita bersama mentransformasi industri fashion Indonesia menjadi ekosistem sirkular yang berkelanjutan—satu pilihan sadar pada satu waktu.
              </p>
            </div>

            {/* Quick Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: '52K+', label: 'Barang Tersirkulasi' },
                { value: '142M', label: 'Liter Air Diselamatkan' },
                { value: '289', label: 'Ton CO₂ Dikurangi' },
                { value: '125K+', label: 'Anggota Aktif' }
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/20"
                >
                  <p className="text-[#BFFF00] mb-1" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>
                    {stat.value}
                  </p>
                  <p className="text-white/80 text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        {/* Environmental Impact - Indonesian Context */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-green-100 text-green-700 border-0 px-5 py-2">
              <TreePine className="h-4 w-4 mr-2" />
              Dampak Lingkungan
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Kontribusi Nyata untuk
              <br />
              <span className="text-[#3B9EFF]">Alam Indonesia</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 border-2 border-blue-100 hover:border-[#3B9EFF] hover:shadow-2xl transition-all group">
                <div className="w-20 h-20 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/80 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Droplets className="h-10 w-10 text-white" />
                </div>
                <p className="text-[#3B9EFF] mb-2" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>
                  142M
                </p>
                <p className="mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Liter Air Dihemat</p>
                <p className="text-black/70 leading-relaxed mb-4">
                  Setara dengan kebutuhan air minum <span className="text-[#3B9EFF]" style={{ fontWeight: 600 }}>189.000 keluarga Indonesia</span> selama sebulan
                </p>
                <div className="pt-4 border-t border-black/10">
                  <p className="text-xs text-black/60">
                    💧 Cukup untuk mengisi Waduk Jatiluhur sebanyak 0.2%
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-8 border-2 border-green-100 hover:border-green-500 hover:shadow-2xl transition-all group">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Leaf className="h-10 w-10 text-white" />
                </div>
                <p className="text-green-600 mb-2" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>
                  289
                </p>
                <p className="mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Ton CO₂ Dikurangi</p>
                <p className="text-black/70 leading-relaxed mb-4">
                  Setara dengan menanam <span className="text-green-600" style={{ fontWeight: 600 }}>17.340 pohon</span> di hutan Indonesia
                </p>
                <div className="pt-4 border-t border-black/10">
                  <p className="text-xs text-black/60">
                    🌳 Atau menyelamatkan 0.5 hektar hutan tropis
                  </p>
                </div>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 border-2 border-purple-100 hover:border-purple-500 hover:shadow-2xl transition-all group">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <Recycle className="h-10 w-10 text-white" />
                </div>
                <p className="text-purple-600 mb-2" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>
                  52K+
                </p>
                <p className="mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Barang Fashion Tersirkulasi</p>
                <p className="text-black/70 leading-relaxed mb-4">
                  Mencegah <span className="text-purple-600" style={{ fontWeight: 600 }}>39 ton limbah tekstil</span> berakhir di TPA
                </p>
                <div className="pt-4 border-t border-black/10">
                  <p className="text-xs text-black/60">
                    ♻️ Kurangi beban TPA Bantar Gebang & Piyungan
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Visual Impact with Image */}
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1610906242739-7a3b50162b0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWElMjBuYXR1cmUlMjBncmVlbnxlbnwxfHx8fDE3NjI3NTUyMTF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Indonesia nature"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <p className="text-sm mb-2 text-white/80">Melindungi Keindahan Alam</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                    Nusantara yang Lestari
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="mb-6" style={{ fontSize: '2rem', fontWeight: 900 }}>
                Dampak Nyata di Seluruh Indonesia
              </h3>
              <p className="text-black/70 text-lg leading-relaxed mb-6">
                Setiap barang yang dipilih dari Baru Lagi berkontribusi langsung untuk melindungi sumber daya alam Indonesia yang berharga.
              </p>
              <div className="space-y-4">
                {[
                  {
                    icon: '💧',
                    title: 'Hemat Air Bersih',
                    desc: 'Mengurangi konsumsi air untuk produksi tekstil baru'
                  },
                  {
                    icon: '🌱',
                    title: 'Kurangi Emisi Karbon',
                    desc: 'Turunkan jejak karbon industri fashion Indonesia'
                  },
                  {
                    icon: '🗑️',
                    title: 'Kurangi Limbah',
                    desc: 'Cegah tekstil menumpuk di tempat pembuangan akhir'
                  },
                  {
                    icon: '🏭',
                    title: 'Produksi Berkelanjutan',
                    desc: 'Dukung praktik manufaktur ramah lingkungan'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <p style={{ fontWeight: 700 }} className="mb-1">{item.title}</p>
                      <p className="text-sm text-black/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Indonesian Cities Impact */}
        <section className="mb-24 bg-gradient-to-b from-gray-50 to-white py-16 -mx-4 px-4 md:mx-0 md:px-0 md:rounded-3xl">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-[#3B9EFF]/10 text-[#3B9EFF] border-0 px-5 py-2">
              <MapPin className="h-4 w-4 mr-2" />
              Jangkauan Nasional
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Dampak di Kota-kota
              <br />
              <span className="text-[#3B9EFF]">Besar Indonesia</span>
            </h2>
            <p className="text-black/70 text-lg max-w-2xl mx-auto">
              Komunitas Baru Lagi tersebar dari Sabang sampai Merauke
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1725003271239-97bd6b1677e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxKYWthcnRhJTIwSW5kb25lc2lhJTIwY2l0eXxlbnwxfHx8fDE3NjI3NTUyMTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Jakarta Indonesia"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <p style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                    🇮🇩 Dari Jakarta ke Seluruh Nusantara
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="space-y-5">
                {cityImpact.map((city, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-[#3B9EFF]" />
                        <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{city.city}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[#3B9EFF]" style={{ fontWeight: 700 }}>
                          {city.items.toLocaleString('id-ID')}
                        </span>
                        <span className="text-black/50 text-sm ml-2">barang</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div 
                        className="bg-gradient-to-r from-[#3B9EFF] to-[#3B9EFF]/80 h-3 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${city.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-[#BFFF00]/10 rounded-2xl border-2 border-[#BFFF00]/30">
                <p className="text-sm text-black/70 mb-2">
                  <span className="text-black" style={{ fontWeight: 700 }}>📍 Hadir di 34 Provinsi</span>
                </p>
                <p className="text-sm text-black/60">
                  Dari Aceh hingga Papua, kita bersama membangun ekonomi sirkular fashion Indonesia
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Community & Local Stories */}
        <section className="mb-24">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-[#BFFF00]/20 text-black border-[#BFFF00] px-5 py-2">
              <Users className="h-4 w-4 mr-2" />
              Komunitas Kita
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Gerakan Fashion Berkelanjutan
              <br />
              <span className="text-[#3B9EFF]">Anak Bangsa</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 border-2 border-black/5 hover:shadow-2xl transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-[#3B9EFF] to-[#3B9EFF]/80 rounded-2xl flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <p className="text-[#3B9EFF] mb-2" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                  125K+
                </p>
                <p className="mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Anggota Aktif</p>
                <p className="text-black/70 leading-relaxed">
                  Generasi muda Indonesia yang peduli lingkungan dan fashion berkelanjutan
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-8 border-2 border-black/5 hover:shadow-2xl transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-[#BFFF00] to-[#BFFF00]/80 rounded-2xl flex items-center justify-center mb-6">
                  <Building2 className="h-8 w-8 text-black" />
                </div>
                <p className="text-black mb-2" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                  30+
                </p>
                <p className="mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Brand Lokal Partner</p>
                <p className="text-black/70 leading-relaxed">
                  Brand fashion Indonesia terkemuka mendukung ekonomi sirkular
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="p-8 border-2 border-black/5 hover:shadow-2xl transition-all">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <p className="text-green-600 mb-2" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>
                  98%
                </p>
                <p className="mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Tingkat Kepuasan</p>
                <p className="text-black/70 leading-relaxed">
                  Anggota puas dengan pengalaman belanja berkelanjutan mereka
                </p>
              </Card>
            </motion.div>
          </div>
        </section>

        {/* Indonesian Fashion Heritage */}
        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 bg-amber-100 text-amber-800 border-0 px-5 py-2">
                <Heart className="h-4 w-4 mr-2" />
                Warisan Budaya
              </Badge>
              <h3 className="mb-6" style={{ fontSize: '2rem', fontWeight: 900 }}>
                Melestarikan Kearifan
                <br />
                <span className="text-[#3B9EFF]">Fashion Indonesia</span>
              </h3>
              <p className="text-black/70 text-lg leading-relaxed mb-6">
                Dari batik hingga tenun, kami bantu sirkulasi dan pelestarian warisan fashion Nusantara dengan cara modern dan berkelanjutan.
              </p>
              <ul className="space-y-4">
                {[
                  'Mendukung pengrajin tekstil tradisional lokal',
                  'Memberikan kehidupan baru pada batik & tenun vintage',
                  'Edukasi generasi muda tentang fashion heritage',
                  'Kolaborasi dengan desainer lokal untuk repurpose'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-[#3B9EFF]/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-[#3B9EFF] rounded-full" />
                    </div>
                    <span className="text-black/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1680345575909-99633d4b6f46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBmYXNoaW9ufGVufDF8fHx8MTc2Mjc1NTIxMHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Indonesian batik fashion"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                  <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                    Batik, Tenun & Warisan Nusantara
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* How We Create Impact - Indonesian Style */}
        <section className="mb-24 py-16 bg-gradient-to-br from-gray-50 via-white to-gray-50 -mx-4 px-4 md:mx-0 md:px-0 md:rounded-3xl">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-[#3B9EFF]/10 text-[#3B9EFF] border-0 px-5 py-2">
              <Recycle className="h-4 w-4 mr-2" />
              Proses Sirkular
            </Badge>
            <h2 className="mb-4" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Tiga Pilar Kami
            </h2>
            <p className="text-black/70 text-lg">
              Setiap barang mengikuti perjalanan berkelanjutan
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Recycle,
                number: '01',
                title: 'Resale',
                subtitle: 'Jual Beli Preloved',
                description: 'Barang preloved diautentikasi, dibersihkan, dan siap untuk pemilik baru',
                color: 'from-[#3B9EFF] to-[#3B9EFF]/80',
                bgColor: 'bg-[#3B9EFF]/5'
              },
              {
                icon: Leaf,
                number: '02',
                title: 'Repurpose',
                subtitle: 'Transformasi Kreatif',
                description: 'Material lama disulap menjadi fashion unik oleh desainer lokal Indonesia',
                color: 'from-[#BFFF00] to-[#BFFF00]/80',
                bgColor: 'bg-[#BFFF00]/10'
              },
              {
                icon: Heart,
                number: '03',
                title: 'Recycle',
                subtitle: 'Daur Ulang Bertanggung Jawab',
                description: 'Tekstil akhir masa pakai didaur ulang menjadi material baru',
                color: 'from-green-500 to-green-600',
                bgColor: 'bg-green-50'
              }
            ].map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * idx }}
                >
                  <Card className={`p-8 border-2 border-black/5 hover:border-black/10 hover:shadow-2xl transition-all ${step.bgColor}`}>
                    <div className="flex items-start justify-between mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <span className="text-black/20" style={{ fontSize: '3rem', fontWeight: 900, lineHeight: 1 }}>
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mb-2" style={{ fontSize: '1.5rem', fontWeight: 900 }}>{step.title}</h3>
                    <p className="text-sm text-black/60 mb-4">{step.subtitle}</p>
                    <p className="text-black/70 leading-relaxed">{step.description}</p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Growth Stats */}
        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-8 border-2 border-black/5 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-[#3B9EFF] rounded-2xl flex items-center justify-center">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 900 }}>
                  Pertumbuhan Bulanan
                </h2>
              </div>
              <div className="space-y-6">
                {[
                  { label: 'Pengguna Baru', value: '+28%', percentage: 78 },
                  { label: 'Barang Terjual', value: '+35%', percentage: 85 },
                  { label: 'Partnership', value: '+42%', percentage: 92 }
                ].map((stat, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-black/70">{stat.label}</span>
                      <span className="text-[#3B9EFF]" style={{ fontWeight: 700 }}>{stat.value}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <motion.div 
                        className="bg-gradient-to-r from-[#3B9EFF] to-[#3B9EFF]/80 h-3 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stat.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: idx * 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8 border-2 border-black/5 hover:shadow-xl transition-shadow bg-gradient-to-br from-[#BFFF00]/5 to-white">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-14 h-14 bg-[#BFFF00] rounded-2xl flex items-center justify-center">
                  <Target className="h-7 w-7 text-black" />
                </div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 900 }}>
                  Target 2025
                </h2>
              </div>
              <div className="space-y-6">
                {[
                  { icon: '💧', label: 'Air Diselamatkan', target: '200M+ Liter' },
                  { icon: '🌳', label: 'Setara Pohon Ditanam', target: '25.000+ Pohon' },
                  { icon: '👥', label: 'Anggota Komunitas', target: '200K+ Orang' },
                  { icon: '🏪', label: 'Brand Partner', target: '50+ Brand' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-xl border border-black/5">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-black/70">{item.label}</span>
                    </div>
                    <span className="text-black" style={{ fontWeight: 700 }}>{item.target}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <motion.div
          className="bg-gradient-to-br from-[#3B9EFF] via-[#3B9EFF]/95 to-[#3B9EFF]/90 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFFF00]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <Badge className="mb-6 bg-[#BFFF00] text-black border-0 px-6 py-2.5">
              <Sparkles className="h-4 w-4 mr-2" />
              Yuk Gabung!
            </Badge>
            <h2 className="text-white mb-6" style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 900 }}>
              Jadilah Bagian dari Solusi
            </h2>
            <p className="text-white/90 mb-10 max-w-2xl mx-auto text-xl leading-relaxed">
              Setiap pembelian di Baru Lagi adalah kontribusi nyata untuk masa depan fashion Indonesia yang lebih berkelanjutan. Mulai perjalanan fashion sirkular kamu hari ini.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-[#BFFF00] text-black hover:bg-[#BFFF00]/90 shadow-2xl"
                onClick={() => onNavigate('shop-women')}
              >
                <ShoppingBag className="mr-2 h-5 w-5" />
                Mulai Belanja
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-[#3B9EFF]"
                onClick={() => onNavigate('partner')}
              >
                Jadi Partner
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
