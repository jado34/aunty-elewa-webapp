import { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { addToast } = useToast();
  const [cart, setCart] = useState(() => {
    // Persist cart in local storage
    const savedCart = localStorage.getItem('auntyElewaCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [flyingItems, setFlyingItems] = useState([]);

  useEffect(() => {
    localStorage.setItem('auntyElewaCart', JSON.stringify(cart));
  }, [cart]);

  const triggerFlyingAnimation = (event, image) => {
    if (!event || !image) return;

    let buttonRect;
    if (event.currentTarget) {
      buttonRect = event.currentTarget.getBoundingClientRect();
    } else if (event.target) {
      buttonRect = event.target.getBoundingClientRect();
    } else {
      return;
    }

    const cartIcon = document.querySelector('.cart-btn');
    const destRect = cartIcon
      ? cartIcon.getBoundingClientRect()
      : { left: window.innerWidth - 50, top: 20 };

    const newFlyingItem = {
      id: Date.now() + Math.random(),
      image,
      start: { x: buttonRect.left, y: buttonRect.top },
      dest: { x: destRect.left + 5, y: destRect.top + 5 } // Center roughly on icon
    };

    setFlyingItems(prev => [...prev, newFlyingItem]);

    if (cartIcon) {
      setTimeout(() => {
        cartIcon.classList.add('pop-animation');
        setTimeout(() => cartIcon.classList.remove('pop-animation'), 300);
      }, 500);
    }

    setTimeout(() => {
      setFlyingItems(prev => prev.filter(i => i.id !== newFlyingItem.id));
    }, 800);
  };

  const addToCart = (item, event = null) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((i) => i.id === item.id);
      if (existingItem) {
        return prevCart.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
    addToast(`${item.name} added to plate!`);

    if (event && item.image) {
      triggerFlyingAnimation(event, item.image);
    }
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    addToast('Item removed from plate');
  };

  const updateQuantity = (itemId, amount) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === itemId) {
          const newQuantity = Math.max(0, item.quantity + amount);
          return { ...item, quantity: newQuantity };
        }
        return item;
      }).filter((item) => item.quantity > 0);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const restoreCart = (newCart) => {
    setCart(newCart);
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, restoreCart, totalAmount, totalItems }}>
      {children}
      {flyingItems.map(item => (
        <div
          key={item.id}
          className="flying-item"
          style={{
            '--start-x': `${item.start.x}px`,
            '--start-y': `${item.start.y}px`,
            '--end-x': `${item.dest.x}px`,
            '--end-y': `${item.dest.y}px`,
          }}
        >
          <img src={item.image} alt="" />
        </div>
      ))}
    </CartContext.Provider>
  );
};
