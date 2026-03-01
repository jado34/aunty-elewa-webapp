import { useCart } from '../context/CartContext';
import { formatCurrency, generateWhatsAppLink } from '../utils/whatsapp';
import { useToast } from '../context/ToastContext';
import { useState, useEffect } from 'react';
import { usePaystackPayment } from 'react-paystack';
import imgEwaAgoyin from '../assets/Ewa Agoyin.jpg';
import imgChicken from '../assets/Chicken.jpg';
import imgPonmo from '../assets/Ponmo.jpg';
import imgPlantain from '../assets/Fried Plantain (Nigerian style).jpg';

const CartModal = ({ isOpen, onClose }) => {
  const { cart, totalAmount, updateQuantity, clearCart, restoreCart, addToCart } = useCart();
  const { addToast } = useToast();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryZone, setDeliveryZone] = useState('');

  // Dynamic Upsell Logic
  const getUpsellItem = () => {
    if (cart.length === 0) return null;
    const itemsInCart = cart.map(item => item.id);
    const possibleUpsells = [
      { id: 'e1', name: 'Plantain (Dodo)', price: 500, image: imgPlantain },
      { id: 'm3', name: 'Ewa Agoyin', price: 1200, image: imgEwaAgoyin },
      { id: 'p2', name: 'Chicken', price: 1500, image: imgChicken },
      { id: 'p3', name: 'Ponmo', price: 300, image: imgPonmo }
    ];
    return possibleUpsells.find(item => !itemsInCart.includes(item.id)) || null;
  };
  const upsellItem = getUpsellItem();

  // Checkout flow state
  const [step, setStep] = useState(1);

  // Paystack user details
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPhone, setUserPhone] = useState('');

  const deliveryOptions = {
    '': 0,
    'Ejigbo_Ikotun': 700,
    'Isolo_Okota': 1000,
    'Festac_Amuwo': 1500,
    'Ikeja_Surulere': 1700,
    'Lekki Phase 1_VI': 2000,
    'Ajah_Sangotedo': 2500,
    'Epe': 3000,

  };

  const deliveryFee = deliveryOptions[deliveryZone] || 0;
  const finalTotal = totalAmount + deliveryFee;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep(1); // Reset to step 1 when opened
      setIsCheckingOut(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);


  if (!isOpen) return null;

  const handleCheckout = () => {
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    setIsCheckingOut(true);
    const link = generateWhatsAppLink(cart, totalAmount, deliveryFee, deliveryZone, deliveryAddress);

    localStorage.setItem('auntyElewaOrderHistory', JSON.stringify({
      cart,
      deliveryAddress,
      deliveryZone
    }));

    setTimeout(() => {
      window.location.href = link;
      setTimeout(() => {
        setIsCheckingOut(false);
        clearCart();
        onClose();
      }, 1000);
    }, 1500);
  };

  // --- Paystack logic ---
  const paystackConfig = {
    // We use a placeholder test key for development. Recommend storing this in .env (e.g., import.meta.env.VITE_PAYSTACK_PUBLIC_KEY)
    reference: (new Date()).getTime().toString(),
    email: userEmail || 'guest@auntyelewa.com', // Required by Paystack
    amount: finalTotal * 100, // Paystack amount is in kobo
    publicKey: 'pk_live_ce0c7110da01d55b70ce93d6ea37e1708a1faed3',
    metadata: {
      custom_fields: [
        { display_name: "Customer Name", variable_name: "customer_name", value: userName },
        { display_name: "Phone Number", variable_name: "phone_number", value: userPhone },
        { display_name: "Delivery Address", variable_name: "delivery_address", value: deliveryAddress },
        { display_name: "Delivery Zone", variable_name: "delivery_zone", value: deliveryZone }
      ]
    }
  };

  const initializePayment = usePaystackPayment(paystackConfig);

  const onSuccess = (reference) => {
    if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
    // Payment complete!
    console.log("Payment successful", reference);
    setIsCheckingOut(true);

    // Save history
    localStorage.setItem('auntyElewaOrderHistory', JSON.stringify({
      cart,
      deliveryAddress,
      deliveryZone
    }));

    addToast(`Payment successful! Redirecting to WhatsApp...`);

    // Generate WhatsApp link marked as PAID
    const link = generateWhatsAppLink(cart, totalAmount, deliveryFee, deliveryZone, deliveryAddress, true, reference.reference);

    setTimeout(() => {
      window.location.href = link;

      setTimeout(() => {
        setIsCheckingOut(false);
        clearCart();
        onClose();
      }, 1000);
    }, 1500);
  };

  const onClosePayment = () => {
    console.log("Payment closed manually");
    addToast('Payment cancelled.');
  };

  const handlePayOnline = () => {
    if (!userName || !userEmail || !userPhone) {
      addToast('Please fill in your name, email and phone to pay online.');
      setStep(2); // kick them back to details if bypassed
      return;
    }
    initializePayment(onSuccess, onClosePayment);
  };
  // ----------------------

  const goToNextStep = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    if (step === 2) {
      // Validate step 2
      if (!deliveryAddress.trim() || !deliveryZone || !userName || !userEmail || !userPhone) {
        addToast('Please fill in all details to continue.');
        return;
      }
    }
    setStep(prev => prev + 1);
  };

  const goToPrevStep = () => {
    if (navigator.vibrate) navigator.vibrate(40);
    setStep(prev => prev - 1);
  };

  const handleOrderAgain = () => {
    const history = localStorage.getItem('auntyElewaOrderHistory');
    if (history) {
      const { cart: savedCart, deliveryAddress: savedAddress, deliveryZone: savedZone } = JSON.parse(history);
      restoreCart(savedCart);
      if (savedAddress) setDeliveryAddress(savedAddress);
      if (savedZone) setDeliveryZone(savedZone);
      addToast('Order history restored!');
    }
  };

  const handleSaveFavorite = () => {
    localStorage.setItem('auntyElewaFavoriteCombo', JSON.stringify(cart));
    addToast('Combo saved as favorite!');
  };

  const handleLoadFavorite = () => {
    const favorite = localStorage.getItem('auntyElewaFavoriteCombo');
    if (favorite) {
      restoreCart(JSON.parse(favorite));
      addToast('Favorite combo loaded!');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="drag-indicator"></div>
        <div className="modal-header">
          {step > 1 && !isCheckingOut ? (
            <button className="icon-btn back-btn-visible" onClick={goToPrevStep} aria-label="Back">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
            </button>
          ) : (
            <button className="icon-btn back-btn" onClick={onClose} aria-label="Back">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
            </button>
          )}

          <div className="header-titles">
            <h2>{step === 1 ? 'Your Cart' : step === 2 ? 'Details' : 'Checkout'}</h2>
            {!isCheckingOut && cart.length > 0 && (
              <div className="step-indicator">Step {step} of 3</div>
            )}
          </div>

          <div className="header-actions">
            {step === 1 && cart.length > 0 && (
              <button
                className="icon-btn"
                onClick={handleSaveFavorite}
                title="Save as My Combo"
                aria-label="Save as My Combo"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
              </button>
            )}
            <button className="icon-btn close-btn" onClick={onClose} aria-label="Close">&times;</button>
          </div>
        </div>

        {isCheckingOut ? (
          <div className="checkout-success-container">
            <div className="success-checkmark">
              <div className="check-icon">
                <span className="icon-line line-tip"></span>
                <span className="icon-line line-long"></span>
                <div className="icon-circle"></div>
                <div className="icon-fix"></div>
              </div>
            </div>
            <h3>Payment Successful!</h3>
            <p>Your order is being prepared and will be delivered to your address soon.</p>
          </div>
        ) : (
          <>
            <div className="step-container">
              {/* STEP 1: CART ITEMS */}
              <div className={`step-view ${step === 1 ? 'active' : step > 1 ? 'slide-left' : 'slide-right'}`}>
                <div className="cart-items">
                  {cart.length === 0 ? (
                    <div className="empty-cart-state">
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="empty-cart-icon">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                      </svg>
                      <p>Looks like your cart is empty.</p>
                      <button className="btn btn-start-ordering" onClick={onClose}>Start Ordering</button>
                      {localStorage.getItem('auntyElewaOrderHistory') && (
                        <button className="btn btn-order-again" onClick={handleOrderAgain} style={{ marginTop: '1rem', backgroundColor: 'var(--neutral-bg)', color: 'var(--text-primary)', boxShadow: 'none', border: '1px solid var(--border)' }}>
                          Order Again <span style={{ fontSize: '0.8rem', display: 'block', color: 'var(--text-secondary)' }}>Restore your last order</span>
                        </button>
                      )}
                      {localStorage.getItem('auntyElewaFavoriteCombo') && (
                        <button className="btn btn-order-again" onClick={handleLoadFavorite} style={{ marginTop: '0.5rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', boxShadow: 'none', border: 'none' }}>
                          Load My Combo <span style={{ fontSize: '0.8rem', display: 'block', color: 'var(--primary)', opacity: 0.8 }}>Your saved favorite</span>
                        </button>
                      )}
                    </div>
                  ) : (
                    <>
                      {cart.map(item => (
                        <div key={item.id} className="cart-item">
                          <div className="cart-item-info">
                            <h4>{item.name}</h4>
                            <p>{formatCurrency(item.price)}</p>
                          </div>
                          <div className="cart-controls">
                            <button className="cart-qty-btn" onClick={() => { if (navigator.vibrate) navigator.vibrate(40); updateQuantity(item.id, -1); }}>-</button>
                            <span className="cart-qty-val">{item.quantity}</span>
                            <button className="cart-qty-btn" onClick={() => { if (navigator.vibrate) navigator.vibrate(40); updateQuantity(item.id, 1); }}>+</button>
                          </div>
                        </div>
                      ))}

                      {/* UPSELL SECTION */}
                      {upsellItem && (
                        <div className="upsell-container">
                          <h4>Pairs perfectly with your order</h4>
                          <div className="upsell-card">
                            <img src={upsellItem.image} alt={upsellItem.name} />
                            <div className="upsell-info">
                              <h5>{upsellItem.name}</h5>
                              <p>₦{upsellItem.price.toLocaleString()}</p>
                            </div>
                            <button
                              className="btn-add-upsell"
                              onClick={() => addToCart(upsellItem)}
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="modal-footer">
                    <div className="total-row-simple">
                      <span>Subtotal</span>
                      <span className="total-amount">{formatCurrency(totalAmount)}</span>
                    </div>
                    <button
                      className="btn checkout-btn nxt-btn"
                      onClick={goToNextStep}
                    >
                      Proceed to Details
                    </button>
                  </div>
                )}
              </div>

              {/* STEP 2: DELIVERY & CONTACT */}
              <div className={`step-view ${step === 2 ? 'active' : step > 2 ? 'slide-left' : 'slide-right'}`}>
                <div className="details-form-content">
                  <div className="form-section">
                    <div className="form-section-header">
                      <div className="section-icon">📍</div>
                      <h4>Where are we delivering?</h4>
                    </div>
                    <div className="delivery-input-container">
                      <select
                        id="deliveryZone"
                        className="delivery-input elegant-input"
                        value={deliveryZone}
                        onChange={e => setDeliveryZone(e.target.value)}
                      >
                        <option value="">Select Delivery Zone...</option>
                        <option value="Ejigbo_Ikotun">Ejigbo / Ikotun (₦700)</option>
                        <option value="Isolo_Okota">Isolo / Okota (₦1,000)</option>
                        <option value="Festac_Amuwo">Festac / Amuwo (₦1,500)</option>
                        <option value="Ikeja_Surulere">Ikeja / Surulere (₦1,700)</option>
                        <option value="Lekki Phase 1_VI">Lekki Phase 1 / VI (₦2,000)</option>
                        <option value="Ajah_Sangotedo">Ajah / Sangotedo (₦2,500)</option>
                        <option value="Epe">Epe (₦3,000)</option>
                      </select>
                      <textarea
                        id="delivery"
                        className="delivery-input elegant-input"
                        placeholder="Enter your full street address..."
                        value={deliveryAddress}
                        onChange={e => setDeliveryAddress(e.target.value)}
                        rows="2"
                      ></textarea>
                    </div>
                  </div>

                  <div className="form-section">
                    <div className="form-section-header">
                      <div className="section-icon">👤</div>
                      <h4>Your Details</h4>
                    </div>
                    <div className="payment-details-section">
                      <input
                        type="text"
                        className="delivery-input elegant-input"
                        placeholder="Full Name"
                        value={userName}
                        onChange={e => setUserName(e.target.value)}
                      />
                      <input
                        type="email"
                        className="delivery-input elegant-input"
                        placeholder="Email Address"
                        value={userEmail}
                        onChange={e => setUserEmail(e.target.value)}
                      />
                      <input
                        type="tel"
                        className="delivery-input elegant-input"
                        placeholder="Phone Number"
                        value={userPhone}
                        onChange={e => setUserPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="modal-footer">
                  <button
                    className="btn checkout-btn nxt-btn"
                    disabled={!deliveryAddress.trim() || !deliveryZone || !userName || !userEmail || !userPhone}
                    onClick={goToNextStep}
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>

              {/* STEP 3: PAYMENT & SUMMARY */}
              <div className={`step-view ${step === 3 ? 'active' : step > 3 ? 'slide-left' : 'slide-right'}`}>
                <div className="payment-summary-content">

                  <div className="receipt-card">
                    <div className="receipt-header">Order Summary</div>
                    <div className="receipt-body">
                      {cart.map(item => (
                        <div key={item.id} className="receipt-row soft-text">
                          <span>{item.quantity}x {item.name}</span>
                          <span>{formatCurrency(item.price * item.quantity)}</span>
                        </div>
                      ))}

                      <div className="receipt-divider"></div>

                      <div className="receipt-row">
                        <span>Subtotal</span>
                        <span>{formatCurrency(totalAmount)}</span>
                      </div>

                      {deliveryFee > 0 && (
                        <div className="receipt-row">
                          <span>Delivery ({deliveryZone.replace('_', ' ')})</span>
                          <span>{formatCurrency(deliveryFee)}</span>
                        </div>
                      )}

                      <div className="receipt-divider"></div>

                      <div className="receipt-row receipt-total">
                        <span>Total to Pay</span>
                        <span className="total-amount-large">{formatCurrency(finalTotal)}</span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="modal-footer payment-footer">
                  <p className="secure-badge">🔒 Secure checkout via Paystack</p>
                  <div className="checkout-actions">
                    <button
                      className="btn checkout-btn paystack-btn checkout-pulse"
                      onClick={handlePayOnline}
                    >
                      Pay Online Now
                    </button>
                    <div className="or-divider"><span>OR</span></div>
                    <button
                      className="btn checkout-btn whatsapp-btn"
                      onClick={handleCheckout}
                    >
                      Pay Via WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.4);
          display: flex;
          justify-content: flex-end;
          z-index: 1000;
          animation: fadeInOverlay 0.3s ease;
        }
        @keyframes fadeInOverlay {
          from { background-color: rgba(0,0,0,0); }
          to { background-color: rgba(0,0,0,0.4); }
        }
        .modal-content {
          background-color: var(--card-bg);
          width: 100%;
          max-width: 400px;
          height: 100%;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.3s ease-out;
          position: relative;
        }
        @keyframes slideIn {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .modal-header {
          padding: 1.25rem 1rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          background: var(--card-bg);
          z-index: 10;
        }
        .header-titles {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .modal-header h2 {
          font-size: 1.2rem;
          margin: 0;
          line-height: 1.2;
        }
        .step-indicator {
           font-size: 0.75rem;
           color: var(--text-secondary);
           text-transform: uppercase;
           letter-spacing: 1px;
           margin-top: 2px;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .icon-btn {
          background: none;
          border: none;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          cursor: pointer;
        }
        .close-btn {
          font-size: 1.75rem;
          line-height: 1;
        }
        .back-btn {
          display: none;
        }
        .back-btn-visible {
          display: flex;
          background: none;
          border: none;
          color: var(--text-primary);
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          cursor: pointer;
        }
        .drag-indicator {
          display: none;
        }
        /* Step Container for sliding */
        .step-container {
           flex: 1;
           display: flex;
           position: relative;
           overflow: hidden;
           width: 100%;
        }
        .step-view {
           position: absolute;
           top: 0; left: 0; right: 0; bottom: 0;
           display: flex;
           flex-direction: column;
           transition: transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), opacity 0.3s;
           opacity: 0;
           pointer-events: none;
        }
        .step-view.active {
           transform: translateX(0);
           opacity: 1;
           pointer-events: all;
           position: relative;
           width: 100%;
           height: 100%;
        }
        .step-view.slide-left {
           transform: translateX(-50%);
        }
        .step-view.slide-right {
           transform: translateX(100%);
        }
        .empty-cart-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          min-height: 250px;
          text-align: center;
          color: var(--text-secondary);
        }
        .empty-cart-icon {
          margin-bottom: 1rem;
        }
        .empty-cart-state p {
          margin-bottom: 1.5rem;
          font-size: 1.1rem;
        }
        .btn-start-ordering {
          background-color: var(--primary-light);
          color: var(--primary);
          box-shadow: none;
        }
        .btn-start-ordering:hover {
          background-color: var(--primary);
          color: white;
        }
        .cart-items, .details-form-content, .payment-summary-content {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
        }
        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #eee;
        }
        .cart-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .cart-qty-btn {
          width: 28px;
          height: 28px;
          border-radius: 6px;
          background-color: var(--primary-light);
          color: var(--primary);
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .cart-qty-btn:hover {
          background-color: var(--primary);
          color: white;
          transform: scale(1.1);
        }
        .cart-qty-val {
          font-weight: 600;
          min-width: 20px;
          text-align: center;
        }
        .modal-footer {
          padding: 1rem;
          border-top: 1px solid var(--border);
          background-color: var(--neutral-bg);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .delivery-input-container, .payment-details-section {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .form-section {
           margin-bottom: 2rem;
        }
        .form-section-header {
           display: flex;
           align-items: center;
           gap: 0.5rem;
           margin-bottom: 1rem;
        }
        .section-icon {
           font-size: 1.25rem;
        }
        .form-section h4 {
           margin: 0;
           font-size: 1.1rem;
           color: var(--text-primary);
        }
        .cart-item-price {
           font-weight: 700;
           color: var(--text-primary);
        }

        /* Upsell CSS */
        .upsell-container {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px dashed var(--border);
        }
        .upsell-container h4 {
          font-size: 0.8rem;
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }
        .upsell-card {
           display: flex;
           align-items: center;
           background: var(--neutral-bg);
           padding: 0.75rem;
           border-radius: var(--radius-sm);
           border: 1px solid var(--border);
           gap: 1rem;
        }
        .upsell-card img {
           width: 50px;
           height: 50px;
           border-radius: var(--radius-sm);
           object-fit: cover;
        }
        .upsell-info {
           flex: 1;
        }
        .upsell-info h5 {
           font-size: 0.95rem;
           margin: 0 0 0.25rem 0;
           color: var(--text-primary);
        }
        .upsell-info p {
           font-size: 0.9rem;
           color: var(--primary);
           margin: 0;
           font-weight: 600;
        }
        .btn-add-upsell {
           background: var(--primary-light);
           color: var(--primary);
           border: none;
           padding: 0.5rem 1rem;
           border-radius: var(--radius-full);
           font-weight: 700;
           font-size: 0.85rem;
           cursor: pointer;
           transition: var(--transition);
        }
        .btn-add-upsell:hover {
           background: var(--primary);
           color: white;
           transform: translateY(-2px);
        }
        .elegant-input {
          width: 100%;
          padding: 0.85rem 1rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: 1rem;
          resize: none;
          background-color: transparent;
          color: var(--text-primary);
          transition: var(--transition);
        }
        .elegant-input:focus {
          outline: none;
          border-color: var(--primary);
          background-color: var(--neutral-bg);
          box-shadow: 0 0 0 3px rgba(179, 48, 18, 0.08);
        }
        .receipt-card {
           background: var(--neutral-bg);
           border-radius: var(--radius-lg);
           padding: 1.5rem;
           border: 1px dashed var(--border);
        }
        .receipt-header {
           font-weight: 600;
           text-align: center;
           margin-bottom: 1.5rem;
           text-transform: uppercase;
           letter-spacing: 1px;
           color: var(--text-secondary);
           font-size: 0.85rem;
        }
        .receipt-row {
           display: flex;
           justify-content: space-between;
           margin-bottom: 0.75rem;
           font-size: 0.95rem;
        }
        .soft-text {
           color: var(--text-secondary);
        }
        .receipt-divider {
           height: 1px;
           background: var(--border);
           margin: 1rem 0;
        }
        .receipt-total {
           font-weight: 700;
           font-size: 1.1rem;
           margin-bottom: 0;
           align-items: center;
        }
        .total-amount-large {
           font-size: 1.4rem;
           color: var(--primary);
        }
        
        .total-row-simple {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: bold;
          font-size: 1.1rem;
          margin-bottom: 1rem;
        }
        .nxt-btn {
          background-color: var(--primary);
          color: white;
        }
        .nxt-btn:hover {
          background-color: #9A2810;
        }
        .payment-footer {
           background: var(--card-bg);
        }
        .secure-badge {
           text-align: center;
           font-size: 0.8rem;
           color: var(--whatsapp-green);
           margin-bottom: 1rem;
           font-weight: 600;
        }
        .or-divider {
           display: flex;
           align-items: center;
           text-align: center;
           color: var(--text-secondary);
           font-size: 0.8rem;
           margin: 0.5rem 0;
        }
        .or-divider::before, .or-divider::after {
           content: '';
           flex: 1;
           border-bottom: 1px solid var(--border);
        }
        .or-divider span {
           padding: 0 10px;
        }
        .checkout-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
        }
        .checkout-btn {
          width: 100%;
          max-width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
          margin: 0;
          box-sizing: border-box;
        }
        .whatsapp-btn {
          background-color: var(--neutral-bg);
          color: var(--text-primary);
          border: 1px solid var(--border);
        }
        .whatsapp-btn:hover {
          background-color: #e2e8f0;
        }
        .paystack-btn {
          background-color: #09A5DB; /* Paystack Blue */
        }
        .paystack-btn:hover {
          background-color: #088CBE;
        }
        .checkout-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          animation: none;
        }
        
        .checkout-pulse {
          animation: pulseShadowPaystack 2s infinite;
        }
        @keyframes pulseShadowPaystack {
          0% { box-shadow: 0 0 0 0 rgba(9, 165, 219, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(9, 165, 219, 0); }
          100% { box-shadow: 0 0 0 0 rgba(9, 165, 219, 0); }
        }
        
        /* Mobile Adjustments */
        @media (max-width: 768px) {
          .modal-overlay {
            align-items: flex-end;
            justify-content: center;
          }
          .modal-content {
            height: 100dvh;
            max-width: 100%;
            border-radius: 20px 20px 0 0;
            box-shadow: 0 -4px 20px rgba(0,0,0,0.1);
            animation: slideUpBounce 0.3s ease forwards;
          }
          @keyframes slideUpBounce {
            from { transform: translateY(100%); }
            to { transform: translateY(0); }
          }
          .drag-indicator {
            display: block;
            width: 40px;
            height: 4px;
            background-color: #E2E8F0;
            border-radius: 2px;
            margin: 10px auto 0;
          }
          
          .close-btn {
            display: none;
          }
          .back-btn, .back-btn-visible {
            display: flex;
          }
          .modal-footer {
            padding-bottom: calc(1.5rem + env(safe-area-inset-bottom));
          }
        }

        /* Success Animation */
        .checkout-success-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem;
          animation: fadeIn 0.5s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .checkout-success-container h3 {
          margin-top: 1.5rem;
          color: var(--text-primary);
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .checkout-success-container p {
          color: var(--text-secondary);
        }

        /* Checkmark */
        .success-checkmark {
          width: 80px;
          height: 115px;
          margin: 0 auto;
        }
        .check-icon {
          width: 80px;
          height: 80px;
          position: relative;
          border-radius: 50%;
          box-sizing: content-box;
          border: 4px solid var(--whatsapp-green);
        }
        .check-icon::before {
          top: 3px;
          left: -2px;
          width: 30px;
          transform-origin: 100% 50%;
          border-radius: 100px 0 0 100px;
        }
        .check-icon::after {
          top: 0;
          left: 30px;
          width: 60px;
          transform-origin: 0 50%;
          border-radius: 0 100px 100px 0;
          animation: rotateCircle 4.25s ease-in;
        }
        .check-icon::before, .check-icon::after {
          content: '';
          height: 100px;
          position: absolute;
          background: var(--card-bg);
          transform: rotate(-45deg);
        }
        .icon-line {
          height: 5px;
          background-color: var(--whatsapp-green);
          display: block;
          border-radius: 2px;
          position: absolute;
          z-index: 10;
        }
        .icon-line.line-tip {
          top: 46px;
          left: 14px;
          width: 25px;
          transform: rotate(45deg);
          animation: iconLineTip 0.75s;
        }
        .icon-line.line-long {
          top: 38px;
          right: 8px;
          width: 47px;
          transform: rotate(-45deg);
          animation: iconLineLong 0.75s;
        }
        .icon-circle {
          top: -4px;
          left: -4px;
          z-index: 10;
          width: 80px;
          height: 80px;
          border-radius: 50%;
          position: absolute;
          box-sizing: content-box;
          border: 4px solid rgba(37, 211, 102, 0.5);
        }
        .icon-fix {
          top: 8px;
          width: 5px;
          left: 26px;
          z-index: 1;
          height: 85px;
          position: absolute;
          transform: rotate(-45deg);
          background-color: var(--card-bg);
        }
        @keyframes iconLineTip {
          0% { width: 0; left: 1px; top: 19px; }
          54% { width: 0; left: 1px; top: 19px; }
          70% { width: 50px; left: -8px; top: 37px; }
          84% { width: 17px; left: 21px; top: 48px; }
          100% { width: 25px; left: 14px; top: 46px; }
        }
        @keyframes iconLineLong {
          0% { width: 0; right: 46px; top: 54px; }
          65% { width: 0; right: 46px; top: 54px; }
          84% { width: 55px; right: 0px; top: 35px; }
          100% { width: 47px; right: 8px; top: 38px; }
        }
      `}</style>
    </div>
  );
};

export default CartModal;
