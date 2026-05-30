import "./home.css";
import { Navigation, Pagination, Scrollbar, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

function Home() {
  let collection = [
    { name: "Moonwatch", url: "https://www.omegawatches.com/assets/moonwatch/assets/images/watches/31032425001002-m.png" },
    { name: "Planet Ocean", url: "https://swissparadise.in/cdn/shop/files/omega-seamaster-planet-ocean-6000m-co-axial-master-chronometer-45-5-mm-21530462103002-bbbb21.png?v=1725456014" },
    { name: "Ladymatic", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-de-ville-ladymatic-co-axial-chronometer-34-mm-42530342055002-c5a694.png?w=1024" },
    { name: "Heritage Models", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-speedmaster-_57-co-axial-master-chronometer-chronograph-40-5-mm-33212415103001-4080b1.png?w=210" },
    { name: "Constellation", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-observatory-co-axial-master-chronometer-39-4-mm-14013392103001-c9eff5.png?w=230" },
  ];

  let watches = [
    { name: "Omega Constellation", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-constellation-140-13-39-21-01-001.jpg", price: "₹ 12,61,200" },
    { name: "Omega Constellation", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-constellation-140-13-39-21-03-001.jpg", price: "₹ 11,28,400" },
    { name: "Omega Constellation", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-constellation-131-10-28-60-02-002.jpg", price: "₹ 3,58,500" },
    { name: "Omega Speedmaster", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-speedmaster-310-30-42-50-01-002.jpg", price: "₹ 9,29,300" },
    { name: "Omega De Ville", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-de-ville-434-25-34-20-58-001.jpg", price: "₹ 15,50,800" },
    { name: "Omega Seamaster", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-seamaster-210-30-42-20-03-001.jpg", price: "₹ 6,90,300" },
    { name: "Omega Speedmaster", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-speedmaster-310-32-42-50-04-001.jpg", price: "₹ 9,02,700" },
    { name: "Omega Constellation", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-constellation-130-23-39-21-03-001.jpg", price: "₹ 12,28,000" }
  ];

  let gifts = [
    { name: "Omega Aqua Key holder", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-aqua-key-holder-KA02TI0000105-e49930.png?w=230", price: "₹ 45,100" },
    { name: "Omega Constellation", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-constellation-130-23-39-21-03-001.jpg", price: "₹ 12,28,000" },
    { name: "Omega NATO strap", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-nato-polyamide-multicolour-031CWZ014739w-e7d26c.png?w=550", price: "₹ 41,200" },
    { name: "Omega Aqua Sailing", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-aqua-sailing-bracelet-BA02CW00003RX-ba9eaa.png?w=550", price: "₹ 43,800" },
    { name: "Omegamania Cufflinks", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-omegamania-cufflinks-CA02ST0001705-038098.png?w=550", price: "₹ 71,700" },
    { name: "Omega Speedmaster", url: "https://cdn1.ethoswatches.com/media/catalog/product/cache/06b0325fe0d1ea074c67035fe5935845/o/m/omega-speedmaster-310-30-42-50-01-002.jpg", price: "₹ 9,29,300" },
    { name: "Seamaster Diver 300M", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-seamaster-diver-300m-co-axial-master-chronometer-42-mm-21030422003001-5c4934.png?w=550", price: "₹ 6,90,300" },
    { name: "Constellation Bracelet", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-bracelet-BA01BC040020X-936eb1.png?w=550", price: "₹ 2,98,700" },
  ];

  let accessories = [
    { name: "Omega NATO strap", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-nato-polyamide-multicolour-031CWZ014739w-e7d26c.png?w=550", price: "₹ 41,200" },
    { name: "Omega NATO strap", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-nato-polyester-blue-031CWZ011614w-e22459.png?w=550", price: "₹ 21,200" },
    { name: "Two-piece strap", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-two-piece-seamaster-planet-ocean-600m-orange-rubber-strap-032Z021357_94521883-c9be74.png?w=550", price: "₹ 63,800" },
    { name: "Constellation Bracelet", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-constellation-bracelet-BA01BC0100305-d93697.png?w=550", price: "₹ 5,64,200" },
    { name: "OMEGA Flower Bracelet", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-flower-bracelet-B603BG0700405-d6f692.png?w=550", price: "₹ 1,44,400" },
    { name: "Fine Leather Watch box", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-fine-leather-watch-box-7070310014-fd368f.png?w=550", price: "₹ 31,900" },
    { name: "Fine Leather Buckle", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-fine-leather-buckle-7020640001-fcbbce.png?w=550", price: "₹ 25,200" },
    { name: "Omega Sunglasses", url: "https://www.omegawatches.com/media/catalog/product/o/m/omega-man-round-style-sunglasses-OM0019-H5332V-606bee.png?w=550", price: "₹ 44,500" },
  ];


  return (
    <>
      <header>
        <img src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Omega_Logo.svg" alt="Omega" id='logo' />
        <input id="searchBox" type="text" placeholder="Search watches here" />
        <nav className="nav-links">
            <a href="/">Home</a>
            <a href="#watches">Watches</a>
            <a href="#gifts">Gifts</a>
            <a href="#accessories">Accessories</a>
        </nav>
      </header>

      <div className="hero">
        <div className="Intro">
          <h1>Omega Watches</h1>
          <p>MADE BY HAND FOR EVERY KIND OF WRIST</p>
        </div>
      </div>

      <div className="Famous">
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={400}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 400 },
            768: { slidesPerView: 2, spaceBetween: 400 },
            1024: { slidesPerView: 3, spaceBetween: 400 },
            1280: { slidesPerView: 4, spaceBetween: 400 },
            1536: { slidesPerView: 5, spaceBetween: 400 }
          }}
        >
          {collection.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="watch-card">
                <img className="collection-img" src={item.url} alt={item.name} />
                <h3 className="collection-name">{item.name}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className="abc">
        <h2 className="ProHeading">Omega: Timeless Excellence, Crafted for Generations</h2>
        <div className="ProImg">
          <img src="https://images.secondmovement.com/media/catalog/product/cache/105b3c9229095e8c1e373d2e9464b4da/o/m/omega-seamaster-232-90-44-22-03-001-multiple-1.jpg" alt="Omega Seamaster" />
          <img src="https://images.secondmovement.com/media/catalog/product/cache/105b3c9229095e8c1e373d2e9464b4da/o/m/omega-speedmaster-311-30-42-30-01-005-multiple-1.jpg" alt="Omega Speedmaster" />
          <img src="https://images.secondmovement.com/media/catalog/product/cache/105b3c9229095e8c1e373d2e9464b4da/o/m/omega-seamaster-215-30-46-51-03-001-1-multiple-1.jpg" alt="Omega Speedmaster" />
        </div>
      </div>
{/* ................................................................................ */}
      <div className="product">
        <h1 className="section-header" id="watches">Bestseller Watches</h1>
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 7 },
            768: { slidesPerView: 2, spaceBetween: 7 },
            1024: { slidesPerView: 3, spaceBetween: 7 },
            1280: { slidesPerView: 4, spaceBetween: 7 },
            1536: { slidesPerView: 5, spaceBetween: 7 }
          }}
        >
          {watches.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="card">
                <img className="product-img" src={item.url} alt={item.name} />
                <h3 className="product-name">{item.name}</h3>
                <h4 className="product-price">{item.price}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <h1 className="section-header" id="accessories">Bestseller Accessories</h1>
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 7 },
            768: { slidesPerView: 2, spaceBetween: 7 },
            1024: { slidesPerView: 3, spaceBetween: 7 },
            1280: { slidesPerView: 4, spaceBetween: 7 },
            1536: { slidesPerView: 5, spaceBetween: 7 }
          }}
        >
          {accessories.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="card">
                <img className="product-img" src={item.url} alt={item.name} />
                <h3 className="product-name">{item.name}</h3>
                <h4 className="product-price">{item.price}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <h1 className="section-header" id="gifts">Bestseller Gifts</h1>
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2, spaceBetween: 7 },
            768: { slidesPerView: 2, spaceBetween: 7 },
            1024: { slidesPerView: 3, spaceBetween: 7 },
            1280: { slidesPerView: 4, spaceBetween: 7 },
            1536: { slidesPerView: 5, spaceBetween: 7 }
          }}
        >
          {gifts.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="card">
                <img className="product-img" src={item.url} alt={item.name} />
                <h3 className="product-name">{item.name}</h3>
                <h4 className="product-price">{item.price}</h4>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <footer className="footer">
        <div className="footer-container">
          
          {/* Logo & Social Section */}
          <div className="footer-section">
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Omega_Logo.svg" alt="Omega" className="footer-logo" />
            <p className="footer-tagline">Timeless Excellence Since 1848</p>
            <div className="social-links">
              <a href="/" className="social-icon">📘</a>
              <a href="/" className="social-icon">📷</a>
              <a href="/" className="social-icon">▶️</a>
              <a href="/" className="social-icon">🐦</a>
              <a href="/" className="social-icon">🔗</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/watches">Watches</a></li>
              <li><a href="/gifts">Gifts</a></li>
              <li><a href="/accessories">Accessories</a></li>
              <li><a href="/new-arrivals">New Arrivals</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/faq">FAQ</a></li>
              <li><a href="/shipping">Shipping Info</a></li>
              <li><a href="/returns">Returns & Exchanges</a></li>
              <li><a href="/warranty">Warranty</a></li>
            </ul>
          </div>

          {/* Collections */}
          <div className="footer-section">
            <h4>Collections</h4>
            <ul>
              <li><a href="/speedmaster">Speedmaster</a></li>
              <li><a href="/seamaster">Seamaster</a></li>
              <li><a href="/constellation">Constellation</a></li>
              <li><a href="/deville">De Ville</a></li>
              <li><a href="/museum">Museum Collection</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>&copy; 2024 Omega Watches. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/cookies">Cookie Settings</a>
          </div>
        </div>
      </footer>
          
    </>
  );
}

export default Home;