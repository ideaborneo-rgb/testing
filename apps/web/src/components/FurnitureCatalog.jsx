
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, MessageCircle, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const FurnitureCatalog = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStyle, setSelectedStyle] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const products = [
    {
      id: 1,
      name: 'Meja Makan Minimalis Jati',
      category: 'Meja',
      style: 'Minimalis',
      material: 'Kayu Jati Premium',
      price: 'Rp 8.500.000',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200',
      description: 'Meja makan 6 kursi dengan finishing natural'
    },
    {
      id: 2,
      name: 'Kursi Tamu Japandi',
      category: 'Kursi',
      style: 'Japandi',
      material: 'Kayu Mahoni & Fabric',
      price: 'Rp 4.200.000',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7',
      description: 'Set kursi tamu 3+2+1 dengan bantal empuk'
    },
    {
      id: 3,
      name: 'Lemari Pakaian Sliding Modern',
      category: 'Lemari',
      style: 'Modern',
      material: 'Kayu Meranti & Kaca',
      price: 'Rp 12.000.000',
      image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2',
      description: 'Lemari 3 pintu sliding dengan cermin'
    },
    {
      id: 4,
      name: 'Ranjang King Size Industrial',
      category: 'Ranjang',
      style: 'Industrial',
      material: 'Kayu Jati & Metal',
      price: 'Rp 9.800.000',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
      description: 'Ranjang king dengan headboard unik'
    },
    {
      id: 5,
      name: 'Kitchen Set L-Shape',
      category: 'Kitchen Set',
      style: 'Modern',
      material: 'HPL & Granit',
      price: 'Rp 25.000.000',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba',
      description: 'Kitchen set lengkap dengan island counter'
    },
    {
      id: 6,
      name: 'Meja Kerja Minimalis',
      category: 'Meja',
      style: 'Minimalis',
      material: 'Kayu Sungkai',
      price: 'Rp 3.500.000',
      image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd',
      description: 'Meja kerja dengan laci dan rak buku'
    },
    {
      id: 7,
      name: 'Kursi Makan Scandinavian',
      category: 'Kursi',
      style: 'Japandi',
      material: 'Kayu Beech & Fabric',
      price: 'Rp 1.800.000',
      image: 'https://images.unsplash.com/photo-1503602642458-232111445657',
      description: 'Set 4 kursi makan dengan desain elegan'
    },
    {
      id: 8,
      name: 'Rak TV Floating Modern',
      category: 'Custom Interior',
      style: 'Modern',
      material: 'Kayu Jati & HPL',
      price: 'Rp 6.500.000',
      image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571',
      description: 'Rak TV gantung dengan storage tersembunyi'
    },
    {
      id: 9,
      name: 'Lemari Hias Display',
      category: 'Lemari',
      style: 'Modern',
      material: 'Kayu Jati & Kaca',
      price: 'Rp 7.200.000',
      image: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a',
      description: 'Lemari display dengan lampu LED'
    },
    {
      id: 10,
      name: 'Sofa L-Shape Premium',
      category: 'Kursi',
      style: 'Modern',
      material: 'Kayu Jati & Kulit Sintetis',
      price: 'Rp 15.500.000',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
      description: 'Sofa L besar dengan bantal empuk'
    },
    {
      id: 11,
      name: 'Meja Konsol Minimalis',
      category: 'Meja',
      style: 'Minimalis',
      material: 'Kayu Mahoni',
      price: 'Rp 2.800.000',
      image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7',
      description: 'Meja konsol dengan laci dan cermin'
    },
    {
      id: 12,
      name: 'Partisi Ruangan Custom',
      category: 'Custom Interior',
      style: 'Japandi',
      material: 'Kayu Jati & Rotan',
      price: 'Rp 5.500.000',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace',
      description: 'Partisi dekoratif dengan motif anyaman'
    }
  ];

  const categories = ['all', 'Meja', 'Kursi', 'Lemari', 'Ranjang', 'Kitchen Set', 'Custom Interior'];
  const styles = ['all', 'Japandi', 'Minimalis', 'Modern', 'Industrial'];

  const filteredProducts = useMemo(() => {
    let filtered = products;

    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.material.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (selectedStyle !== 'all') {
      filtered = filtered.filter(product => product.style === selectedStyle);
    }

    if (sortBy === 'price-low') {
      filtered = [...filtered].sort((a, b) => {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceA - priceB;
      });
    } else if (sortBy === 'price-high') {
      filtered = [...filtered].sort((a, b) => {
        const priceA = parseInt(a.price.replace(/\D/g, ''));
        const priceB = parseInt(b.price.replace(/\D/g, ''));
        return priceB - priceA;
      });
    }

    return filtered;
  }, [searchQuery, selectedCategory, selectedStyle, sortBy]);

  const handleWhatsApp = (product) => {
    const message = `Halo IDEABORNEO, saya tertarik dengan ${product.name}. Bisa minta info lebih lanjut?`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="catalog" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-[hsl(40,49%,57%)] font-semibold text-sm uppercase tracking-wider">Katalog Furniture</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[hsl(0,0%,12%)] mt-4 mb-6">
            Koleksi Furniture Premium Kami
          </h2>
          <p className="text-lg text-[hsl(0,0%,35%)] leading-relaxed">
            Temukan furniture berkualitas dengan desain custom sesuai kebutuhan Anda
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 space-y-6"
        >
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[hsl(0,0%,35%)]" />
            <Input
              type="text"
              placeholder="Cari furniture atau material..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 text-lg border-2 border-[hsl(40,20%,80%)] focus:border-[hsl(24,35%,39%)] rounded-xl bg-white text-gray-900"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex justify-center">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full max-w-4xl">
              <TabsList className="grid grid-cols-3 lg:grid-cols-7 w-full bg-[hsl(40,30%,95%)] p-1 rounded-xl">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="data-[state=active]:bg-[hsl(24,35%,39%)] data-[state=active]:text-white rounded-lg"
                  >
                    {category === 'all' ? 'Semua' : category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Style & Sort Filters */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-[hsl(0,0%,35%)]" />
              <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                <SelectTrigger className="w-[180px] border-2 border-[hsl(40,20%,80%)]">
                  <SelectValue placeholder="Pilih Gaya" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Gaya</SelectItem>
                  {styles.filter(s => s !== 'all').map((style) => (
                    <SelectItem key={style} value={style}>{style}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] border-2 border-[hsl(40,20%,80%)]">
                <SelectValue placeholder="Urutkan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Terbaru</SelectItem>
                <SelectItem value="price-low">Harga Terendah</SelectItem>
                <SelectItem value="price-high">Harga Tertinggi</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group bg-white rounded-2xl border-2 border-[hsl(40,20%,80%)] hover:border-[hsl(24,35%,39%)] shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden bg-[hsl(40,30%,95%)]">
                <img
                  src={product.image}
                  alt={`${product.name} - ${product.description}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white text-sm">{product.description}</p>
                  </div>
                </div>
                <Badge className="absolute top-4 right-4 bg-[hsl(40,49%,57%)] text-white border-0">
                  {product.style}
                </Badge>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="mb-3">
                  <Badge variant="outline" className="text-xs border-[hsl(24,35%,39%)] text-[hsl(24,35%,39%)]">
                    {product.category}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-[hsl(0,0%,12%)] mb-2 line-clamp-2">
                  {product.name}
                </h3>
                <p className="text-sm text-[hsl(0,0%,35%)] mb-4">{product.material}</p>
                <div className="flex items-baseline justify-between mb-4">
                  <span className="text-xs text-[hsl(0,0%,35%)]">Mulai dari</span>
                  <span className="text-xl font-bold text-[hsl(24,35%,39%)]">{product.price}</span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-[hsl(24,35%,39%)] text-[hsl(24,35%,39%)] hover:bg-[hsl(24,35%,39%)] hover:text-white"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Detail
                  </Button>
                  <Button
                    onClick={() => handleWhatsApp(product)}
                    size="sm"
                    className="flex-1 bg-[hsl(40,49%,57%)] hover:bg-[hsl(40,49%,47%)] text-white"
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-xl text-[hsl(0,0%,35%)]">Tidak ada produk yang sesuai dengan filter Anda</p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FurnitureCatalog;
