import React, { useEffect } from 'react';
import { Route, Routes, Link, useLocation } from 'react-router-dom';
import { Phone, MessageSquare, Menu, X, Facebook, Instagram, Twitter, MapPin, CheckCircle, Star, Mail } from 'lucide-react';

// Components
const Header = () => (
  <header style={{
    height: 'var(--header-height)',
    display: 'flex',
    alignItems: 'center',
    position: 'sticky',
    top: 0,
    backgroundColor: '#fff',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    zIndex: 1000
  }}>
    <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src="/logo.png" alt="Shabeel" style={{ height: '50px' }} />
        <span style={{ fontWeight: 700, fontSize: '1.5rem', color: 'var(--primary-color)' }}>Shabeel</span>
      </Link>

      <nav style={{ display: 'flex', gap: '30px' }}>
        <Link to="/" style={{ fontWeight: 500 }}>Home</Link>
        <Link to="/properties" style={{ fontWeight: 500 }}>Properties</Link>
        <Link to="/about" style={{ fontWeight: 500 }}>About</Link>
        <Link to="/contact" style={{ fontWeight: 500 }}>Contact</Link>
      </nav>

      <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
        <a href="tel:+2520637193886" style={{ display: 'flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
          <Phone size={18} /> +252 0637193886
        </a>
        <a href="https://wa.me/2520637193886" className="btn btn-primary" style={{ padding: '8px 16px' }}>
          <MessageSquare size={18} /> WhatsApp
        </a>
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer style={{ backgroundColor: 'var(--accent-color)', color: '#fff', padding: '60px 0 20px' }}>
    <div className="container">
      <div className="grid grid-3" style={{ marginBottom: '40px' }}>
        <div>
          <h3 style={{ color: '#fff', marginBottom: '20px' }}>Shabeel Rental House</h3>
          <p style={{ color: '#aaa', maxWidth: '300px' }}>Connecting tenants with verified rental homes. Local expertise you can trust.</p>
        </div>
        <div>
          <h3 style={{ color: '#fff', marginBottom: '20px' }}>Quick Links</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/" style={{ color: '#aaa' }}>Home</Link></li>
            <li><Link to="/properties" style={{ color: '#aaa' }}>Properties</Link></li>
            <li><Link to="/about" style={{ color: '#aaa' }}>About Us</Link></li>
            <li><Link to="/contact" style={{ color: '#aaa' }}>Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 style={{ color: '#fff', marginBottom: '20px' }}>Contact Info</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px', color: '#aaa' }}>
            <li style={{ display: 'flex', gap: '10px' }}><MapPin size={18} /> hargeisa, somaliland</li>
            <li style={{ display: 'flex', gap: '10px' }}><Phone size={18} /> +252 0637193886</li>
            <li style={{ display: 'flex', gap: '10px' }}><MessageSquare size={18} /> maxamedmooge324@gmail.com</li>
          </ul>
        </div>
      </div>
      <div style={{ borderTop: '1px solid #333', paddingTop: '20px', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
        &copy; {new Date().getFullYear()} Shabeel Rental House. All rights reserved.
      </div>
    </div>
  </footer>
);

// Pages
const Home = () => {
  const featured = [
    { id: 1, title: "Modern 3-Bedroom Villa", loc: "Dayniile, Mogadishu", price: "$450/mo", tag: "New" },
    { id: 2, title: "Luxury Apartment", loc: "Wadajir, Mogadishu", price: "$600/mo", tag: "Verified" },
    { id: 3, title: "Cozy Family Home", loc: "Hodan, Mogadishu", price: "$350/mo", tag: "Hot" },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section style={{
        height: 'calc(100vh - var(--header-height))',
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/hero.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        color: '#fff'
      }}>
        <div className="container">
          <div className="reveal-left active" style={{ maxWidth: '600px' }}>
            <h1 style={{ fontSize: '3.5rem', color: '#fff', lineHeight: 1.2, marginBottom: '20px' }}>
              Find Verified Rental Homes You Can Trust
            </h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>
              Helping people find clean, affordable, and verified rental homes in Somalia.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              <Link to="/properties" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '15px 30px' }}>View Properties</Link>
              <a href="https://wa.me/2520637193886" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff', fontSize: '1.1rem', padding: '15px 30px' }}>WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>Why Choose Shabeel Rental?</h2>
            <p>We redefine the rental experience with trust and transparency.</p>
          </div>
          <div className="grid grid-3">
            {[
              { icon: <CheckCircle size={40} color="var(--primary-color)" />, title: "Verified Properties", desc: "Every listing is manually checked for quality and safety." },
              { icon: <Star size={40} color="var(--primary-color)" />, title: "Transparent Pricing", desc: "No hidden fees or surprises. What you see is what you pay." },
              { icon: <MapPin size={40} color="var(--primary-color)" />, title: "Local Market Expertise", desc: "We know every corner of the city to provide the best advice." }
            ].map((item, i) => (
              <div key={i} className={`reveal stagger-${i + 1}`} style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', textAlign: 'center', boxShadow: 'var(--shadow)' }}>
                <div style={{ marginBottom: '20px' }}>{item.icon}</div>
                <h3 style={{ marginBottom: '15px' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="section">
        <div className="container">
          <div className="section-title reveal">
            <h2>Featured Properties</h2>
            <p>Our handpicked selection of top-rated homes.</p>
          </div>
          <div className="grid grid-3">
            {featured.map((prop, i) => (
              <div key={prop.id} className={`reveal stagger-${(i % 3) + 1}`} style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow)', border: '1px solid var(--border-color)' }}>
                <div style={{ height: '250px', backgroundColor: '#ddd', position: 'relative' }}>
                  <img src="/hero.png" alt={prop.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span style={{
                    position: 'absolute', top: '15px', left: '15px',
                    backgroundColor: 'var(--primary-color)', color: '#fff',
                    padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600
                  }}>
                    {prop.tag}
                  </span>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ marginBottom: '5px' }}>{prop.title}</h3>
                  <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '15px' }}>
                    <MapPin size={16} /> {prop.loc}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-color)' }}>{prop.price}</span>
                    <a href="https://wa.me/2520637193886" className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>Enquire</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/properties" className="btn btn-primary">View All Properties</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" style={{ backgroundColor: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-title reveal">
            <h2>What Our Clients Say</h2>
            <p>Don't just take our word for it. Join hundreds of happy families.</p>
          </div>
          <div className="grid grid-3">
            {[
              { name: "Ahmed Mohamed", role: "Tenant in Hodan", text: "Finding a home was so easy with Shabeel. The property was exactly as advertised and the team was very professional.", stars: 5 },
              { name: "Fartun Ali", role: "Villa Renter", text: "I love the transparency. No hidden fees, and the WhatsApp response was incredibly fast. Highly recommended!", stars: 5 },
              { name: "Hassan Nur", role: "Apartment Tenant", text: "Safe neighborhoods and verified listings. Shabeel is the only broker I trust in the city now.", stars: 5 }
            ].map((testi, i) => (
              <div key={i} className={`reveal stagger-${(i % 3) + 1}`} style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: 'var(--shadow)', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[...Array(testi.stars)].map((_, s) => <Star key={s} size={18} fill="#ffc107" color="#ffc107" />)}
                </div>
                <p style={{ fontStyle: 'italic', color: 'var(--text-main)', fontSize: '1rem' }}>"{testi.text}"</p>
                <div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '2px' }}>{testi.name}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{testi.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local Expertise */}
      <section className="section" style={{ backgroundColor: 'var(--accent-color)', color: '#fff' }}>
        <div className="container">
          <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '60px' }}>
            <div className="reveal-left">
              <h2 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '20px' }}>Local Expertise for Luxury Homes</h2>
              <p style={{ marginBottom: '20px', opacity: 0.8 }}>
                With years of experience in the local market, we specialize in high-end rental properties that offer tanto comfort and security. Our team is dedicated to finding you the perfect home that fits your lifestyle.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={20} color="var(--primary-color)" /> Trusted by 500+ families</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={20} color="var(--primary-color)" /> Expert negotiation for the best rates</li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center' }}><CheckCircle size={20} color="var(--primary-color)" /> Deep knowledge of safe neighborhoods</li>
              </ul>
            </div>
            <div className="reveal-right" style={{ height: '400px', borderRadius: '12px', overflow: 'hidden' }}>
              <img src="/hero.png" alt="Expertise" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ backgroundColor: 'var(--primary-color)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '20px' }}>Looking for a home?</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '30px', opacity: 0.9 }}>Contact us today and let our experts help you find your dream rental.</p>
          <Link to="/contact" className="btn" style={{ backgroundColor: '#fff', color: 'var(--primary-color)', fontSize: '1.1rem', padding: '15px 30px' }}>Get in Touch Now</Link>
        </div>
      </section>
    </main>
  );
};

const Properties = () => {
  const list = [
    { id: 1, title: "Modern 3-Bedroom Villa", loc: "Dayniile, Mogadishu", price: "$450/mo", tag: "New" },
    { id: 2, title: "Luxury Apartment", loc: "Wadajir, Mogadishu", price: "$600/mo", tag: "Verified" },
    { id: 3, title: "Cozy Family Home", loc: "Hodan, Mogadishu", price: "$350/mo", tag: "Hot" },
    { id: 4, title: "Executive Suite", loc: "Kaxda, Mogadishu", price: "$500/mo", tag: "New" },
    { id: 5, title: "Downtown Studio", loc: "Hamar Weyne, Mogadishu", price: "$250/mo", tag: "Budget" },
    { id: 6, title: "Beachfront Villa", loc: "Abdi Aziz, Mogadishu", price: "$800/mo", tag: "Premium" },
  ];
  return (
    <section className="section">
      <div className="container">
        <div className="section-title reveal">
          <h2>Available Properties</h2>
          <p>Browse our list of verified rental properties across the city.</p>
        </div>
        <div className="grid grid-3">
          {list.map((prop, i) => (
            <div key={prop.id} className={`reveal stagger-${(i % 3) + 1}`} style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: 'var(--shadow)', border: '1px solid var(--border-color)' }}>
              <div style={{ height: '250px', backgroundColor: '#ddd', position: 'relative' }}>
                <img src="/hero.png" alt={prop.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <span style={{
                  position: 'absolute', top: '15px', left: '15px',
                  backgroundColor: 'var(--primary-color)', color: '#fff',
                  padding: '4px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 600
                }}>
                  {prop.tag}
                </span>
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '5px' }}>{prop.title}</h3>
                <p style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '15px' }}>
                  <MapPin size={16} /> {prop.loc}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-color)' }}>{prop.price}</span>
                  <a href="https://wa.me/2520637193886" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                    <MessageSquare size={16} /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section className="section">
    <div className="container">
      <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '60px' }}>
        <div className="reveal-left" style={{ borderRadius: '12px', overflow: 'hidden', height: '500px' }}>
          <img src="/hero.png" alt="About Us" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div className="reveal-right">
          <h2 style={{ fontSize: '3rem', marginBottom: '20px' }}>Our Story</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Shabeel Rental House is a trusted local property brokerage connecting tenants with verified rental homes. Our goal is to make renting simple, transparent, and reliable.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '30px' }}>
            Founded in Hargeisa, we identified a gap in the market for trustworthy real estate services. We personally visit every property to ensure it meets our high standards of cleanliness, safety, and value.
          </p>
          <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div className="reveal stagger-1" style={{ backgroundColor: 'var(--bg-light)', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '2rem' }}>500+</h4>
              <p>Happy Clients</p>
            </div>
            <div className="reveal stagger-2" style={{ backgroundColor: 'var(--bg-light)', padding: '20px', borderRadius: '8px' }}>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '2rem' }}>10+</h4>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="section">
    <div className="container">
      <div className="section-title reveal">
        <h2>Contact Us</h2>
        <p>We're here to help you with any questions or viewing requests.</p>
      </div>
      <div className="grid grid-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
        <div className="reveal-left">
          <h3 style={{ marginBottom: '20px' }}>Get In Touch</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <li className="reveal stagger-1" style={{ display: 'flex', gap: '20px' }}>
              <div style={{ backgroundColor: 'var(--bg-light)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                <Phone />
              </div>
              <div>
                <h4 style={{ marginBottom: '5px' }}>Phone</h4>
                <p style={{ color: 'var(--text-muted)' }}>+252 0637193886</p>
              </div>
            </li>
            <li className="reveal stagger-2" style={{ display: 'flex', gap: '20px' }}>
              <div style={{ backgroundColor: 'var(--bg-light)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                <MessageSquare />
              </div>
              <div>
                <h4 style={{ marginBottom: '5px' }}>Email</h4>
                <p style={{ color: 'var(--text-muted)' }}>maxamedmooge324@gmail.com</p>
                <a href="mailto:maxamedmooge324@gmail.com" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Email Us Now &rarr;</a>
              </div>
            </li>
            <li className="reveal stagger-3" style={{ display: 'flex', gap: '20px' }}>
              <div style={{ backgroundColor: 'var(--bg-light)', width: '50px', height: '50px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                <Facebook />
              </div>
              <div>
                <h4 style={{ marginBottom: '5px' }}>Facebook</h4>
                <p style={{ color: 'var(--text-muted)' }}>Follow us for latest updates.</p>
                <a href="#" style={{ color: 'var(--primary-color)', fontWeight: 600 }}>Shabeel Rental Page &rarr;</a>
              </div>
            </li>
          </ul>
        </div>
        <div className="reveal-right" style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '12px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-color)' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontWeight: 600 }}>Full Name</label>
              <input type="text" placeholder="John Doe" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontWeight: 600 }}>Email Address</label>
              <input type="email" placeholder="john@example.com" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontWeight: 600 }}>Message</label>
              <textarea rows="4" placeholder="How can we help you?" style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ddd', resize: 'none' }}></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '15px' }}>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

function App() {
  const location = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);

    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, [location.pathname]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
