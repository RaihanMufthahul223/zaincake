"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./styles.module.css";

// ============================================================
// CONFIG – Ganti nomor WA di sini
// ============================================================
const WA_NUMBER = "6282215725846"; // Ganti dengan nomor WhatsApp Anda (awali dengan 62)

// ============================================================
// DATA PRODUK
// ============================================================
const products = [
  {
    id: "bolen",
    name: "Kue Bolen Coklat Keju",
    category: "Pastry Premium",
    image: "/bolen1.png",
    description:
      "Perpaduan sempurna antara pastry berlapis renyah dengan isian coklat pekat dan keju leleh yang gurih. Setiap gigitan adalah ledakan rasa yang tak terlupakan!",
    highlights: [
      { icon: "🍫", text: "Coklat premium dark & milk blend" },
      { icon: "🧀", text: "Keju cheddar leleh melimpah" },
      { icon: "✨", text: "Kulit pastry berlapis renyah" },
    ],
    price: "Mulai Rp 45.000",
    badge: "Terlaris",
    featured: true,
    waMessage:
      "Halo ZainCake! 👋\n\nSaya tertarik memesan:\n\n🍫🧀 *Kue Bolen Coklat Keju*\n💰 Harga: Mulai Rp 45.000\n\n📝 _Pastry berlapis renyah dengan isian coklat pekat & keju leleh yang gurih._\n\n✅ Coklat premium dark & milk blend\n✅ Keju cheddar leleh melimpah\n✅ Kulit pastry berlapis renyah\n\nBoleh bantu konfirmasi ketersediaan & cara pemesanan? 🙏",
  },
  {
    id: "bolujadul",
    name: "Kue Bolu Jadul",
    category: "Kue Tradisional",
    image: "/bolu-jadul.png",
    description:
      "Resep warisan nenek moyang yang tetap relevan hingga kini. Tekstur lembut mengembang dengan aroma vanila yang nostalgik — bikin kangen masa kecil!",
    highlights: [
      { icon: "🌾", text: "Tepung pilihan berkualitas tinggi" },
      { icon: "🥚", text: "Telur kampung segar" },
      { icon: "💛", text: "Aroma vanila yang menggiurkan" },
    ],
    price: "Mulai Rp 55.000",
    badge: null,
    featured: false,
    waMessage:
      "Halo ZainCake! 👋\n\nSaya tertarik memesan:\n\n🍰 *Kue Bolu Jadul*\n💰 Harga: Mulai Rp 35.000\n\n📝 _Resep warisan nenek moyang — tekstur lembut mengembang dengan aroma vanila yang nostalgik._\n\n✅ Tepung pilihan berkualitas tinggi\n✅ Telur kampung segar\n✅ Aroma vanila yang menggiurkan\n\nBoleh bantu konfirmasi ketersediaan & cara pemesanan? 🙏",
  },
  {
    id: "boluketan",
    name: "Bolu Ketan Keju",
    category: "Kue Spesial",
    image: "/bolu-ketan.png",
    description:
      "Inovasi unik bolu berbahan tepung ketan yang menghasilkan tekstur kenyal, lembut, dan padat rasa. Dibalut keju meleleh di atasnya — kombinasi tak tertandingi!",
    highlights: [
      { icon: "🌿", text: "Tepung ketan pilihan spesial" },
      { icon: "🧀", text: "Topping keju double melt" },
      { icon: "🤤", text: "Tekstur kenyal & lembut" },
    ],
    price: "Mulai Rp 75.000",
    badge: "Spesial",
    featured: false,
    waMessage:
      "Halo ZainCake! 👋\n\nSaya tertarik memesan:\n\n🧀✨ *Bolu Ketan Keju*\n💰 Harga: Mulai Rp 50.000\n\n📝 _Inovasi unik bolu tepung ketan — tekstur kenyal, lembut & padat rasa, dibalut keju meleleh._\n\n✅ Tepung ketan pilihan spesial\n✅ Topping keju double melt\n✅ Tekstur kenyal & lembut\n\nBoleh bantu konfirmasi ketersediaan & cara pemesanan? 🙏",
  },
  {
    id: "kuesusbuah",
    name: "Kue Sus Buah",
    category: "Pastry Segar",
    image: "/kue-sus.png",
    description:
      "Perpaduan kulit sus yang renyah dan ringan dengan isian vla lembut, lalu dimahkotai potongan buah-buahan segar berwarna-warni. Menyegarkan, cantik, dan tak bisa berhenti di satu!",
    highlights: [
      { icon: "🍓", text: "Buah segar: stroberi, kiwi, jeruk" },
      { icon: "🍮", text: "Vla vanilla custard lembut" },
      { icon: "🥐", text: "Kulit sus renyah & ringan" },
    ],
    price: "Mulai Rp 35.000",
    badge: "Baru",
    featured: false,
    waMessage:
      "Halo ZainCake! 👋\n\nSaya tertarik memesan:\n\n🍓🥐 *Kue Sus Buah*\n💰 Harga: Mulai Rp 35.000\n\n📝 _Kulit sus renyah & ringan dengan vla lembut, dimahkotai potongan buah-buahan segar._\n\n✅ Buah segar: stroberi, kiwi, jeruk\n✅ Vla vanilla custard lembut\n✅ Kulit sus renyah & ringan\n\nBoleh bantu konfirmasi ketersediaan, pilihan buah & cara pemesanan? 🙏",
  },
];

// ============================================================
// TESTIMONIALS
// ============================================================
const testimonials = [
  {
    id: 1,
    name: "Dewi Rahayu",
    location: "Bandung",
    initials: "DR",
    text: "Bolen coklat kejunya JUARA banget! Kulitnya renyah banget, isiannya melimpah. Udah repeat order 3x dan nggak bosen-bosen. Recommended banget!",
    rating: 5,
    product: "Kue Bolen Coklat Keju",
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    location: "Jakarta",
    initials: "SN",
    text: "Bolu jadulnya bikin saya nostalgia masa kecil. Teksturnya lembut banget, nggak terlalu manis. Cocok buat oleh-oleh keluarga. Packing-nya juga rapi!",
    rating: 5,
    product: "Kue Bolu Jadul",
  },
  {
    id: 3,
    name: "Ahmad Fauzi",
    location: "Surabaya",
    initials: "AF",
    text: "Bolu ketan kejunya beda banget dari yang lain! Teksturnya kenyal tapi lembut, kejunya banyak. Pesan buat hadiah anniversary istri, katanya enak banget!",
    rating: 5,
    product: "Bolu Ketan Keju",
  },
];

// ============================================================
// NAVBAR COMPONENT
// ============================================================
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo ZainCake! Saya ingin tahu lebih lanjut tentang produk kue kalian 🍰"
  )}`;

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.navInner}>
          <a href="#" className={styles.logo} id="nav-logo">
            <span className={styles.logoIcon}>🎂</span>
            <span className={styles.logoText}>
              Zain<span>Cake</span>
            </span>
          </a>

          <ul className={styles.navLinks}>
            <li>
              <a href="#produk" id="nav-produk">
                Produk
              </a>
            </li>
            <li>
              <a href="#keunggulan" id="nav-keunggulan">
                Keunggulan
              </a>
            </li>
            <li>
              <a href="#testimoni" id="nav-testimoni">
                Testimoni
              </a>
            </li>
            <li>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className={styles.navCta} id="nav-order">
                🛒 Pesan Sekarang
              </a>
            </li>
          </ul>

          <button
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            id="menu-toggle"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`} id="mobile-menu">
        <a href="#produk" onClick={() => setMenuOpen(false)}>
          🎂 Produk
        </a>
        <a href="#keunggulan" onClick={() => setMenuOpen(false)}>
          ⭐ Keunggulan
        </a>
        <a href="#testimoni" onClick={() => setMenuOpen(false)}>
          💬 Testimoni
        </a>
        <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
          🟢 Pesan via WhatsApp
        </a>
      </div>
    </>
  );
}

// ============================================================
// HERO SECTION
// ============================================================
function HeroSection() {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo ZainCake! Saya mau pesan kue 🍰 Bisa bantu saya?\n\nMohon kirimkan daftar produk dan harganya ya!"
  )}`;

  return (
    <section className={styles.hero} id="beranda">
      <div className={styles.heroBgPattern} />
      <div className={styles.heroOverlay} />

      <div className={styles.heroContent}>
        <div className={styles.heroLeft}>
          <div className={styles.heroBadge}>
            <span>✨</span>
            <span>Homemade · Fresh · Premium</span>
          </div>

          <h1 className={styles.heroTitle}>
            Kue Lezat{" "}
            <em>Dibuat dengan</em>{" "}
            Sepenuh Hati
          </h1>

          <p className={styles.heroSubtitle}>
            Setiap kue ZainCake menggunakan bahan-bahan pilihan terbaik,
            diracik dengan resep spesial dan dibuat fresh setiap hari.
            Nikmati cita rasa homemade yang autentik, langsung ke tangan Anda!
          </p>

          <div className={styles.heroCtas}>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa"
              id="hero-order-btn"
            >
              <span>💬</span>
              Pesan Sekarang
            </a>
            <a href="#produk" className="btn btn-outline" style={{ color: "white", borderColor: "rgba(255,255,255,0.5)" }} id="hero-see-products">
              Lihat Produk
            </a>
          </div>

          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>500+</span>
              <span className={styles.heroStatLabel}>Pelanggan Puas</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>4</span>
              <span className={styles.heroStatLabel}>Varian Kue</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNum}>100%</span>
              <span className={styles.heroStatLabel}>Fresh Setiap Hari</span>
            </div>
          </div>
        </div>

        <div className={styles.heroRight}>
          <div className={styles.heroImageWrapper}>
            <Image
              src="/hero.png"
              alt="ZainCake - Kue Homemade Premium"
              width={480}
              height={420}
              className={styles.heroImg}
              priority
            />

            <div className={`${styles.heroBadgeFloat} ${styles.left}`}>
              <span className={styles.emoji}>🍰</span>
              <div className={styles.text}>
                <strong>Fresh Everyday</strong>
                <span>Dibuat baru setiap hari</span>
              </div>
            </div>

            <div className={`${styles.heroBadgeFloat} ${styles.right}`}>
              <span className={styles.emoji}>⭐</span>
              <div className={styles.text}>
                <strong>Rating 5.0</strong>
                <span>Dari 500+ pelanggan</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollIndicatorDot} />
        <span>SCROLL</span>
      </div>
    </section>
  );
}

// ============================================================
// TAGLINE STRIP
// ============================================================
function TaglineStrip() {
  const items = [
    "Kue Homemade Berkualitas",
    "Fresh Setiap Hari",
    "Bahan Premium Pilihan",
    "Bebas Pengawet",
    "Dikirim dengan Cinta",
    "Pesan via WhatsApp",
    "Rasa Autentik",
    "Dijamin Lezat",
  ];

  return (
    <div className={styles.taglineStrip} aria-hidden="true">
      <div className={styles.taglineTrack}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className={styles.taglineItem}>
            <span className={styles.taglineDot} />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// PRODUCT CARD
// ============================================================
function ProductCard({ product }: { product: (typeof products)[0] }) {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(product.waMessage)}`;

  return (
    <div className={`${styles.productCard} ${product.featured ? styles.featured : ""}`} id={`product-${product.id}`}>
      {product.badge && (
        <span className={styles.productBadge}>{product.badge}</span>
      )}

      <div className={styles.productImageWrapper}>
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={260}
          className={styles.productImg}
        />
      </div>

      <div className={styles.productBody}>
        <p className={styles.productCategory}>{product.category}</p>
        <h3 className={styles.productName}>{product.name}</h3>
        <p className={styles.productDesc}>{product.description}</p>

        <ul className={styles.productHighlights}>
          {product.highlights.map((h, i) => (
            <li key={i} className={styles.productHighlight}>
              <span className={styles.icon}>{h.icon}</span>
              <span>{h.text}</span>
            </li>
          ))}
        </ul>

        <div className={styles.productFooter}>
          <div className={styles.productPrice}>
            <span className={styles.productPriceLabel}>Harga</span>
            <span className={styles.productPriceValue}>{product.price}</span>
          </div>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.orderBtn}
            id={`order-btn-${product.id}`}
          >
            <span>💬</span>
            Pesan
          </a>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PRODUCTS SECTION
// ============================================================
function ProductsSection() {
  return (
    <section className={styles.productsSection} id="produk">
      <div className="container">
        <div className={styles.productsSectionHeader}>
          <span className="section-label">Menu Pilihan</span>
          <h2 className="section-title">
            Empat Varian Kue <br />
            yang Bikin Ketagihan
          </h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Dari pastry renyah hingga bolu klasik, setiap gigitan menghadirkan
            kebahagiaan. Pilih favoritmu dan pesan sekarang!
          </p>
        </div>

        <div className={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// WHY US SECTION
// ============================================================
function WhyUsSection() {
  const features = [
    {
      icon: "🌿",
      title: "Bahan Segar & Natural",
      desc: "Kami hanya menggunakan bahan-bahan pilihan berkualitas tinggi tanpa pengawet buatan. Kesehatan dan kenikmatan Anda adalah prioritas utama kami.",
    },
    {
      icon: "👩‍🍳",
      title: "Dibuat dengan Cinta",
      desc: "Setiap kue diproses secara manual dengan teknik homemade tradisional. Kualitas rasa yang konsisten karena setiap kue mendapat perhatian penuh.",
    },
    {
      icon: "🚀",
      title: "Proses Cepat & Mudah",
      desc: "Cukup chat WhatsApp, konfirmasi pesanan, dan kue segar siap dikirim. Prosesnya simpel, pengalaman belanjanya menyenangkan!",
    },
    {
      icon: "📦",
      title: "Packaging Cantik & Aman",
      desc: "Setiap kue dikemas secara higienis dan estetik. Cocok untuk hadiah, oleh-oleh, atau konsumsi sehari-hari.",
    },
  ];

  return (
    <section className={styles.whySection} id="keunggulan">
      <div className="container">
        <div className={styles.whyGrid}>
          <div className={styles.whyImageStack}>
            <Image
              src="/bolu-ketan.png"
              alt="Kue ZainCake berkualitas premium"
              width={400}
              height={400}
              className={styles.whyImgMain}
            />
            <Image
              src="/bolen1.png"
              alt="Kue Bolen Coklat Keju ZainCake"
              width={300}
              height={300}
              className={styles.whyImgSecondary}
            />
          </div>

          <div>
            <span className="section-label">Mengapa ZainCake?</span>
            <h2 className="section-title">
              Lebih dari Sekedar <br />
              Kue Biasa
            </h2>
            <p className="section-subtitle">
              Kami percaya kue yang baik bukan hanya soal rasa, tapi soal
              pengalaman dan kenangan yang diciptakan bersama orang-orang tercinta.
            </p>

            <div className={styles.whyFeaturesList}>
              {features.map((f, i) => (
                <div className={styles.whyFeature} key={i}>
                  <div className={styles.whyFeatureIcon}>{f.icon}</div>
                  <div className={styles.whyFeatureContent}>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// TESTIMONIAL SECTION
// ============================================================
function TestimonialSection() {
  return (
    <section className={styles.testimonialSection} id="testimoni">
      <div className="container">
        <div className={styles.testimonialSectionHeader}>
          <span className="section-label">Kata Pelanggan</span>
          <h2 className="section-title">Mereka Sudah Merasakannya</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Ribuan senyum dari pelanggan setia kami adalah bukti nyata
            komitmen ZainCake terhadap kualitas dan kelezatan.
          </p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((t) => (
            <div key={t.id} className={styles.testimonialCard} id={`testimonial-${t.id}`}>
              <div className={styles.testimonialStars}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>

              <p className={styles.testimonialText}>{t.text}</p>

              <div className={styles.testimonialAuthor}>
                <div className={styles.testimonialAvatar}>{t.initials}</div>
                <div className={styles.testimonialAuthorInfo}>
                  <strong>{t.name}</strong>
                  <span>
                    {t.location} · {t.product}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CTA SECTION
// ============================================================
function CtaSection() {
  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo ZainCake! 🍰 Saya tertarik untuk memesan kue.\n\nBisa bantu saya pilih produk yang tepat dan info harga terbaru?"
  )}`;

  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaCard}>
          <span className={styles.ctaEmoji}>🎂</span>
          <h2 className={styles.ctaTitle}>
            Siap Memesan Kue Impianmu?
          </h2>
          <p className={styles.ctaSubtitle}>
            Jangan tunda kesenangan! Chat kami sekarang dan dapatkan kue
            homemade lezat langsung ke pintu rumahmu. Respon cepat, pelayanan ramah!
          </p>

          <div className={styles.ctaButtons}>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaBtnWa}
              id="cta-order-btn"
            >
              <span style={{ fontSize: "1.5rem" }}>💬</span>
              Chat WhatsApp Sekarang
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FOOTER
// ============================================================
function Footer() {
  const waLink = `https://wa.me/${WA_NUMBER}`;

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <span className={styles.logoText}>
              Zain<span>Cake</span>
            </span>
            <p>
              Menghadirkan kue homemade berkualitas premium dengan cita rasa
              autentik yang dibuat dengan bahan-bahan terbaik dan penuh cinta.
            </p>
          </div>

          <div className={styles.footerCol}>
            <h4>Menu Produk</h4>
            <ul className={styles.footerLinks}>
              <li>
                <a href="#produk">🍫 Kue Bolen Coklat Keju</a>
              </li>
              <li>
                <a href="#produk">🍰 Kue Bolu Jadul</a>
              </li>
              <li>
                <a href="#produk">🧀 Bolu Ketan Keju</a>
              </li>
              <li>
                <a href="#produk">🍓 Kue Sus Buah</a>
              </li>
            </ul>
          </div>

          <div className={styles.footerCol}>
            <h4>Kontak Kami</h4>
            <div className={styles.footerContact}>
              <div className={styles.footerContactItem}>
                <span className={styles.icon}>💬</span>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  WhatsApp Kami
                </a>
              </div>
              <div className={styles.footerContactItem}>
                <span className={styles.icon}>🕐</span>
                <span>Senin – Minggu, 08.00 – 20.00</span>
              </div>
              <div className={styles.footerContactItem}>
                <span className={styles.icon}>📍</span>
                <span>Indonesia</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© 2025 ZainCake. Dibuat dengan ❤️ untuk para pecinta kue.</p>
          <div className={styles.footerSocials}>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className={styles.footerSocial} aria-label="WhatsApp">
              💬
            </a>
            <a href="#" className={styles.footerSocial} aria-label="Instagram">
              📷
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// FLOATING WA BUTTON (mobile)
// ============================================================
function FloatingWAButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo ZainCake! 👋\n\nSaya ingin melihat daftar produk & harga terbaru.\nBisa bantu saya? 🍰"
  )}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles.floatingWA} ${visible ? styles.floatingWAVisible : ""}`}
      aria-label="Chat WhatsApp"
      id="floating-wa-btn"
    >
      <span className={styles.floatingWAIcon}>💬</span>
      <span className={styles.floatingWALabel}>Pesan Sekarang</span>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TaglineStrip />
        <ProductsSection />
        <WhyUsSection />
        <TestimonialSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingWAButton />
    </>
  );
}
