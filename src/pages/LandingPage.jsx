import heroBg from '../assets/Whisk_bb5b5d67022b0daa82f4976fadd14d7fdr.png';

const LandingPage = ({ onOrderClick }) => {
  return (
    <div className="landing-page">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-badge fade-in-up" style={{ animationDelay: '0.1s' }}>Authentic Nigerian Cuisine</span>
            <h1 className="fade-in-up" style={{ animationDelay: '0.3s' }}>
              Taste the Heart of <br />
              <span className="text-highlight highlight-container">
                Lagos
                <svg className="highlight-svg" viewBox="0 0 200 60" preserveAspectRatio="none">
                  <path className="highlight-path" d="M5 50 Q 100 35 195 50" fill="none" stroke="var(--primary)" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
              {" "}in Every Bite
            </h1>
            <p className="fade-in-up" style={{ animationDelay: '0.5s' }}>Experience the rich flavors of home-cooked Nigerian meals, delivered fresh to your doorstep.</p>
            <div className="hero-actions fade-in-up" style={{ animationDelay: '0.7s' }}>
              <button className="btn hero-btn magnetic-btn" onClick={onOrderClick}>Order Now</button>
              <button className="btn btn-secondary magnetic-btn" onClick={() => document.getElementById('about').scrollIntoView()}>Learn More</button>
            </div>

            {/* Trust Cluster */}
            <div className="trust-cluster fade-in-up" style={{ animationDelay: '0.9s' }}>
              <div className="avatar-group">
                <img src="https://i.pravatar.cc/100?img=68" alt="User avatar" />
                <img src="https://i.pravatar.cc/100?img=47" alt="User avatar" />
                <img src="https://i.pravatar.cc/100?img=12" alt="User avatar" />
                <div className="avatar-more">500+</div>
              </div>
              <div className="trust-text">
                <div className="stars">★★★★★</div>
                <span>Loved by our customers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator fade-in" style={{ animationDelay: '1.2s' }}>
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span className="scroll-text">Scroll</span>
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

        /* Hero Awward Animations */
        .fade-in-up {
          opacity: 0;
          transform: translateY(30px);
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .fade-in {
          opacity: 0;
          animation: fadeIn 1s ease forwards;
        }
        @keyframes fadeInUp {
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          to { opacity: 1; }
        }
        
        .highlight-container {
          position: relative;
          display: inline-block;
          z-index: 1;
        }
        .highlight-svg {
          position: absolute;
          bottom: -5px;
          left: -5%;
          width: 110%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
        }
        .highlight-path {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: drawStroke 1s cubic-bezier(0.65, 0, 0.35, 1) forwards;
          animation-delay: 1.2s;
        }
        @keyframes drawStroke {
          to { stroke-dashoffset: 0; }
        }

        /* Trust Cluster */
        .trust-cluster {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 2.5rem;
        }
        .avatar-group {
          display: flex;
          align-items: center;
        }
        .avatar-group img, .avatar-more {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 2px solid white;
          object-fit: cover;
          margin-left: -12px;
          background: var(--neutral-bg);
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .avatar-group img:first-child {
          margin-left: 0;
        }
        .avatar-more {
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--primary);
          color: white;
          font-size: 0.8rem;
          font-weight: 700;
        }
        .trust-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.2rem;
        }
        .trust-text .stars {
          font-size: 1rem;
          letter-spacing: 2px;
          line-height: 1;
        }
        .trust-text span {
          font-size: 0.85rem;
          opacity: 0.9;
          font-weight: 500;
        }

        /* Scroll Indicator */
        .scroll-indicator {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          z-index: 5;
          cursor: pointer;
        }
        .mouse {
          width: 26px;
          height: 40px;
          border: 2px solid rgba(255, 255, 255, 0.6);
          border-radius: 13px;
          position: relative;
        }
        .wheel {
          width: 4px;
          height: 8px;
          background: white;
          border-radius: 2px;
          position: absolute;
          top: 6px;
          left: 50%;
          transform: translateX(-50%);
          animation: scrollWheel 1.5s infinite;
        }
        .scroll-text {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: rgba(255, 255, 255, 0.7);
        }
        @keyframes scrollWheel {
          0% { transform: translate(-50%, 0); opacity: 1; }
          100% { transform: translate(-50%, 15px); opacity: 0; }
        }
        
        @media (max-width: 600px) {
           .trust-cluster {
             justify-content: center;
             margin-top: 2rem;
           }
           .scroll-indicator {
             bottom: 1rem;
           }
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
