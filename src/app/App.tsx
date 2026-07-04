import { useState, useMemo } from "react";
import {
  ShoppingCart,
  Search,
  X,
  Star,
  Zap,
  ChevronRight,
  Minus,
  Plus,
  Trash2,
  Heart,
  Menu,
  Truck,
  Shield,
  RotateCcw,
  Headphones,
  Smartphone,
  Laptop,
  Camera,
  Tv,
  Watch,
  Speaker,
  Tag,
  MapPin,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  badgeColor?: string;
  specs: string[];
  inStock: boolean;
};

type CartItem = Product & { qty: number };

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    category: "Smartphone",
    price: 18999000,
    originalPrice: 21999000,
    rating: 4.9,
    reviews: 2847,
    image: "https://images.unsplash.com/photo-1611791484670-ce19b801d192?w=600&h=600&fit=crop&auto=format",
    badge: "Terlaris",
    badgeColor: "bg-amber-500",
    specs: ["A17 Pro Chip", "48MP Pro Camera", "Titanium Frame"],
    inStock: true,
  },
  {
    id: 2,
    name: "MacBook Air M3",
    brand: "Apple",
    category: "Laptop",
    price: 22499000,
    originalPrice: 24999000,
    rating: 4.8,
    reviews: 1563,
    image: "https://images.unsplash.com/photo-1562907550-096d3bf9b25c?w=600&h=600&fit=crop&auto=format",
    badge: "Baru",
    badgeColor: "bg-cyan-500",
    specs: ["Apple M3 Chip", "8GB RAM", "256GB SSD", "18hr Battery"],
    inStock: true,
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphone",
    price: 5499000,
    originalPrice: 6999000,
    rating: 4.9,
    reviews: 4211,
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&h=600&fit=crop&auto=format",
    badge: "Diskon 21%",
    badgeColor: "bg-red-500",
    specs: ["ANC Terbaik", "30hr Battery", "LDAC Hi-Res"],
    inStock: true,
  },
  {
    id: 4,
    name: "Sony Alpha A7 IV",
    brand: "Sony",
    category: "Kamera",
    price: 38750000,
    rating: 4.8,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1618228123700-a1c948bb2bd1?w=600&h=600&fit=crop&auto=format",
    badge: "Pro Pick",
    badgeColor: "bg-violet-500",
    specs: ["33MP Full-Frame", "4K 60fps Video", "759 AF Points"],
    inStock: true,
  },
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    category: "Smartphone",
    price: 20999000,
    originalPrice: 23499000,
    rating: 4.7,
    reviews: 3108,
    image: "https://images.unsplash.com/photo-1621208586877-be0c9bc8a7c5?w=600&h=600&fit=crop&auto=format",
    badge: "Diskon 11%",
    badgeColor: "bg-red-500",
    specs: ["Snapdragon 8 Gen 3", "200MP Camera", "S Pen Included"],
    inStock: true,
  },
  {
    id: 6,
    name: "iPad Pro M4 13\"",
    brand: "Apple",
    category: "Tablet",
    price: 19499000,
    rating: 4.8,
    reviews: 1247,
    image: "https://images.unsplash.com/photo-1584651432430-7e1ac8303a0a?w=600&h=600&fit=crop&auto=format",
    badge: "Baru",
    badgeColor: "bg-cyan-500",
    specs: ["Apple M4 Chip", "Ultra Retina XDR", "Tandem OLED"],
    inStock: false,
  },
  {
    id: 7,
    name: "Apple Watch Ultra 2",
    brand: "Apple",
    category: "Smartwatch",
    price: 12999000,
    originalPrice: 14999000,
    rating: 4.7,
    reviews: 983,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=600&fit=crop&auto=format",
    badge: "Diskon 13%",
    badgeColor: "bg-red-500",
    specs: ["Titanium 49mm", "GPS + Cellular", "60hr Battery"],
    inStock: true,
  },
  {
    id: 8,
    name: "JBL Charge 5",
    brand: "JBL",
    category: "Speaker",
    price: 2199000,
    originalPrice: 2999000,
    rating: 4.6,
    reviews: 5621,
    image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&h=600&fit=crop&auto=format",
    badge: "Diskon 27%",
    badgeColor: "bg-red-500",
    specs: ["IP67 Waterproof", "20hr Playtime", "Powerbank Mode"],
    inStock: true,
  },
  {
    id: 9,
    name: "Dell XPS 15 OLED",
    brand: "Dell",
    category: "Laptop",
    price: 31499000,
    rating: 4.6,
    reviews: 744,
    image: "https://images.unsplash.com/photo-1414509613498-f53000d3d2c1?w=600&h=600&fit=crop&auto=format",
    specs: ["Core i9-14900H", "32GB DDR5", "3.5K OLED Display"],
    inStock: true,
  },
  {
    id: 10,
    name: "Jabra Evolve2 85",
    brand: "Jabra",
    category: "Headphone",
    price: 6249000,
    originalPrice: 7499000,
    rating: 4.5,
    reviews: 1328,
    image: "https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=600&h=600&fit=crop&auto=format",
    badge: "Diskon 17%",
    badgeColor: "bg-red-500",
    specs: ["Hybrid ANC", "37hr Battery", "MultiSensor Voice"],
    inStock: true,
  },
  {
    id: 11,
    name: "Samsung QLED 4K 65\"",
    brand: "Samsung",
    category: "TV",
    price: 18750000,
    originalPrice: 22500000,
    rating: 4.7,
    reviews: 2019,
    image: "https://images.unsplash.com/photo-1702390740712-ce6daf1673be?w=600&h=600&fit=crop&auto=format",
    badge: "Diskon 17%",
    badgeColor: "bg-red-500",
    specs: ["Neo QLED 8K AI", "144Hz Gaming", "Dolby Atmos"],
    inStock: true,
  },
  {
    id: 12,
    name: "Fujifilm X-T5",
    brand: "Fujifilm",
    category: "Kamera",
    price: 27200000,
    rating: 4.8,
    reviews: 661,
    image: "https://images.unsplash.com/photo-1576400883215-7083980b6193?w=600&h=600&fit=crop&auto=format",
    badge: "Pro Pick",
    badgeColor: "bg-violet-500",
    specs: ["40MP APS-C Sensor", "6.2K Video", "Classic Film Sim"],
    inStock: true,
  },
];

const CATEGORIES = [
  { key: "Semua", icon: <Tag size={15} />, count: PRODUCTS.length },
  { key: "Smartphone", icon: <Smartphone size={15} />, count: PRODUCTS.filter(p => p.category === "Smartphone").length },
  { key: "Laptop", icon: <Laptop size={15} />, count: PRODUCTS.filter(p => p.category === "Laptop").length },
  { key: "Headphone", icon: <Headphones size={15} />, count: PRODUCTS.filter(p => p.category === "Headphone").length },
  { key: "Kamera", icon: <Camera size={15} />, count: PRODUCTS.filter(p => p.category === "Kamera").length },
  { key: "TV", icon: <Tv size={15} />, count: PRODUCTS.filter(p => p.category === "TV").length },
  { key: "Smartwatch", icon: <Watch size={15} />, count: PRODUCTS.filter(p => p.category === "Smartwatch").length },
  { key: "Speaker", icon: <Speaker size={15} />, count: PRODUCTS.filter(p => p.category === "Speaker").length },
  { key: "Tablet", icon: <Smartphone size={15} />, count: PRODUCTS.filter(p => p.category === "Tablet").length },
];

function formatRupiah(n: number) {
  return "Rp " + n.toLocaleString("id-ID");
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          className={i < Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-white/10 fill-white/10"}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState("populer");

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (activeCategory !== "Semua") list = list.filter(p => p.category === activeCategory);
    if (search.trim()) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (sortBy === "termurah") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "termahal") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [activeCategory, search, sortBy]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function addToCart(product: Product) {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  }

  function updateQty(id: number, delta: number) {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  }

  function removeFromCart(id: number) {
    setCart(prev => prev.filter(i => i.id !== id));
  }

  function toggleWishlist(id: number) {
    setWishlist(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Zap size={16} className="text-background fill-background" />
            </div>
            <span
              className="text-lg font-bold tracking-tight text-foreground"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              volt<span className="text-primary">store</span>
            </span>
          </a>

          {/* Search bar desktop */}
          <div className="flex-1 max-w-xl hidden md:block">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Cari produk, merek, kategori..."
                className="w-full bg-secondary border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 md:hidden" />

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              onClick={() => setSearchOpen(s => !s)}
            >
              <Search size={18} />
            </button>
            <button
              className="relative p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-primary text-background text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(s => !s)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <button className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-background text-sm font-semibold hover:bg-primary/90 transition-colors">
              Masuk
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <div className="md:hidden px-4 pb-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Cari produk..."
                className="w-full bg-secondary border border-border rounded-lg pl-9 pr-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors"
                value={search}
                onChange={e => setSearch(e.target.value)}
                autoFocus
              />
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-background">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 60% 50%, rgba(0,200,255,0.15) 0%, transparent 70%), radial-gradient(ellipse 50% 80% at 10% 80%, rgba(245,158,11,0.08) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6 tracking-wide uppercase">
              <Zap size={11} className="fill-primary" />
              Flash Sale — Hemat hingga 30%
            </div>
            <h1
              className="text-4xl md:text-6xl font-black text-foreground leading-tight mb-4"
              style={{ fontFamily: "'Outfit', sans-serif", letterSpacing: "-0.02em" }}
            >
              Teknologi<br />
              <span className="text-primary">Terdepan</span><br />
              Di Genggamanmu
            </h1>
            <p className="text-muted-foreground text-base md:text-lg mb-8 max-w-md leading-relaxed">
              Temukan ribuan produk elektronik original dengan garansi resmi, pengiriman ekspres, dan harga terbaik.
            </p>
            <div className="flex items-center gap-3">
              <button
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-background text-sm font-bold hover:bg-primary/90 transition-all hover:shadow-[0_0_24px_rgba(0,200,255,0.3)]"
                onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
              >
                Belanja Sekarang
                <ChevronRight size={16} />
              </button>
              <button className="px-6 py-3 rounded-xl border border-border text-foreground text-sm font-semibold hover:border-primary/40 hover:bg-secondary transition-colors">
                Lihat Promo
              </button>
            </div>
            <div className="mt-10 flex items-center gap-8">
              {[
                { n: "50K+", label: "Produk" },
                { n: "4.9★", label: "Rating" },
                { n: "1 Juta+", label: "Pelanggan" },
              ].map(s => (
                <div key={s.n}>
                  <div className="text-xl font-black text-foreground" style={{ fontFamily: "'Outfit', sans-serif" }}>{s.n}</div>
                  <div className="text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative hidden md:block">
            <div
              className="absolute inset-0 rounded-3xl opacity-20"
              style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,200,255,0.4), transparent 70%)" }}
            />
            <img
              src="https://images.unsplash.com/photo-1611791484670-ce19b801d192?w=800&h=700&fit=crop&auto=format"
              alt="iPhone 15 Pro Max featured product"
              className="relative z-10 w-full h-[440px] object-cover rounded-2xl border border-border"
            />
            <div className="absolute top-4 right-4 z-20 bg-card/90 backdrop-blur border border-border rounded-xl p-3 shadow-xl">
              <div className="text-xs text-muted-foreground mb-0.5">Flash Deal</div>
              <div className="text-lg font-black text-primary" style={{ fontFamily: "'Outfit', sans-serif" }}>-30%</div>
              <div className="text-xs text-foreground font-medium">iPhone 15 Pro</div>
            </div>
            <div className="absolute bottom-4 left-4 z-20 bg-card/90 backdrop-blur border border-border rounded-xl px-4 py-3 shadow-xl flex items-center gap-3">
              <Truck size={16} className="text-primary shrink-0" />
              <div>
                <div className="text-xs font-semibold text-foreground">Gratis Ongkir</div>
                <div className="text-[11px] text-muted-foreground">Ke seluruh Indonesia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <div className="border-y border-border bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Truck size={16} className="text-primary" />, title: "Gratis Ongkir", sub: "Min. pembelian Rp 300rb" },
            { icon: <Shield size={16} className="text-primary" />, title: "Garansi Resmi", sub: "Semua produk original" },
            { icon: <RotateCcw size={16} className="text-primary" />, title: "Retur 30 Hari", sub: "Mudah & tanpa biaya" },
            { icon: <MapPin size={16} className="text-primary" />, title: "Tersedia di 34 Kota", sub: "Pengiriman same day" },
          ].map(b => (
            <div key={b.title} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                {b.icon}
              </div>
              <div>
                <div className="text-xs font-semibold text-foreground">{b.title}</div>
                <div className="text-[11px] text-muted-foreground">{b.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10" id="products">
        {/* Category pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-hide mb-6">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 border ${
                activeCategory === cat.key
                  ? "bg-primary text-background border-primary shadow-[0_0_12px_rgba(0,200,255,0.3)]"
                  : "bg-secondary border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              }`}
            >
              {cat.icon}
              {cat.key}
              <span className={`text-[10px] ${activeCategory === cat.key ? "text-background/70" : "text-muted-foreground/60"}`}>
                ({cat.count})
              </span>
            </button>
          ))}
        </div>

        {/* Sort & count bar */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <p className="text-sm text-muted-foreground">
            Menampilkan <span className="text-foreground font-semibold">{filtered.length}</span> produk
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground hidden sm:block">Urutkan:</span>
            <select
              className="bg-secondary border border-border rounded-lg px-3 py-1.5 text-xs text-foreground focus:outline-none focus:border-primary/60 transition-colors"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="populer">Terpopuler</option>
              <option value="rating">Rating Tertinggi</option>
              <option value="termurah">Harga Terendah</option>
              <option value="termahal">Harga Tertinggi</option>
            </select>
          </div>
        </div>

        {/* Product grid */}
        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <div className="text-muted-foreground text-sm">Produk tidak ditemukan untuk "{search}"</div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                inWishlist={wishlist.includes(product.id)}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
              />
            ))}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border bg-secondary/20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                <Zap size={13} className="text-background fill-background" />
              </div>
              <span className="text-base font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
                volt<span className="text-primary">store</span>
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Toko elektronik terpercaya dengan produk original dan layanan pelanggan terbaik di Indonesia.
            </p>
            <div className="text-[11px] text-muted-foreground/60">© 2025 VoltStore. All rights reserved.</div>
          </div>
          {[
            {
              title: "Produk", links: ["Smartphone", "Laptop", "Headphone", "Kamera", "Smart TV", "Aksesoris"],
            },
            {
              title: "Layanan", links: ["Pengiriman", "Pengembalian", "Garansi", "Service Center", "FAQ"],
            },
            {
              title: "Perusahaan", links: ["Tentang Kami", "Karir", "Blog", "Partner", "Hubungi Kami"],
            },
          ].map(col => (
            <div key={col.title}>
              <div className="text-xs font-bold text-foreground mb-3 uppercase tracking-wider">{col.title}</div>
              <ul className="space-y-2">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <div className="w-full max-w-sm bg-card border-l border-border flex flex-col h-full shadow-2xl">
            <div className="flex items-center justify-between px-5 py-4 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingCart size={16} className="text-primary" />
                <h2 className="font-bold text-foreground" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Keranjang ({cartCount})
                </h2>
              </div>
              <button
                className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground"
                onClick={() => setCartOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-3 text-center px-6">
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
                  <ShoppingCart size={28} className="text-muted-foreground" />
                </div>
                <div className="text-sm font-semibold text-foreground">Keranjangmu kosong</div>
                <p className="text-xs text-muted-foreground">Tambahkan produk favoritmu ke keranjang</p>
                <button
                  className="mt-2 px-5 py-2.5 rounded-xl bg-primary text-background text-sm font-bold"
                  onClick={() => setCartOpen(false)}
                >
                  Mulai Belanja
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-hide">
                  {cart.map(item => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover border border-border bg-secondary shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-foreground leading-tight line-clamp-2 mb-1">{item.name}</div>
                        <div className="text-xs text-primary font-bold mb-2">{formatRupiah(item.price)}</div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 bg-secondary rounded-lg px-1 py-0.5">
                            <button
                              className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                              onClick={() => updateQty(item.id, -1)}
                            >
                              <Minus size={11} />
                            </button>
                            <span className="text-xs font-bold text-foreground w-5 text-center">{item.qty}</span>
                            <button
                              className="w-5 h-5 flex items-center justify-center rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                              onClick={() => updateQty(item.id, 1)}
                            >
                              <Plus size={11} />
                            </button>
                          </div>
                          <button
                            className="p-1 rounded-lg hover:bg-red-500/10 text-muted-foreground hover:text-red-400 transition-colors"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border px-5 py-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Subtotal</span>
                    <span className="text-sm font-bold text-foreground">{formatRupiah(cartTotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Ongkir</span>
                    <span className="text-primary font-semibold">Gratis</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">Total</span>
                    <span className="font-black text-primary text-lg" style={{ fontFamily: "'Outfit', sans-serif" }}>{formatRupiah(cartTotal)}</span>
                  </div>
                  <button className="w-full py-3 rounded-xl bg-primary text-background font-bold text-sm hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(0,200,255,0.3)]">
                    Checkout Sekarang
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  product,
  inWishlist,
  onAddToCart,
  onToggleWishlist,
}: {
  product: Product;
  inWishlist: boolean;
  onAddToCart: (p: Product) => void;
  onToggleWishlist: (id: number) => void;
}) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/30 hover:shadow-[0_0_20px_rgba(0,200,255,0.07)] transition-all duration-300 flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-secondary aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        {product.badge && (
          <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${product.badgeColor}`}>
            {product.badge}
          </div>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="bg-secondary border border-border rounded-full px-3 py-1 text-xs font-semibold text-muted-foreground">
              Stok Habis
            </span>
          </div>
        )}
        {/* Wishlist */}
        <button
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
            inWishlist ? "bg-red-500 text-white" : "bg-background/70 text-muted-foreground hover:text-red-400 backdrop-blur-sm"
          }`}
          onClick={() => onToggleWishlist(product.id)}
        >
          <Heart size={13} className={inWishlist ? "fill-white" : ""} />
        </button>
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1 gap-1">
        <div className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">{product.brand}</div>
        <div className="text-xs font-semibold text-foreground leading-snug line-clamp-2">{product.name}</div>

        <div className="flex items-center gap-1.5 mt-0.5">
          <StarRating rating={product.rating} />
          <span className="text-[10px] text-muted-foreground">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="flex flex-wrap gap-1 mt-1">
          {product.specs.slice(0, 2).map(s => (
            <span key={s} className="text-[10px] bg-secondary border border-border rounded px-1.5 py-0.5 text-muted-foreground leading-tight">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-2">
          <div className="flex items-baseline gap-1.5 flex-wrap">
            <span className="font-black text-foreground text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
              {formatRupiah(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-[11px] text-muted-foreground line-through">{formatRupiah(product.originalPrice)}</span>
            )}
          </div>
          {discount && (
            <div className="text-[10px] text-red-400 font-semibold">Hemat {discount}%</div>
          )}
          <button
            disabled={!product.inStock}
            onClick={() => onAddToCart(product)}
            className={`mt-2 w-full py-2 rounded-xl text-xs font-bold transition-all ${
              product.inStock
                ? "bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-background hover:shadow-[0_0_14px_rgba(0,200,255,0.25)]"
                : "bg-secondary text-muted-foreground cursor-not-allowed border border-border"
            }`}
          >
            {product.inStock ? "Tambah ke Keranjang" : "Stok Habis"}
          </button>
        </div>
      </div>
    </div>
  );
}
