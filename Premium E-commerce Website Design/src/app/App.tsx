import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ShoppingBag, Search, Menu, X, Star, ChevronLeft, ChevronRight,
  ArrowRight, ChevronDown, Instagram, Twitter, Mail,
  Truck, Shield, RefreshCw, Award, Plus, Minus, Check,
  User, Package, MapPin, CreditCard, Lock, Phone,
} from "lucide-react";
import smokingLogo from "../imports/smoking-02.png";

// ─── UTILS ───────────────────────────────────────────────────────────────────
const u = (id: string, w = 800, h = 800) =>
  `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

type View = "home" | "product" | "checkout" | "account";
type CartItem = { id: number; qty: number };

// ─── DATA ────────────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, name: "RAW Classic King Size", brand: "RAW", price: 299, orig: null as number | null,
    rating: 4.9, rev: 842, img: u("photo-1729303130451-9b02fb8c731c", 500, 620), badge: "Best Seller",
    desc: "The world's most popular rolling papers — ultra-thin, made from natural hemp fibers for a pure, clean taste and slow, even burn.",
    specs: { Material: "Natural Hemp", Size: "110mm King Size", Pack: "50 leaves/pack", Weight: "Unbleached", Origin: "Spain", Burn: "Ultra-slow" },
    features: ["Unbleached hemp fibers", "Natural gum line", "Vegan certified", "Water mark criss-cross design", "Chlorine free"],
    images: [u("photo-1729303130451-9b02fb8c731c", 600, 700), u("photo-1630512873562-ee0deb00ed4f", 600, 700), u("photo-1608529305888-7bd2628c1d49", 600, 700)],
  },
  {
    id: 2, name: "Space Case Grinder Pro", brand: "Space Case", price: 3499, orig: 3999 as number | null,
    rating: 4.8, rev: 563, img: u("photo-1639771220551-bcea697b4c81", 500, 620), badge: "Premium",
    desc: "Aircraft-grade anodized aluminum grinder with surgical steel teeth. Four-piece design with kief catcher.",
    specs: { Material: "Aircraft Aluminum", Size: "63mm Diameter", Pieces: "4-Part", Weight: "185g", Origin: "USA", Teeth: "60 Diamond" },
    features: ["Aircraft-grade anodized aluminum", "Neodymium magnets", "Stainless steel screen", "Kief catcher", "Lifetime warranty"],
    images: [u("photo-1639771220551-bcea697b4c81", 600, 700), u("photo-1671960683052-ca7c3781819a", 600, 700), u("photo-1687200505768-54daa6da4aef", 600, 700)],
  },
  {
    id: 3, name: "Blazer Jet Torch", brand: "Blazer", price: 1299, orig: null as number | null,
    rating: 4.7, rev: 1204, img: u("photo-1613255348086-0f34a22398b4", 500, 620), badge: null,
    desc: "Professional-grade butane jet flame torch lighter. Wind-resistant, refillable, and built for daily use.",
    specs: { Fuel: "Butane", Flame: "Single Jet", Length: "12cm", Tank: "15ml", Origin: "Japan", Wind: "Resistant" },
    features: ["Windproof jet flame", "Adjustable flame height", "Refillable butane tank", "Safety lock", "Ergonomic grip"],
    images: [u("photo-1613255348086-0f34a22398b4", 600, 700), u("photo-1608529305888-7bd2628c1d49", 600, 700), u("photo-1630512873562-ee0deb00ed4f", 600, 700)],
  },
  {
    id: 4, name: "Marley Glass Ashtray", brand: "Bob Marley", price: 899, orig: null as number | null,
    rating: 4.9, rev: 387, img: u("photo-1762086931967-eadf80b78873", 500, 620), badge: "New",
    desc: "Hand-blown borosilicate glass ashtray. Heat-resistant, non-porous, and dishwasher safe.",
    specs: { Material: "Borosilicate Glass", Diameter: "15cm", Depth: "4cm", Weight: "320g", Origin: "India", Slots: "4 rests" },
    features: ["Heat-resistant borosilicate glass", "4 cigarette/joint rests", "Dishwasher safe", "Non-porous surface", "Hand-blown"],
    images: [u("photo-1762086931967-eadf80b78873", 600, 700), u("photo-1773429083222-32db16e15041", 600, 700), u("photo-1761162211100-f579e435452a", 600, 700)],
  },
  {
    id: 5, name: "CVault Storage 1.0L", brand: "CVault", price: 1899, orig: 2199 as number | null,
    rating: 4.8, rev: 291, img: u("photo-1761162211100-f579e435452a", 500, 620), badge: "Top Pick",
    desc: "Stainless steel humidity-controlled storage container. Keeps contents fresh for up to 6 months.",
    specs: { Material: "Stainless Steel", Capacity: "1.0 Litre", Humidi: "2-way pack", Weight: "280g", Origin: "Netherlands", Seal: "Airtight latch" },
    features: ["316-grade stainless steel", "Airtight latching lid", "Integrated Boveda pack holder", "UV-blocking seal", "6-month freshness guarantee"],
    images: [u("photo-1761162211100-f579e435452a", 600, 700), u("photo-1762086931967-eadf80b78873", 600, 700), u("photo-1773429083222-32db16e15041", 600, 700)],
  },
  {
    id: 6, name: "RAW Rolling Tray XL", brand: "RAW", price: 749, orig: null as number | null,
    rating: 4.7, rev: 678, img: u("photo-1644319470079-66b9b0e28327", 500, 620), badge: null,
    desc: "Tin metal rolling tray with curved edges to prevent spills. Extra-large size for a comfortable session.",
    specs: { Material: "Tin Metal", Size: "34cm × 28cm", Depth: "2cm", Weight: "220g", Origin: "Spain", Finish: "Matte coating" },
    features: ["Matte metallic finish", "Curved edges prevent spills", "Magnetic closure (black tray)", "RAW embossed design", "Easy to clean"],
    images: [u("photo-1644319470079-66b9b0e28327", 600, 700), u("photo-1630512873562-ee0deb00ed4f", 600, 700), u("photo-1616640044918-0622649122f0", 600, 700)],
  },
  {
    id: 7, name: "Prometheus Grinder Ti", brand: "Prometheus", price: 5999, orig: null as number | null,
    rating: 5.0, rev: 142, img: u("photo-1687200505768-54daa6da4aef", 500, 620), badge: "Luxury",
    desc: "CNC-machined Grade 5 titanium grinder. The pinnacle of engineering — impossibly smooth, virtually indestructible.",
    specs: { Material: "Grade 5 Titanium", Size: "55mm Diameter", Pieces: "4-Part", Weight: "120g", Origin: "USA", Teeth: "45 Helix" },
    features: ["Grade 5 medical titanium", "CNC-machined precision", "Helix tooth pattern", "Micron mesh screen", "Lifetime guarantee"],
    images: [u("photo-1687200505768-54daa6da4aef", 600, 700), u("photo-1639771220551-bcea697b4c81", 600, 700), u("photo-1671960683052-ca7c3781819a", 600, 700)],
  },
  {
    id: 8, name: "Clipper Metal Lighter", brand: "Clipper", price: 499, orig: null as number | null,
    rating: 4.6, rev: 934, img: u("photo-1608529305888-7bd2628c1d49", 500, 620), badge: null,
    desc: "The iconic refillable flint lighter with a removable poker — designed specifically for rolling smokers.",
    specs: { Fuel: "Butane", Body: "Metal alloy", Height: "6cm", Flame: "Standard", Origin: "Spain", Features: "Removable poker" },
    features: ["Removable flint poker", "Fully refillable butane", "Replaceable flint", "Child-safe mechanism", "50,000+ ignitions"],
    images: [u("photo-1608529305888-7bd2628c1d49", 600, 700), u("photo-1613255348086-0f34a22398b4", 600, 700), u("photo-1630512873562-ee0deb00ed4f", 600, 700)],
  },
];

const CATEGORIES = [
  { name: "Rolling Papers", sub: "Ultra-thin slow-burn perfection", img: u("photo-1729303130451-9b02fb8c731c", 600, 900), count: 24 },
  { name: "Premium Grinders", sub: "Aircraft-grade precision", img: u("photo-1639771220551-bcea697b4c81", 600, 600), count: 18 },
  { name: "Lighters & Torches", sub: "Wind-resistant, refillable", img: u("photo-1613255348086-0f34a22398b4", 600, 600), count: 32 },
  { name: "Ashtrays", sub: "Sculptural, hand-crafted", img: u("photo-1762086931967-eadf80b78873", 600, 600), count: 15 },
  { name: "Storage Jars", sub: "Airtight UV-resistant glass", img: u("photo-1761162211100-f579e435452a", 600, 600), count: 20 },
  { name: "Accessories", sub: "Complete your ritual", img: u("photo-1644319470079-66b9b0e28327", 600, 600), count: 45 },
];

const NEW_ARRIVALS = [
  { id: 1, name: "Zig-Zag Gold Edition", brand: "Zig-Zag", price: 499, img: u("photo-1608529305888-7bd2628c1d49", 500, 660), tag: "Limited Drop" },
  { id: 2, name: "Ryot Crystal Jar 250ml", brand: "Ryot", price: 2299, img: u("photo-1773429083222-32db16e15041", 500, 660), tag: "New Arrival" },
  { id: 3, name: "Verso Grinder Matte", brand: "Verso", price: 4299, img: u("photo-1671960683052-ca7c3781819a", 500, 660), tag: "Exclusive" },
  { id: 4, name: "DankStop Ceramic Tray", brand: "DankStop", price: 1499, img: u("photo-1616640044918-0622649122f0", 500, 660), tag: "Just Landed" },
  { id: 5, name: "Elements Rice Papers", brand: "Elements", price: 249, img: u("photo-1630512873562-ee0deb00ed4f", 500, 660), tag: "Restocked" },
  { id: 6, name: "Futurola Dutch Slim", brand: "Futurola", price: 349, img: u("photo-1772987273687-4866382c146f", 500, 660), tag: "New" },
];

const BRANDS = [
  "RAW", "Space Case", "Clipper", "Futurola", "Zig-Zag",
  "Elements", "Ryot", "Blazer", "OCB", "Skunk Brand",
  "Prometheus", "CVault", "DankStop", "Bob Marley",
];

const REVIEWS = [
  { name: "Aryan M.", city: "Mumbai", rating: 5, text: "Finally a premium smoking accessories brand in India. The quality is unmatched — RAW papers delivered same day, perfectly packed.", product: "RAW Classic Papers" },
  { name: "Priya S.", city: "Bangalore", rating: 5, text: "The Space Case grinder is an absolute beast. Worth every rupee. The packaging is as premium as the products themselves.", product: "Space Case Grinder" },
  { name: "Kabir R.", city: "Delhi", rating: 5, text: "Discreet packaging, authentic products, lightning-fast delivery. This is the only store I trust for my accessories.", product: "CVault Storage" },
  { name: "Meera K.", city: "Hyderabad", rating: 4, text: "Beautiful website and even better products. The glass ashtray looks stunning on my desk. Will absolutely order again.", product: "Marley Ashtray" },
  { name: "Rohan V.", city: "Pune", rating: 5, text: "Discovered SmokingNirvana through Instagram and completely hooked. Best selection of premium accessories in India, period.", product: "Prometheus Grinder" },
  { name: "Ananya T.", city: "Chennai", rating: 5, text: "The customer service is as premium as the products. Had a question resolved in minutes. Perfect 10/10 experience.", product: "Futurola Papers" },
];

const FAQS = [
  { q: "Are your products legal in India?", a: "All products on SmokingNirvana are legal smoking accessories — rolling papers, grinders, lighters, ashtrays, and storage solutions. We comply fully with all applicable Indian laws and regulations." },
  { q: "How quickly do you deliver?", a: "Orders placed before 2 PM are dispatched the same day. Standard delivery is 3–5 business days across India. Express delivery (1–2 days) is available in Mumbai, Delhi, Bangalore, Hyderabad, and Pune." },
  { q: "Is the packaging discreet?", a: "All orders ship in plain, unbranded packaging with no indication of contents on the outside. Your privacy is our absolute priority." },
  { q: "Do you accept Cash on Delivery?", a: "Yes — COD is available across India. We also accept all major credit/debit cards, UPI, net banking, and wallets including PhonePe, Paytm, and GPay." },
  { q: "What is your return policy?", a: "Returns accepted within 7 days for unused, unopened products in original packaging. Damaged or defective items are replaced immediately at no extra cost." },
  { q: "Do you ship internationally?", a: "Currently we ship within India only. International shipping is in progress — subscribe to our newsletter to be notified the moment it launches." },
];

const TRUST = [
  { icon: <Truck size={12} />, label: "Free Delivery above ₹999" },
  { icon: <Shield size={12} />, label: "100% Authentic Products" },
  { icon: <RefreshCw size={12} />, label: "7-Day Easy Returns" },
  { icon: <Award size={12} />, label: "Premium Packaging" },
  { icon: <Truck size={12} />, label: "COD Available" },
  { icon: <Shield size={12} />, label: "Discreet Shipping" },
  { icon: <RefreshCw size={12} />, label: "Same Day Dispatch" },
  { icon: <Award size={12} />, label: "Verified Brands Only" },
];

// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────
const GS = `
  @keyframes marqueeLeft {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes marqueeRight {
    from { transform: translateX(-50%); }
    to   { transform: translateX(0); }
  }
  @keyframes subtlePulse {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.7; }
  }
  html { scroll-behavior: smooth; }
  * { -ms-overflow-style: none; scrollbar-width: none; }
  *::-webkit-scrollbar { display: none; }
  .font-display { font-family: 'Syne', sans-serif; }
  .font-body    { font-family: 'Manrope', sans-serif; }
`;

// ─── PAYMENT ICONS ───────────────────────────────────────────────────────────
const PAYMENT_METHODS = [
  { name: "UPI", color: "#097939", bg: "#e8f5ec" },
  { name: "PhonePe", color: "#5f259f", bg: "#f3ecfc" },
  { name: "GPay", color: "#4285f4", bg: "#eaf1ff" },
  { name: "Paytm", color: "#00baf2", bg: "#e5f8ff" },
  { name: "Razorpay", color: "#2d68fe", bg: "#eaefff" },
  { name: "VISA", color: "#1a1f71", bg: "#eceeff" },
  { name: "Mastercard", color: "#eb001b", bg: "#ffeaea" },
  { name: "COD", color: "#0a0a0a", bg: "#f0f0f0" },
  { name: "NetBanking", color: "#0a6640", bg: "#e8f5ee" },
  { name: "Amazon Pay", color: "#ff9900", bg: "#fff4e5" },
];

function PayBadge({ name, color, bg }: { name: string; color: string; bg: string }) {
  return (
    <div className="flex items-center justify-center rounded-lg px-3 py-2 border border-black/[0.06] shrink-0" style={{ background: bg, minWidth: "72px" }}>
      <span className="text-[11px] font-black whitespace-nowrap" style={{ color, fontFamily: "'Syne', sans-serif" }}>{name}</span>
    </div>
  );
}

// ─── STARS ───────────────────────────────────────────────────────────────────
function Stars({ count, size = 13 }: { count: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= count ? "fill-amber-400 text-amber-400" : "fill-gray-200 text-gray-200"} />
      ))}
    </div>
  );
}

// ─── LOGO ────────────────────────────────────────────────────────────────────
function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <img
      src={smokingLogo}
      alt="Smoking Nirvana"
      className={className}
      style={{ mixBlendMode: "multiply", objectFit: "contain" }}
    />
  );
}

// ─── PRODUCT CARD ────────────────────────────────────────────────────────────
function ProductCard({
  p, i = 0, onView, onCart,
}: {
  p: typeof PRODUCTS[0]; i?: number;
  onView: (p: typeof PRODUCTS[0]) => void;
  onCart: (id: number) => void;
}) {
  const [added, setAdded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white rounded-2xl overflow-hidden cursor-pointer border border-black/[0.07] hover:border-black/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-400"
    >
      <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: "4/5" }} onClick={() => onView(p)}>
        <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {p.badge && (
          <span className="absolute top-3 left-3 text-[10px] font-black tracking-[0.1em] uppercase bg-black text-white px-2.5 py-1 rounded-full">
            {p.badge}
          </span>
        )}
      </div>
      <div className="p-4">
        <p className="text-[10px] text-gray-400 tracking-[0.2em] uppercase font-bold mb-1 font-display">{p.brand}</p>
        <p className="text-black font-semibold text-sm mb-3 truncate font-body" onClick={() => onView(p)}>{p.name}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-black font-black font-display">₹{p.price.toLocaleString()}</span>
            {p.orig && <span className="text-gray-400 text-xs line-through">₹{p.orig.toLocaleString()}</span>}
          </div>
          <button
            onClick={() => { onCart(p.id); setAdded(true); setTimeout(() => setAdded(false), 1800); }}
            className="flex items-center gap-1.5 bg-black hover:bg-gray-800 text-white text-[10px] font-black tracking-wide uppercase px-3 py-2 rounded-full transition-colors duration-200"
          >
            {added ? <Check size={10} /> : <ShoppingBag size={10} />}
            {added ? "Added" : "Add"}
          </button>
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <Stars count={Math.floor(p.rating)} size={11} />
          <span className="text-[10px] text-gray-400">({p.rev})</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ cartCount, onCart, onAccount, onHome, onSearch }: {
  cartCount: number;
  onCart: () => void;
  onAccount: () => void;
  onHome: () => void;
  onSearch: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-black/[0.06] shadow-sm" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-4">
        <button onClick={onHome} className="shrink-0">
          <Logo className="h-9 md:h-10" />
        </button>

        <div className="hidden md:flex items-center gap-7">
          {["Shop", "Collections", "Brands", "Lifestyle", "About"].map((l) => (
            <a key={l} href="#" className="text-black/55 hover:text-black text-[11px] tracking-[0.14em] uppercase font-bold transition-colors font-display">{l}</a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onSearch} className="hidden md:block text-black/40 hover:text-black transition-colors p-1.5">
            <Search size={17} />
          </button>
          <button onClick={onAccount} className="hidden md:block text-black/40 hover:text-black transition-colors p-1.5">
            <User size={17} />
          </button>
          <button onClick={onCart} className="relative text-black/40 hover:text-black transition-colors p-1.5">
            <ShoppingBag size={17} />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-black text-white text-[8px] font-black rounded-full flex items-center justify-center">{cartCount}</span>
            )}
          </button>
          <button className="md:hidden text-black/50 hover:text-black p-1.5" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-black/[0.06] px-5 pb-5 pt-3 space-y-1"
        >
          {["Shop", "Collections", "Brands", "Lifestyle", "About"].map((l) => (
            <a key={l} href="#" className="flex items-center justify-between text-black/60 hover:text-black text-sm font-bold tracking-wider uppercase py-3 border-b border-black/[0.05] font-display transition-colors">
              {l} <ArrowRight size={13} />
            </a>
          ))}
          <div className="flex gap-4 pt-3">
            <button onClick={onAccount} className="flex items-center gap-2 text-black/50 hover:text-black text-sm font-bold font-display transition-colors">
              <User size={15} /> Account
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero({ onShop }: { onShop: () => void }) {
  return (
    <section className="pt-16 min-h-screen bg-white flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-20 w-full grid md:grid-cols-2 gap-8 md:gap-16 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2.5 text-black/40 text-[10px] tracking-[0.3em] uppercase font-black mb-8 font-display"
          >
            <span className="w-6 h-px bg-black/30" />
            India's Premium Accessories Marketplace
          </motion.span>

          <h1
            className="font-display font-black leading-[0.9] tracking-tight text-black mb-6"
            style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="block"
            >Elevate</motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7 }}
              className="block text-black/20"
            >Your</motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="block"
            >Ritual</motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-black/50 text-base max-w-[380px] leading-relaxed mb-10 font-body"
          >
            Curated premium smoking accessories from the world's most coveted brands — delivered discreetly across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-wrap gap-3"
          >
            <button
              onClick={onShop}
              className="group bg-black hover:bg-gray-800 text-white font-black text-[11px] tracking-[0.14em] uppercase px-8 py-3.5 rounded-full flex items-center gap-2 transition-all duration-300 font-display"
            >
              Shop Now <ArrowRight size={13} className="transition-transform group-hover:translate-x-1 duration-300" />
            </button>
            <button className="text-black/60 hover:text-black border border-black/15 hover:border-black/40 text-[11px] font-black tracking-[0.14em] uppercase px-8 py-3.5 rounded-full transition-all duration-300 font-display">
              Explore Collections
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.7 }}
            className="flex gap-8 mt-12 pt-10 border-t border-black/[0.07]"
          >
            {[{ n: "50K+", l: "Customers" }, { n: "200+", l: "Products" }, { n: "30+", l: "Brands" }, { n: "4.9★", l: "Rating" }].map((s) => (
              <div key={s.n}>
                <p className="text-black font-black text-xl font-display leading-none">{s.n}</p>
                <p className="text-black/35 text-[9px] tracking-widest uppercase mt-1 font-display">{s.l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — hero image grid */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative grid grid-cols-2 gap-3 h-[480px] md:h-[600px]"
        >
          <div className="relative rounded-3xl overflow-hidden bg-gray-100 row-span-2">
            <img src={u("photo-1639771220551-bcea697b4c81", 500, 800)} alt="Premium grinder" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
          <div className="relative rounded-3xl overflow-hidden bg-gray-100">
            <img src={u("photo-1729303130451-9b02fb8c731c", 400, 350)} alt="Rolling papers" className="w-full h-full object-cover" />
          </div>
          <div className="relative rounded-3xl overflow-hidden bg-gray-100">
            <img src={u("photo-1761162211100-f579e435452a", 400, 350)} alt="Storage jar" className="w-full h-full object-cover" />
          </div>
          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="absolute -bottom-3 -left-3 bg-black text-white rounded-2xl p-4 shadow-xl"
          >
            <p className="text-[9px] tracking-widest uppercase text-white/50 font-display mb-0.5">Today's Pick</p>
            <p className="text-sm font-black font-display">Space Case Pro</p>
            <p className="text-amber-400 font-black font-display">₹3,499</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── TRUST BAR ────────────────────────────────────────────────────────────────
function TrustBar() {
  return (
    <div className="bg-black overflow-hidden py-3">
      <div style={{ animation: "marqueeLeft 28s linear infinite", display: "flex", width: "max-content", gap: "2.5rem", alignItems: "center" }}>
        {[...TRUST, ...TRUST].map((item, i) => (
          <div key={i} className="flex items-center gap-2 shrink-0 text-white/50">
            <span className="text-white/30">{item.icon}</span>
            <span className="text-[10px] tracking-[0.16em] uppercase font-black whitespace-nowrap font-display">{item.label}</span>
            <span className="w-1 h-1 rounded-full bg-white/15 ml-3" />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────────────────
function SectionHeader({ tag, title, href }: { tag: string; title: string; href?: string }) {
  return (
    <div className="flex items-end justify-between mb-12 md:mb-14">
      <div>
        <span className="text-black/35 text-[10px] tracking-[0.3em] uppercase font-black font-display">{tag}</span>
        <h2
          className="text-black font-black mt-1.5 leading-none tracking-tight font-display"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
        >
          {title}
        </h2>
      </div>
      {href !== undefined && (
        <a href="#" className="hidden md:flex items-center gap-1.5 text-black/35 hover:text-black text-[10px] uppercase tracking-[0.2em] font-black transition-colors font-display">
          View All <ArrowRight size={11} />
        </a>
      )}
    </div>
  );
}

// ─── CATEGORIES ──────────────────────────────────────────────────────────────
function Categories() {
  return (
    <section className="py-20 md:py-28 max-w-7xl mx-auto px-5 md:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <SectionHeader tag="Explore" title={"Shop by\nCategory"} href="#" />
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
        {CATEGORIES.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: i * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="group relative overflow-hidden rounded-2xl cursor-pointer bg-gray-100 border border-black/[0.05]"
            style={{ aspectRatio: i === 0 ? "auto" : "3/4", gridRow: i === 0 ? "span 2" : undefined, minHeight: i === 0 ? "360px" : undefined }}
          >
            <img src={cat.img} alt={cat.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-107" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="text-[9px] text-white/50 tracking-[0.22em] uppercase font-black mb-1 font-display">{cat.count} products</p>
              <h3 className="text-white font-black text-base md:text-lg leading-snug font-display">{cat.name}</h3>
              <p className="text-white/45 text-xs hidden md:block mt-1">{cat.sub}</p>
              <span className="inline-flex items-center gap-1 text-white text-[10px] font-black tracking-wider uppercase opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 mt-2 font-display">
                Shop <ArrowRight size={10} />
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── BEST SELLERS ─────────────────────────────────────────────────────────────
function BestSellers({ onView, onCart }: { onView: (p: typeof PRODUCTS[0]) => void; onCart: (id: number) => void }) {
  return (
    <section className="py-20 md:py-28 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <SectionHeader tag="Most Loved" title="Best Sellers" href="#" />
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {PRODUCTS.map((p, i) => <ProductCard key={p.id} p={p} i={i} onView={onView} onCart={onCart} />)}
        </div>
      </div>
    </section>
  );
}

// ─── NEW ARRIVALS ─────────────────────────────────────────────────────────────
function NewArrivals({ onCart }: { onCart: (id: number) => void }) {
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(3);
  const total = NEW_ARRIVALS.length;

  useEffect(() => {
    const upd = () => {
      if (window.innerWidth < 640) setVisible(1);
      else if (window.innerWidth < 1024) setVisible(2);
      else setVisible(3);
    };
    upd();
    window.addEventListener("resize", upd, { passive: true });
    return () => window.removeEventListener("resize", upd);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setCur((c) => (c + 1) % total), 3200);
    return () => clearInterval(t);
  }, [paused, total]);

  const gap = 16;
  const itemW = `calc(${100 / visible}% - ${(gap * (visible - 1)) / visible}px)`;
  const translateX = `calc(-${cur} * (${100 / visible}% + ${gap / visible}px))`;

  return (
    <section className="py-20 md:py-28 overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="flex items-end justify-between mb-12 md:mb-14">
            <div>
              <span className="text-black/35 text-[10px] tracking-[0.3em] uppercase font-black font-display">Fresh Drops</span>
              <h2 className="text-black font-black mt-1.5 leading-none tracking-tight font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}>New Arrivals</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setCur((c) => (c - 1 + total) % total)} className="w-10 h-10 rounded-full border border-black/10 hover:border-black/30 text-black/40 hover:text-black flex items-center justify-center transition-all">
                <ChevronLeft size={15} />
              </button>
              <button onClick={() => setCur((c) => (c + 1) % total)} className="w-10 h-10 rounded-full border border-black/10 hover:border-black/30 text-black/40 hover:text-black flex items-center justify-center transition-all">
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </motion.div>

        <div className="overflow-hidden">
          <div
            className="flex"
            style={{ gap: `${gap}px`, transform: `translateX(${translateX})`, transition: "transform 0.75s cubic-bezier(0.22,1,0.36,1)" }}
          >
            {[...NEW_ARRIVALS, ...NEW_ARRIVALS].map((item, i) => (
              <div key={i} className="group shrink-0 cursor-pointer" style={{ width: itemW, minWidth: itemW }}>
                <div className="relative rounded-2xl overflow-hidden bg-gray-100 mb-4 border border-black/[0.05]" style={{ aspectRatio: "3/4" }}>
                  <img src={item.img} alt={item.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-107" />
                  <span className="absolute top-3 left-3 text-[9px] font-black tracking-[0.12em] uppercase bg-black text-white px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                  <button
                    onClick={() => onCart(item.id)}
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 translate-y-1.5 group-hover:translate-y-0 transition-all duration-300 bg-black text-white text-[10px] font-black uppercase px-3 py-1.5 rounded-full flex items-center gap-1 font-display"
                  >
                    <ShoppingBag size={9} /> Add
                  </button>
                </div>
                <p className="text-[9px] text-black/35 tracking-[0.2em] uppercase font-black mb-0.5 font-display">{item.brand}</p>
                <p className="text-black font-semibold text-sm font-body">{item.name}</p>
                <p className="text-black font-black text-sm mt-0.5 font-display">₹{item.price.toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {NEW_ARRIVALS.map((_, i) => (
            <button key={i} onClick={() => setCur(i)} className="h-[3px] rounded-full transition-all duration-500" style={{ width: i === cur ? "2rem" : "0.5rem", background: i === cur ? "#0a0a0a" : "rgba(0,0,0,0.12)" }} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── BRANDS ──────────────────────────────────────────────────────────────────
function Brands() {
  return (
    <section className="py-14 border-y border-black/[0.06] overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 mb-8 text-center">
        <h2 className="text-black font-black text-2xl md:text-3xl font-display">Authentic Brands</h2>
      </div>
      <div style={{ animation: "marqueeLeft 22s linear infinite", display: "flex", gap: "1rem", width: "max-content", alignItems: "center" }}>
        {[...BRANDS, ...BRANDS].map((b, i) => (
          <div key={i} className="shrink-0 px-5 py-2 border border-black/[0.07] hover:border-black/20 rounded-full text-black/30 hover:text-black text-[10px] font-black tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer whitespace-nowrap font-display">
            {b}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── LIFESTYLE ───────────────────────────────────────────────────────────────
function Lifestyle() {
  return (
    <section className="py-20 md:py-28 max-w-7xl mx-auto px-5 md:px-8">
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
        <SectionHeader tag="Lifestyle" title="The Editorial" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5 items-stretch">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="group relative rounded-3xl overflow-hidden cursor-pointer bg-gray-100 min-h-[480px] md:min-h-[560px] border border-black/[0.05]"
        >
          <img src={u("photo-1772987273687-4866382c146f", 900, 1100)} alt="Lifestyle editorial" loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-104" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
            <span className="inline-block bg-white/10 backdrop-blur-md border border-white/15 rounded-full px-3 py-1 text-[9px] text-white/70 tracking-[0.2em] uppercase font-black font-display mb-4">Editorial</span>
            <h3 className="text-white font-black text-2xl md:text-3xl leading-tight font-display mb-3">The Art of the<br />Perfect Ritual</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-5 max-w-xs font-body">Elevate every session with curated accessories designed for those who refuse to compromise.</p>
            <a href="#" className="inline-flex items-center gap-2 text-white font-black text-[11px] tracking-wider uppercase hover:gap-3.5 transition-all font-display">
              Read More <ArrowRight size={12} />
            </a>
          </div>
        </motion.div>

        <div className="grid gap-5" style={{ gridTemplateRows: "1fr 1fr" }}>
          {[
            { title: "Grinder Guide 2025", sub: "Finding your perfect match", img: u("photo-1639771220551-bcea697b4c81", 700, 450) },
            { title: "RAW Masterclass", sub: "Papers, tips & technique", img: u("photo-1630512873562-ee0deb00ed4f", 700, 450) },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer bg-gray-100 border border-black/[0.05]"
            >
              <img src={item.img} alt={item.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-60 transition-all duration-700 group-hover:scale-107 group-hover:opacity-75" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
              <div className="relative p-7 h-full flex flex-col justify-end">
                <span className="text-white/40 text-[9px] tracking-[0.22em] uppercase font-black font-display mb-2">Guide</span>
                <h4 className="text-white font-black text-xl md:text-2xl font-display">{item.title}</h4>
                <p className="text-white/35 text-xs mt-1 font-body">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── REVIEWS ─────────────────────────────────────────────────────────────────
function Reviews() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive((c) => (c + 1) % REVIEWS.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-20 md:py-28 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-black/35 text-[10px] tracking-[0.3em] uppercase font-black font-display">Social Proof</span>
          <h2 className="text-black font-black mt-2 leading-none font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}>What They Say</h2>
          <div className="flex items-center justify-center gap-2 mt-3">
            <Stars count={5} size={14} />
            <span className="text-black/40 text-sm font-body">4.9 / 5 from 2,400+ reviews</span>
          </div>
        </motion.div>

        <div className="hidden md:grid grid-cols-3 gap-5">
          {REVIEWS.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white rounded-2xl p-6 border border-black/[0.07] hover:border-black/15 hover:shadow-md transition-all duration-400 flex flex-col">
              <Stars count={r.rating} />
              <p className="text-black/60 text-sm leading-relaxed mt-4 flex-1 font-body">"{r.text}"</p>
              <div className="flex items-center justify-between border-t border-black/[0.06] pt-4 mt-5">
                <div>
                  <p className="text-black font-bold text-sm font-display">{r.name}</p>
                  <p className="text-black/30 text-xs mt-0.5 font-body">{r.city}</p>
                </div>
                <span className="text-[9px] bg-black/5 text-black/50 border border-black/[0.08] px-2.5 py-1 rounded-full tracking-widest uppercase font-black font-display">{r.product}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="md:hidden">
          <motion.div key={active} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-6 border border-black/[0.07]">
            <Stars count={REVIEWS[active].rating} />
            <p className="text-black/60 text-sm leading-relaxed mt-4 mb-5 font-body">"{REVIEWS[active].text}"</p>
            <div className="border-t border-black/[0.06] pt-4">
              <p className="text-black font-bold text-sm font-display">{REVIEWS[active].name}</p>
              <p className="text-black/30 text-xs font-body">{REVIEWS[active].city}</p>
            </div>
          </motion.div>
          <div className="flex justify-center gap-2 mt-5">
            {REVIEWS.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className="h-[3px] rounded-full transition-all duration-500" style={{ width: i === active ? "2rem" : "0.5rem", background: i === active ? "#0a0a0a" : "rgba(0,0,0,0.12)" }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28 border-t border-black/[0.06]">
      <div className="max-w-2xl mx-auto px-5 md:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-black/35 text-[10px] tracking-[0.3em] uppercase font-black font-display">Questions?</span>
          <h2 className="text-black font-black mt-2 leading-none font-display" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}>FAQ & Compliance</h2>
        </motion.div>
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="border border-black/[0.08] rounded-2xl overflow-hidden bg-white">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 group">
                <span className="text-black font-semibold text-sm group-hover:text-black/70 transition-colors font-body">{faq.q}</span>
                <ChevronDown size={14} className="text-black/30 shrink-0 transition-transform duration-300" style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 border-t border-black/[0.06]">
                  <p className="text-black/55 text-sm leading-relaxed pt-4 font-body">{faq.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="mt-8 p-5 rounded-2xl border border-black/[0.07] bg-gray-50 text-center">
          <p className="text-black/40 text-xs leading-relaxed font-body">
            <span className="text-black/60 font-bold">⚠ Legal Notice: </span>
            All products are legal smoking accessories. This site is strictly for adults 18+. We do not promote tobacco use or illegal substances.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ─── NEWSLETTER ──────────────────────────────────────────────────────────────
function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="py-20 md:py-24 bg-black">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="max-w-xl mx-auto px-5 md:px-8 text-center">
        <Logo className="h-12 mx-auto mb-8 invert" />
        <h2 className="text-white font-black mt-4 mb-3 font-display" style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)" }}>First to Know.<br />First to Drop.</h2>
        <p className="text-white/45 text-sm mb-8 font-body">Exclusive drops and curated picks — before anyone else.</p>
        {sent ? (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center justify-center gap-3 text-white font-bold font-display">
            <div className="w-8 h-8 rounded-full bg-white/15 border border-white/25 flex items-center justify-center">
              <Check size={14} className="text-white" />
            </div>
            You're on the list. Welcome.
          </motion.div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" required
              className="flex-1 bg-white/8 border border-white/10 focus:border-white/30 text-white placeholder-white/20 text-sm px-5 py-3.5 rounded-full outline-none transition-colors font-body" />
            <button type="submit" className="bg-white hover:bg-gray-100 text-black font-black text-[11px] tracking-wider uppercase px-7 py-3.5 rounded-full transition-colors whitespace-nowrap font-display">
              Subscribe
            </button>
          </form>
        )}
      </motion.div>
    </section>
  );
}

// ─── INFINITE FOOTER MARQUEE ─────────────────────────────────────────────────
function InfiniteMarquee() {
  return (
    <div className="bg-white border-t border-black/[0.06] py-8 overflow-hidden">
      {/* Row 1 — product images */}
      <div className="mb-4" style={{ animation: "marqueeLeft 35s linear infinite", display: "flex", gap: "12px", width: "max-content" }}>
        {[...PRODUCTS, ...PRODUCTS, ...PRODUCTS].map((p, i) => (
          <div key={i} className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0 border border-black/[0.05]">
            <img src={p.img.replace("500", "200")} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
          </div>
        ))}
      </div>
      {/* Row 2 — brand names + payment icons */}
      <div style={{ animation: "marqueeRight 30s linear infinite", display: "flex", gap: "12px", width: "max-content", alignItems: "center" }}>
        {[...BRANDS, ...PAYMENT_METHODS.map((p) => p.name), ...BRANDS, ...PAYMENT_METHODS.map((p) => p.name)].map((item, i) => (
          <div key={i} className="shrink-0 px-4 py-2 border border-black/[0.07] rounded-full text-black/35 text-[10px] font-black tracking-widest uppercase whitespace-nowrap font-display">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ onAccount }: { onAccount: () => void }) {
  return (
    <footer className="bg-white border-t border-black/[0.06]">
      {/* Payment strip */}
      <div className="border-b border-black/[0.06] py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <p className="text-[10px] text-black/30 tracking-[0.2em] uppercase font-black font-display mb-4">Accepted Payment Methods</p>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map((pm) => <PayBadge key={pm.name} {...pm} />)}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <Logo className="h-10 mb-5" />
            <p className="text-black/40 text-xs leading-relaxed max-w-[200px] mb-5 font-body">India's most curated premium smoking accessories marketplace.</p>
            <div className="flex gap-2.5">
              {[Instagram, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-black/10 flex items-center justify-center text-black/30 hover:text-black hover:border-black/30 transition-all">
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: "Shop", links: ["Rolling Papers", "Grinders", "Lighters", "Ashtrays", "Storage Jars", "Accessories"] },
            { title: "Company", links: ["About Us", "Careers", "Press", "Affiliates", "Blog"] },
            { title: "Support", links: ["FAQ", "Track Order", "Returns", "Contact Us", "Shipping Policy"] },
          ].map((col) => (
            <div key={col.title}>
              <p className="text-black/40 text-[9px] tracking-[0.22em] uppercase font-black mb-4 font-display">{col.title}</p>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-black/40 hover:text-black text-xs transition-colors font-body">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-black/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-black/25 text-xs font-body">© 2025 SmokingNirvana. All rights reserved. For adults 18+ only.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((link) => (
              <a key={link} href="#" className="text-black/25 hover:text-black/60 text-xs transition-colors font-body">{link}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── PRODUCT DETAIL PAGE ─────────────────────────────────────────────────────
function ProductPage({
  product, onBack, onCheckout, onCart,
}: {
  product: typeof PRODUCTS[0];
  onBack: () => void;
  onCheckout: () => void;
  onCart: (id: number) => void;
}) {
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) onCart(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white font-body">
      <style>{GS}</style>

      {/* Back nav */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-black/50 hover:text-black text-sm font-bold font-display transition-colors">
            <ChevronLeft size={16} /> Back to Shop
          </button>
          <Logo className="h-8" />
          <button onClick={onCheckout} className="flex items-center gap-2 text-black/50 hover:text-black text-sm font-bold font-display transition-colors">
            Checkout <ShoppingBag size={15} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          {/* Images */}
          <div>
            <div className="relative rounded-3xl overflow-hidden bg-gray-50 border border-black/[0.06] mb-4" style={{ aspectRatio: "4/5" }}>
              <motion.img
                key={activeImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                src={product.images[activeImg]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <span className="absolute top-4 left-4 text-[10px] font-black tracking-wider uppercase bg-black text-white px-3 py-1.5 rounded-full font-display">
                  {product.badge}
                </span>
              )}
            </div>
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`relative flex-1 rounded-xl overflow-hidden border-2 transition-all ${i === activeImg ? "border-black" : "border-transparent"}`}
                  style={{ aspectRatio: "1" }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-[10px] text-black/35 tracking-[0.2em] uppercase font-black font-display">{product.brand}</span>
            </div>
            <h1 className="text-black font-black text-3xl md:text-4xl leading-tight font-display mb-3">{product.name}</h1>
            <div className="flex items-center gap-3 mb-5">
              <Stars count={Math.floor(product.rating)} size={14} />
              <span className="text-black/40 text-sm font-body">{product.rating} ({product.rev} reviews)</span>
            </div>
            <div className="flex items-baseline gap-3 mb-5">
              <span className="text-black font-black text-3xl font-display">₹{product.price.toLocaleString()}</span>
              {product.orig && <span className="text-black/35 text-lg line-through font-display">₹{product.orig.toLocaleString()}</span>}
              {product.orig && (
                <span className="text-xs font-black text-green-600 bg-green-50 px-2 py-0.5 rounded-full font-display">
                  {Math.round(((product.orig - product.price) / product.orig) * 100)}% OFF
                </span>
              )}
            </div>
            <p className="text-black/55 text-sm leading-relaxed mb-7 font-body">{product.desc}</p>

            {/* Features */}
            <div className="mb-7">
              <p className="text-[10px] text-black/35 tracking-[0.2em] uppercase font-black font-display mb-3">Key Features</p>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-black/70 font-body">
                    <Check size={13} className="text-black shrink-0" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Specs */}
            <div className="mb-8 bg-gray-50 rounded-2xl p-5 border border-black/[0.06]">
              <p className="text-[10px] text-black/35 tracking-[0.2em] uppercase font-black font-display mb-4">Specifications</p>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k}>
                    <p className="text-[10px] text-black/35 uppercase font-black font-display">{k}</p>
                    <p className="text-black text-sm font-semibold mt-0.5 font-body">{v}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Qty + Add to cart */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center border border-black/10 rounded-full overflow-hidden">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-3.5 py-2.5 text-black/50 hover:text-black hover:bg-gray-50 transition-colors">
                  <Minus size={13} />
                </button>
                <span className="px-4 font-black text-sm font-display">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="px-3.5 py-2.5 text-black/50 hover:text-black hover:bg-gray-50 transition-colors">
                  <Plus size={13} />
                </button>
              </div>
              <button
                onClick={handleAdd}
                className="flex-1 bg-black hover:bg-gray-800 text-white font-black tracking-wider uppercase py-3.5 rounded-full flex items-center justify-center gap-2 transition-colors font-display text-sm"
              >
                {added ? <><Check size={14} /> Added to Bag!</> : <><ShoppingBag size={14} /> Add to Bag</>}
              </button>
            </div>
            <button
              onClick={onCheckout}
              className="w-full border-2 border-black hover:bg-black hover:text-white text-black font-black tracking-wider uppercase py-3.5 rounded-full transition-all font-display text-sm"
            >
              Buy Now
            </button>

            {/* Trust strips */}
            <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-black/[0.07]">
              {[
                { icon: <Truck size={14} />, label: "Free Delivery ₹999+" },
                { icon: <Shield size={14} />, label: "100% Authentic" },
                { icon: <RefreshCw size={14} />, label: "7-Day Returns" },
              ].map((t) => (
                <div key={t.label} className="flex flex-col items-center gap-1.5 text-center">
                  <span className="text-black/40">{t.icon}</span>
                  <span className="text-[10px] text-black/40 font-bold font-display">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16 md:mt-24">
          <h2 className="text-black font-black text-2xl md:text-3xl font-display mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} p={p} i={i} onView={(prod) => { window.scrollTo(0, 0); }} onCart={onCart} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── CHECKOUT PAGE ───────────────────────────────────────────────────────────
function CheckoutPage({
  cart, onBack, onHome,
}: {
  cart: CartItem[];
  onBack: () => void;
  onHome: () => void;
}) {
  const [step, setStep] = useState<"account" | "shipping" | "payment" | "done">("account");
  const [isLogin, setIsLogin] = useState(true);
  const [payMethod, setPayMethod] = useState("UPI");

  const items = cart.map((c) => {
    const p = PRODUCTS.find((pr) => pr.id === c.id);
    return { ...p!, qty: c.qty };
  });
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  const stepLabels = ["Account", "Shipping", "Payment"];
  const stepKeys = ["account", "shipping", "payment"] as const;

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <style>{GS}</style>

      {/* Header */}
      <div className="bg-white border-b border-black/[0.06] sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-black/50 hover:text-black text-sm font-bold font-display transition-colors">
            <ChevronLeft size={15} /> Back
          </button>
          <Logo className="h-8" />
          <Lock size={15} className="text-black/30" />
        </div>
      </div>

      {step === "done" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto px-5 py-20 text-center"
        >
          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={28} className="text-white" />
          </div>
          <h2 className="text-black font-black text-3xl font-display mb-3">Order Confirmed!</h2>
          <p className="text-black/50 text-sm font-body mb-2">Order #SN{Math.floor(Math.random() * 90000 + 10000)}</p>
          <p className="text-black/50 text-sm leading-relaxed font-body mb-8">
            You'll receive a confirmation email shortly. Your order will be dispatched within 24 hours in discreet packaging.
          </p>
          <button onClick={onHome} className="bg-black text-white font-black tracking-wider uppercase px-8 py-3.5 rounded-full font-display text-sm hover:bg-gray-800 transition-colors">
            Continue Shopping
          </button>
        </motion.div>
      ) : (
        <div className="max-w-5xl mx-auto px-5 md:px-8 py-8 md:py-12 grid md:grid-cols-[1fr_380px] gap-8">
          {/* Left form */}
          <div>
            {/* Steps */}
            <div className="flex items-center gap-2 mb-8">
              {stepLabels.map((label, i) => {
                const key = stepKeys[i];
                const done = stepKeys.indexOf(step) > i;
                const active = step === key;
                return (
                  <div key={label} className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black font-display transition-all ${done ? "bg-black text-white" : active ? "bg-black text-white" : "bg-black/10 text-black/30"}`}>
                      {done ? <Check size={12} /> : i + 1}
                    </div>
                    <span className={`text-xs font-black uppercase tracking-wider font-display ${active ? "text-black" : "text-black/30"}`}>{label}</span>
                    {i < stepLabels.length - 1 && <div className="w-8 h-px bg-black/10 mx-1" />}
                  </div>
                );
              })}
            </div>

            {/* Account step */}
            {step === "account" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8">
                  <div className="flex gap-4 mb-6 border-b border-black/[0.07] pb-5">
                    {["Login", "Register"].map((t) => (
                      <button key={t} onClick={() => setIsLogin(t === "Login")}
                        className={`text-sm font-black font-display tracking-wide pb-1 transition-all ${(t === "Login") === isLogin ? "text-black border-b-2 border-black" : "text-black/30 hover:text-black/60"}`}>
                        {t}
                      </button>
                    ))}
                    <button className="ml-auto text-sm text-black/35 hover:text-black font-body transition-colors">Continue as Guest →</button>
                  </div>

                  <div className="space-y-4">
                    {!isLogin && (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">First Name</label>
                          <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Aryan" />
                        </div>
                        <div>
                          <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Last Name</label>
                          <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Mehta" />
                        </div>
                      </div>
                    )}
                    <div>
                      <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Email Address</label>
                      <div className="relative">
                        <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/25" />
                        <input className="w-full border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="you@email.com" />
                      </div>
                    </div>
                    {!isLogin && (
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Phone Number</label>
                        <div className="relative">
                          <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/25" />
                          <input className="w-full border border-black/10 rounded-xl pl-10 pr-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="+91 98765 43210" />
                        </div>
                      </div>
                    )}
                    <div>
                      <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Password</label>
                      <input type="password" className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="••••••••" />
                    </div>
                    <button onClick={() => setStep("shipping")} className="w-full bg-black text-white font-black tracking-wider uppercase py-3.5 rounded-full font-display text-sm hover:bg-gray-800 transition-colors mt-2">
                      {isLogin ? "Login & Continue" : "Create Account & Continue"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Shipping step */}
            {step === "shipping" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8">
                  <h3 className="text-black font-black text-lg font-display mb-6 flex items-center gap-2">
                    <MapPin size={16} /> Shipping Address
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">First Name</label>
                        <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Aryan" />
                      </div>
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Last Name</label>
                        <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Mehta" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Phone</label>
                      <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Address Line 1</label>
                      <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Flat / House / Building" />
                    </div>
                    <div>
                      <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Address Line 2</label>
                      <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Street / Locality" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">City</label>
                        <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Mumbai" />
                      </div>
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">State</label>
                        <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="Maharashtra" />
                      </div>
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">PIN Code</label>
                        <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="400001" />
                      </div>
                    </div>
                    <button onClick={() => setStep("payment")} className="w-full bg-black text-white font-black tracking-wider uppercase py-3.5 rounded-full font-display text-sm hover:bg-gray-800 transition-colors mt-2">
                      Continue to Payment
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Payment step */}
            {step === "payment" && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <div className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8">
                  <h3 className="text-black font-black text-lg font-display mb-6 flex items-center gap-2">
                    <CreditCard size={16} /> Payment Method
                  </h3>

                  {/* Payment grid */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    {PAYMENT_METHODS.map((pm) => (
                      <button
                        key={pm.name}
                        onClick={() => setPayMethod(pm.name)}
                        className={`flex items-center justify-center gap-2 rounded-xl p-4 border-2 transition-all ${payMethod === pm.name ? "border-black bg-black/3" : "border-black/[0.08] hover:border-black/20"}`}
                      >
                        <span className="text-sm font-black font-display" style={{ color: pm.color }}>{pm.name}</span>
                        {payMethod === pm.name && <Check size={12} className="text-black" />}
                      </button>
                    ))}
                  </div>

                  {payMethod === "VISA" || payMethod === "Mastercard" ? (
                    <div className="space-y-4 mb-6 p-4 bg-gray-50 rounded-xl border border-black/[0.06]">
                      <div>
                        <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Card Number</label>
                        <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">Expiry</label>
                          <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="MM / YY" />
                        </div>
                        <div>
                          <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">CVV</label>
                          <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="•••" />
                        </div>
                      </div>
                    </div>
                  ) : payMethod === "UPI" ? (
                    <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-black/[0.06]">
                      <label className="text-[10px] text-black/40 uppercase tracking-wider font-black font-display block mb-1.5">UPI ID</label>
                      <input className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" placeholder="yourname@upi" />
                    </div>
                  ) : null}

                  <div className="flex items-center gap-2 text-black/30 text-xs mb-5 font-body">
                    <Lock size={12} /> Secured by 256-bit SSL encryption
                  </div>

                  <button
                    onClick={() => setStep("done")}
                    className="w-full bg-black text-white font-black tracking-wider uppercase py-4 rounded-full font-display text-sm hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Lock size={13} /> Pay ₹{total.toLocaleString()}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order summary */}
          <div className="md:sticky md:top-20 h-fit">
            <div className="bg-white rounded-2xl border border-black/[0.08] p-6">
              <h3 className="text-black font-black text-base font-display mb-5">Order Summary</h3>
              {items.length === 0 ? (
                <p className="text-black/40 text-sm font-body">Your bag is empty</p>
              ) : (
                <div className="space-y-4 mb-5">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-50 border border-black/[0.05] shrink-0">
                        <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-black font-semibold text-xs font-body truncate">{item.name}</p>
                        <p className="text-black/35 text-[10px] font-display mt-0.5">{item.brand}</p>
                        <div className="flex items-center justify-between mt-1.5">
                          <span className="text-[10px] text-black/40 font-body">Qty: {item.qty}</span>
                          <span className="text-black font-black text-sm font-display">₹{(item.price * item.qty).toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-black/[0.07] pt-4 space-y-2 mb-4">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-black/50">Subtotal</span>
                  <span className="text-black font-semibold">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-black/50">Shipping</span>
                  <span className={`font-semibold ${shipping === 0 ? "text-green-600" : "text-black"}`}>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
                </div>
              </div>
              <div className="flex justify-between border-t border-black/[0.07] pt-4">
                <span className="text-black font-black font-display">Total</span>
                <span className="text-black font-black text-lg font-display">₹{total.toLocaleString()}</span>
              </div>

              {shipping > 0 && (
                <p className="text-[10px] text-black/35 mt-3 font-body">Add ₹{(999 - subtotal).toLocaleString()} more for free delivery</p>
              )}

              {/* Payment icons strip */}
              <div className="flex flex-wrap gap-1.5 mt-5 pt-5 border-t border-black/[0.07]">
                {PAYMENT_METHODS.slice(0, 6).map((pm) => (
                  <div key={pm.name} className="px-2 py-1 rounded border border-black/[0.07] text-[9px] font-black font-display" style={{ color: pm.color, background: pm.bg }}>{pm.name}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── ACCOUNT PAGE ─────────────────────────────────────────────────────────────
function AccountPage({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<"profile" | "orders" | "addresses">("profile");
  const orders = [
    { id: "SN84201", date: "15 Jun 2025", total: 3798, status: "Delivered", items: "RAW Papers, Space Case Grinder" },
    { id: "SN79843", date: "02 Jun 2025", total: 1899, status: "In Transit", items: "CVault Storage 1.0L" },
    { id: "SN72110", date: "20 May 2025", total: 499, status: "Delivered", items: "Clipper Metal Lighter" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <style>{GS}</style>
      <div className="bg-white border-b border-black/[0.06] sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-black/50 hover:text-black text-sm font-bold font-display transition-colors">
            <ChevronLeft size={15} /> Back
          </button>
          <Logo className="h-8" />
          <User size={15} className="text-black/30" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 md:px-8 py-10 md:py-14">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center">
            <User size={22} className="text-white" />
          </div>
          <div>
            <h2 className="text-black font-black text-xl font-display">Aryan Mehta</h2>
            <p className="text-black/40 text-sm font-body">aryan@email.com · Mumbai</p>
          </div>
        </div>

        <div className="flex gap-1 bg-black/5 rounded-xl p-1 mb-8 w-fit">
          {(["profile", "orders", "addresses"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-5 py-2 rounded-lg text-sm font-black font-display tracking-wide capitalize transition-all ${tab === t ? "bg-white text-black shadow-sm" : "text-black/40 hover:text-black"}`}>
              {t}
            </button>
          ))}
        </div>

        {tab === "profile" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8">
            <h3 className="text-black font-black text-lg font-display mb-6">Profile Details</h3>
            <div className="grid md:grid-cols-2 gap-5">
              {[["First Name", "Aryan"], ["Last Name", "Mehta"], ["Email", "aryan@email.com"], ["Phone", "+91 98765 43210"]].map(([label, val]) => (
                <div key={label}>
                  <label className="text-[10px] text-black/35 uppercase tracking-wider font-black font-display block mb-1.5">{label}</label>
                  <input defaultValue={val} className="w-full border border-black/10 rounded-xl px-4 py-3 text-sm font-body outline-none focus:border-black/30 transition-colors" />
                </div>
              ))}
            </div>
            <button className="mt-6 bg-black text-white font-black tracking-wider uppercase px-8 py-3 rounded-full font-display text-sm hover:bg-gray-800 transition-colors">
              Save Changes
            </button>
          </motion.div>
        )}

        {tab === "orders" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            {orders.map((o) => (
              <div key={o.id} className="bg-white rounded-2xl border border-black/[0.08] p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center shrink-0">
                    <Package size={16} className="text-black/40" />
                  </div>
                  <div>
                    <p className="text-black font-black text-sm font-display">#{o.id}</p>
                    <p className="text-black/40 text-xs font-body mt-0.5">{o.items}</p>
                    <p className="text-black/30 text-[10px] font-body mt-1">{o.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full font-display ${o.status === "Delivered" ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"}`}>
                    {o.status}
                  </span>
                  <span className="text-black font-black font-display">₹{o.total.toLocaleString()}</span>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {tab === "addresses" && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-black/[0.08] p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-black font-black text-lg font-display">Saved Addresses</h3>
              <button className="flex items-center gap-1.5 text-black/50 hover:text-black text-sm font-bold font-display transition-colors">
                <Plus size={14} /> Add New
              </button>
            </div>
            <div className="border border-black/[0.08] rounded-xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-black font-bold text-sm font-body">Aryan Mehta</p>
                  <p className="text-black/50 text-sm font-body mt-1">Flat 12B, Sunrise Towers<br />Bandra West, Mumbai — 400050<br />Maharashtra, India</p>
                  <p className="text-black/40 text-sm font-body mt-1">+91 98765 43210</p>
                </div>
                <span className="text-[9px] bg-black text-white px-2.5 py-1 rounded-full font-black font-display tracking-wider">DEFAULT</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// ─── HOMEPAGE ─────────────────────────────────────────────────────────────────
function HomePage({
  onView, onCart, onCheckout,
}: {
  onView: (p: typeof PRODUCTS[0]) => void;
  onCart: (id: number) => void;
  onCheckout: () => void;
}) {
  return (
    <>
      <style>{GS}</style>
      <Hero onShop={() => document.getElementById("best-sellers")?.scrollIntoView({ behavior: "smooth" })} />
      <TrustBar />
      <Categories />
      <div id="best-sellers">
        <BestSellers onView={onView} onCart={onCart} />
      </div>
      <NewArrivals onCart={onCart} />
      <Brands />
      <Lifestyle />
      <Reviews />
      <FAQ />
      <Newsletter />
      <InfiniteMarquee />
      <Footer onAccount={() => {}} />
    </>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState<View>("home");
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const addToCart = (id: number) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (existing) return prev.map((c) => c.id === id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { id, qty: 1 }];
    });
  };

  const openProduct = (p: typeof PRODUCTS[0]) => {
    setSelectedProduct(p);
    setView("product");
    window.scrollTo(0, 0);
  };

  const goHome = () => { setView("home"); window.scrollTo(0, 0); };
  const goCheckout = () => { setView("checkout"); window.scrollTo(0, 0); };
  const goAccount = () => { setView("account"); window.scrollTo(0, 0); };

  if (view === "product" && selectedProduct) {
    return (
      <ProductPage
        product={selectedProduct}
        onBack={goHome}
        onCheckout={goCheckout}
        onCart={addToCart}
      />
    );
  }

  if (view === "checkout") {
    return <CheckoutPage cart={cart} onBack={goHome} onHome={goHome} />;
  }

  if (view === "account") {
    return <AccountPage onBack={goHome} />;
  }

  return (
    <div className="min-h-screen bg-white font-body">
      <Navbar
        cartCount={cartCount}
        onCart={goCheckout}
        onAccount={goAccount}
        onHome={goHome}
        onSearch={() => {}}
      />
      <HomePage onView={openProduct} onCart={addToCart} onCheckout={goCheckout} />
    </div>
  );
}
