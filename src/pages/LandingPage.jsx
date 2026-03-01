import heroBg from '../assets/Whisk_bb5b5d67022b0daa82f4976fadd14d7fdr.png';

const LandingPage = ({ onOrderClick }) => {
  return (
    <div className="landing-page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-badge">Authentic Nigerian Cuisine</span>
            <h1>Taste the Heart of <br /> <span className="text-highlight">Lagos</span> in Every Bite</h1>
            <p>Experience the rich flavors of home-cooked Nigerian meals, delivered fresh to your doorstep.</p>
            <div className="hero-actions">
              <button className="btn hero-btn" onClick={onOrderClick}>Order Now</button>
              <button className="btn btn-secondary" onClick={() => document.getElementById('about').scrollIntoView()}>Learn More</button>
            </div>
          </div>
        </div>
        <div className="hero-overlay"></div>
        <img
          src={heroBg}
          alt="Nigerian Food Spread"
          className="hero-bg"
        />
      </section>

      {/* ABOUT US */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image-wrapper">
              <img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80" alt="About Aunty Elewa" />
              <div className="about-decoration"></div>
            </div>
            <div className="about-text">
              <h4 className="sub-heading">About Us</h4>
              <h2 className="section-title-left">Tradition on a Plate</h2>
              <p>
                Aunty Elewa Catering Services brings the authentic taste of Nigeria to your doorstep.
                With years of experience in crafting traditional dishes, we ensure every meal is a celebration of culture and flavor.
              </p>
              <p>
                Whether it's for a quick lunch or a grand event, we serve happiness in every plate, using only the freshest locally sourced ingredients.
              </p>
              <div className="stats-row">
                <div className="stat">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Service</span>
                </div>
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Happy Clients</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section services-section">
        <div className="container">
          <h2 className="section-title text-center">Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Indoor Catering</h3>
              <p>Professional catering for homes, offices, and private gatherings with delicious Nigerian meals.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎉</div>
              <h3>Outdoor Catering</h3>
              <p>Full-service catering for parties, weddings, and outdoor events — fresh meals served with style.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛵</div>
              <h3>Fast Delivery</h3>
              <p>Hot and fresh meals delivered promptly to your location, preserving that just-cooked taste.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title text-center">Loved by Locals</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"The Ewa Agoyin is out of this world! Reminds me of my mother's cooking. Absolutely authentic."</p>
              <div className="testimonial-user">
                <div className="user-avatar">CO</div>
                <div className="user-info">
                  <p className="name">Chinedu O.</p>
                  <p className="role">Satisfied Customer</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"Excellent service for our wedding. Everyone loved the Ewa Agoyin. Highly professional team."</p>
              <div className="testimonial-user">
                <div className="user-avatar">AY</div>
                <div className="user-info">
                  <p className="name">Amina Y.</p>
                  <p className="role">Wedding Client</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">"Fast delivery and the packaging is top notch. It feels premium but affordable. Recommended!"</p>
              <div className="testimonial-user">
                <div className="user-avatar">TA</div>
                <div className="user-info">
                  <p className="name">Tola A.</p>
                  <p className="role">Regular Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to taste the difference?</h2>
          <p>Order now and get 5% off your first bulk order.</p>
          <button className="btn btn-light" onClick={onOrderClick}>View Menu & Order</button>
        </div>
      </section>

      <style>{`
        .section {
          padding: var(--section-spacing) 0;
        }
        .sub-heading {
           text-transform: uppercase;
           letter-spacing: 0.1em;
           color: var(--primary);
           font-size: 0.875rem;
           margin-bottom: 0.5rem;
        }
        
        /* Hero */
        .hero {
          position: relative;
          height: 85vh;
          min-height: 600px;
          display: flex;
          align-items: center;
          color: white;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: -2;
          animation: zoomIn 20s infinite alternate;
        }
        @keyframes zoomIn {
           from { transform: scale(1); }
           to { transform: scale(1.1); }
        }
        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.4));
          z-index: -1;
        }
        .hero-content {
          z-index: 1;
        }
        .hero-badge {
           background: rgba(255,255,255,0.15);
           backdrop-filter: blur(5px);
           padding: 0.5rem 1rem;
           border-radius: 50px;
           font-size: 0.9rem;
           font-weight: 600;
           margin-bottom: 1.5rem;
           display: inline-block;
           border: 1px solid rgba(255,255,255,0.2);
        }
        .hero-text h1 {
          font-size: clamp(2.5rem, 5vw, 4.5rem);
          max-width: 800px;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        .hero-text p {
          font-size: clamp(1rem, 2vw, 1.25rem);
          margin-bottom: 2.5rem;
          max-width: 600px;
          opacity: 0.9;
        }
        @media (max-width: 600px) {
           .hero {
             align-items: center;
             text-align: center;
             justify-content: center;
             padding-top: 4rem; /* Offset for fixed header */
           }
           .hero-text {
              display: flex;
              flex-direction: column;
              align-items: center;
           }
           .hero-actions {
              justify-content: center;
              width: 100%;
           }
           .btn {
              width: 100%;
              max-width: 300px;
           }
        }
        .hero-actions {
           display: flex;
           gap: 1rem;
           flex-wrap: wrap;
        }
        .btn-secondary {
           background: rgba(255,255,255,0.1);
           backdrop-filter: blur(4px);
           border: 1px solid rgba(255,255,255,0.3);
           color: white;
        }
        .btn-secondary:hover {
           background: rgba(255,255,255,0.2);
        }

        /* About */
        .about-grid {
           display: grid;
           grid-template-columns: 1fr;
           gap: 4rem;
           align-items: center;
        }
        @media (min-width: 900px) {
           .about-grid {
              grid-template-columns: 1fr 1fr;
           }
        }
        .about-image-wrapper {
           position: relative;
        }
        .about-image-wrapper img {
           border-radius: var(--radius-lg);
           box-shadow: var(--shadow);
           position: relative;
           z-index: 2;
        }
        .about-decoration {
           position: absolute;
           top: -20px;
           left: -20px;
           width: 100%;
           height: 100%;
           border: 2px solid var(--primary);
           border-radius: var(--radius-lg);
           z-index: 1;
           opacity: 0.3;
        }
        .section-title-left {
           font-size: 2.5rem;
           margin-bottom: 1.5rem;
           color: var(--text-primary);
        }
        .about-text p {
           margin-bottom: 1.5rem;
           color: var(--text-secondary);
        }
        .stats-row {
           display: flex;
           gap: 3rem;
           margin-top: 2rem;
           padding-top: 2rem;
           border-top: 1px solid var(--border);
        }
        .stat {
           display: flex;
           flex-direction: column;
        }
        .stat-number {
           font-size: 2rem;
           font-weight: 800;
           color: var(--primary);
        }
        .stat-label {
           font-size: 0.9rem;
           color: var(--text-secondary);
           text-transform: uppercase;
           letter-spacing: 0.05em;
        }

        /* Services */
        .services-section {
          background-color: var(--card-bg);
        }
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2.5rem;
        }
        .service-card {
          padding: 3rem 2rem;
          background-color: var(--neutral-bg);
          border-radius: var(--radius);
          text-align: center;
          transition: var(--transition);
        }
        .service-card:hover {
           background: var(--card-bg);
           box-shadow: var(--shadow);
           transform: translateY(-5px);
        }
        .service-icon {
           font-size: 3rem;
           margin-bottom: 1.5rem;
        }
        .service-card h3 {
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }
        .service-card p {
           color: var(--text-secondary);
        }

        /* Testimonials */
        .testimonials-grid {
          display: flex;
          overflow-x: auto;
          gap: 1.5rem;
          padding-bottom: 1.5rem;
          scroll-snap-type: x mandatory;
          scrollbar-width: thin;
          -webkit-overflow-scrolling: touch;
        }
        .testimonials-grid::-webkit-scrollbar {
          height: 6px;
        }
        .testimonials-grid::-webkit-scrollbar-track {
          background: var(--neutral-bg);
          border-radius: 10px;
        }
        .testimonials-grid::-webkit-scrollbar-thumb {
          background-color: var(--border);
          border-radius: 10px;
        }
        .testimonial-card {
          flex: 0 0 calc(90% - 1rem); /* Show bit of next card */
          scroll-snap-align: center;
          background-color: var(--card-bg);
          padding: 2.5rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow-sm);
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            overflow-x: visible;
          }
          .testimonial-card {
            flex: unset;
          }
        }
        .stars {
           color: #FFB400;
           letter-spacing: 2px;
        }
        .testimonial-text {
          font-style: italic;
          color: var(--text-primary);
          line-height: 1.6;
        }
        .testimonial-user {
           display: flex;
           align-items: center;
           gap: 1rem;
           margin-top: auto;
        }
        .user-avatar {
           width: 48px;
           height: 48px;
           background-color: var(--primary-light);
           color: var(--primary);
           border-radius: 50%;
           display: flex;
           align-items: center;
           justify-content: center;
           font-weight: 700;
        }
        .user-info .name {
           font-weight: 700;
           font-size: 0.95rem;
        }
        .user-info .role {
           font-size: 0.8rem;
           color: var(--text-secondary);
        }

        /* CTA Banner */
        .cta-banner {
          background-color: var(--primary);
          background-image: linear-gradient(135deg, var(--primary) 0%, #8a240c 100%);
          color: white;
          padding: 5rem 0;
          text-align: center;
          border-radius: 0; 
        }
        .cta-banner h2 {
           font-size: 2.5rem;
           margin-bottom: 1rem;
           color: white;
        }
        .cta-banner p {
           font-size: 1.2rem;
           margin-bottom: 2rem;
           opacity: 0.9;
        }
        .btn-light {
          background-color: white;
          color: var(--primary);
          padding: 1rem 3rem;
          font-size: 1.1rem;
        }
        .btn-light:hover {
          background-color: #f0f0f0;
          color: var(--primary-hover);
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
