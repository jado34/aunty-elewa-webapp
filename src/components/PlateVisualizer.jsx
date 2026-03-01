import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/whatsapp';

const PlateVisualizer = ({ onOpenCart }) => {
  const { cart, totalAmount } = useCart();

  if (cart.length === 0) return null;

  return (
    <div className="plate-visualizer" onClick={onOpenCart}>
      <div className="plate-images">
        {cart.slice(0, 5).map((item, index) => (
          <img
            key={item.id}
            src={item.image}
            alt={item.name}
            className="plate-item-img"
            style={{
              zIndex: index,
              transform: `translateX(-${index * 15}px)`
            }}
          />
        ))}
        {cart.length > 5 && (
          <div className="plate-more" style={{ transform: `translateX(-${5 * 15}px)` }}>
            +{cart.length - 5}
          </div>
        )}
      </div>
      <div className="plate-info">
        <span className="plate-text">View Plate</span>
        <span className="plate-total">{formatCurrency(totalAmount)}</span>
      </div>

      <style>{`
        .plate-visualizer {
          position: fixed;
          bottom: clamp(1rem, 5vw, 2rem);
          left: 50%;
          transform: translateX(-50%);
          background-color: var(--card-bg);
          padding: 0.75rem 1.5rem;
          border-radius: 999px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.15);
          display: flex;
          align-items: center;
          gap: 1rem;
          z-index: 50;
          cursor: pointer;
          animation: slideUpPlate 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid var(--border);
          min-width: 280px;
          justify-content: space-between;
        }
        @keyframes slideUpPlate {
          0% { transform: translate(-50%, 150%); opacity: 0; }
          100% { transform: translate(-50%, 0); opacity: 1; }
        }
        .plate-visualizer:hover {
          transform: translateX(-50%) scale(1.02);
          box-shadow: 0 15px 50px rgba(179, 48, 18, 0.2);
        }
        .plate-images {
          display: flex;
          align-items: center;
          height: 40px;
          position: relative;
          padding-right: 15px; /* Compesate for negative translate */
        }
        .plate-item-img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid var(--card-bg);
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          background-color: var(--card-bg);
          transition: transform 0.3s;
        }
        .plate-more {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: var(--primary-light);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 0.8rem;
          border: 2px solid var(--card-bg);
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          z-index: 10;
        }
        .plate-info {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }
        .plate-text {
          font-size: 0.8rem;
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .plate-total {
          color: var(--primary);
          font-weight: 800;
          font-size: 1.1rem;
        }
        @media (max-width: 768px) {
          .plate-visualizer {
            bottom: max(1rem, env(safe-area-inset-bottom));
            width: calc(100% - 2rem);
            min-width: 0;
            padding: 0.75rem 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PlateVisualizer;
