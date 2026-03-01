import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/whatsapp';

const FoodCard = ({ item }) => {
  const { addToCart, updateQuantity, cart } = useCart();
  const cartItem = cart.find(i => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  const [isAdding, setIsAdding] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleAddToCart = (e, item) => {
    e.stopPropagation();
    if (navigator.vibrate) navigator.vibrate(50);
    setIsAdding(true);
    addToCart(item, e);
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleUpdateQty = (e, id, amount) => {
    e.stopPropagation();
    if (navigator.vibrate) navigator.vibrate(40);
    updateQuantity(id, amount);
  };

  return (
    <div className={`card food-card ${isAdding ? 'item-added-pulse' : ''}`}>
      <div className="food-image-container">
        {!imageLoaded && <div className="skeleton-loader"></div>}
        <img
          src={item.image}
          alt=""
          className="food-image-glow"
          style={{ opacity: imageLoaded ? 0.6 : 0 }}
        />
        <img
          src={item.image}
          alt={item.name}
          className="food-image"
          onLoad={() => setImageLoaded(true)}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />
        <div className="image-overlay"></div>
        {item.badges && (
          <div className="food-badges">
            {item.badges.map((badge, idx) => (
              <span key={idx} className={`food-badge badge-${badge.type}`}>{badge.text}</span>
            ))}
          </div>
        )}
        {isAdding && <div className="floating-add-indicator">+1</div>}
      </div>
      <div className="food-info">
        <div className="food-header">
          <h3>{item.name}</h3>
          <p className="price">{formatCurrency(item.price)}</p>
        </div>

        {quantity === 0 ? (
          <button className={`add-btn-minimal ${isAdding ? 'btn-pop' : ''}`} onClick={(e) => handleAddToCart(e, item)}>
            Add to Order
          </button>
        ) : (
          <div className="qty-control">
            <button className="qty-btn" onClick={(e) => handleUpdateQty(e, item.id, -1)}>−</button>
            <span className={`qty-val ${isAdding ? 'val-pop' : ''}`}>{quantity}</span>
            <button className={`qty-btn ${isAdding ? 'btn-pop' : ''}`} onClick={(e) => handleAddToCart(e, item)}>+</button>
          </div>
        )}
      </div>
      <style>{`
        .food-card {
           padding: 0;
           overflow: visible; /* Let the glow escape slightly */
           display: flex;
           flex-direction: column;
           border: none;
           background: var(--card-bg);
           border-radius: var(--radius);
           transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease;
        }
        .food-card:hover {
           transform: translateY(-8px);
           box-shadow: 0 12px 30px rgba(0,0,0,0.1);
        }
        .food-image-container {
          height: 220px;
          position: relative;
          overflow: hidden;
          border-radius: var(--radius) var(--radius) 0 0;
        }
        .food-image-glow {
          position: absolute;
          top: 10%;
          left: 5%;
          width: 90%;
          height: 90%;
          object-fit: cover;
          filter: blur(25px) saturate(180%);
          transform: translateY(15px) scale(0.9);
          z-index: 0;
          transition: all 0.5s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .food-image {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.3s ease;
        }
        .food-card:hover .food-image {
          transform: scale(1.08);
        }
        .food-card:hover .food-image-glow {
          transform: translateY(20px) scale(1.05);
          filter: blur(35px) saturate(220%);
          opacity: 0.85 !important;
        }
        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.3), transparent);
          z-index: 2;
          opacity: 0.7;
          pointer-events: none;
        }
        .food-badges {
          position: absolute;
          top: 1rem;
          left: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          z-index: 10;
        }
        .food-badge {
          font-size: 0.75rem;
          font-weight: 800;
          padding: 0.3rem 0.6rem;
          border-radius: 6px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          box-shadow: 0 4px 10px rgba(0,0,0,0.25);
          backdrop-filter: blur(4px);
        }
        .badge-bestseller {
          background-color: rgba(255, 215, 0, 0.9);
          color: #8B6508;
        }
        .badge-spicy {
          background-color: rgba(255, 69, 0, 0.9);
          color: white;
        }
        .badge-popular {
          background-color: rgba(179, 48, 18, 0.9);
          color: white;
        }
        .skeleton-loader {
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, var(--neutral-bg) 25%, var(--border) 50%, var(--neutral-bg) 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite linear;
          z-index: 3;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        
        .food-info {
          padding: 1.25rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          background: var(--card-bg);
          z-index: 4;
          border-radius: 0 0 var(--radius) var(--radius);
        }
        @media (min-width: 768px) {
          .food-info {
             padding: 1.5rem;
          }
        }
        .food-header {
           flex: 1;
        }
        .food-header h3 {
          font-size: 1.25rem;
          margin-bottom: 0.35rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }
        .price {
          color: var(--primary);
          font-weight: 800;
          font-size: 1.15rem;
        }
        
        .add-btn-minimal {
          width: 100%;
          padding: 0.85rem;
          min-height: 48px;
          background-color: var(--neutral-bg);
          color: var(--text-primary);
          font-weight: 700;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border);
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .add-btn-minimal:hover {
          background-color: var(--primary);
          color: white;
          border-color: var(--primary);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(179, 48, 18, 0.2);
        }
        
        .qty-control {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: var(--primary-light);
          border-radius: var(--radius-sm);
          padding: 6px;
        }
        .qty-btn {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--card-bg);
          border-radius: 8px;
          color: var(--primary);
          font-weight: 800;
          font-size: 1.4rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.08);
          transition: all 0.2s;
        }
        .qty-btn:hover {
          transform: scale(1.08);
          box-shadow: 0 4px 10px rgba(0,0,0,0.12);
        }
        .qty-val {
          font-weight: 800;
          color: var(--primary);
          font-size: 1.15rem;
          width: 30px;
          text-align: center;
        }
      `}</style>
    </div>
  );
};

export default FoodCard;
