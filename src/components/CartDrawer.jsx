import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatNaira } from '../utils/currency';

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, itemCount, subtotal, deliveryFee, total, updateQuantity, removeFromCart } = useCart();
  const drawerRef = useRef(null);
  useEffect(() => {
    if (!cartOpen) return;
    const previousFocus = document.activeElement;
    const drawer = drawerRef.current;
    drawer?.querySelector('button')?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setCartOpen(false);
      if (event.key === 'Tab' && drawer) {
        const controls = [...drawer.querySelectorAll('button, a[href], input:not([disabled])')].filter((element) => element.getClientRects().length);
        if (!controls.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.(); };
  }, [cartOpen, setCartOpen]);
  if (!cartOpen) return null;
  return <div className="drawer-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><aside ref={drawerRef} className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your shopping cart"><div className="drawer-header"><div><span className="eyebrow">Your favourites</span><h2>My cart <span>({itemCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={23}/></button></div>{cart.length ? <><div className="cart-items">{cart.map((item) => <article className="cart-item" key={item.key}><img src={item.image} alt={item.name}/><div className="cart-item-details"><h3>{item.name}</h3>{item.extras.length > 0 && <p>{item.extras.map((extra) => extra.name).join(', ')}</p>}{item.instructions && <p>Note: {item.instructions}</p>}<strong>{formatNaira((item.price + item.extras.reduce((sum, extra) => sum + extra.price, 0)) * item.quantity)}</strong><div className="cart-item-controls"><div className="quantity-control small"><button onClick={() => updateQuantity(item.key, item.quantity - 1)} aria-label={`Remove one ${item.name}`}><Minus size={14}/></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.key, item.quantity + 1)} aria-label={`Add one ${item.name}`}><Plus size={14}/></button></div><button className="remove-item" onClick={() => removeFromCart(item.key)} aria-label={`Remove ${item.name}`}><Trash2 size={16}/></button></div></div></article>)}</div><div className="drawer-checkout"><div className="price-line"><span>Subtotal</span><strong>{formatNaira(subtotal)}</strong></div><div className="price-line"><span>Delivery fee</span><strong>{formatNaira(deliveryFee)}</strong></div><div className="price-line total"><span>Total</span><strong>{formatNaira(total)}</strong></div><Link className="btn btn-primary checkout-button" to="/checkout" onClick={() => setCartOpen(false)}>Continue to checkout</Link><p className="demo-note">Demo only — no real payments or deliveries.</p></div></> : <div className="empty-cart"><span className="empty-cart-icon"><ShoppingBag size={37}/></span><h3>Your cart is empty</h3><p>Explore our menu and add something delicious.</p><button className="btn btn-primary" onClick={() => setCartOpen(false)}>Explore food</button></div>}</aside></div>;
}
