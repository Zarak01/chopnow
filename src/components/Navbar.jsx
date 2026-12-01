import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const { itemCount, setCartOpen } = useCart();
  useEffect(() => setMenuOpen(false), [pathname, hash]);
  return <header className="site-header"><div className="container nav-inner"><Link to="/" className="brand" onClick={() => setMenuOpen(false)}><span className="brand-icon">C<span>.</span></span>Chop<span>Now</span></Link><nav id="mobile-navigation" className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation"><NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink><a href="/#restaurants" onClick={() => setMenuOpen(false)}>Restaurants</a><a href="/#menu" onClick={() => setMenuOpen(false)}>Explore menu</a><NavLink to="/orders" onClick={() => setMenuOpen(false)}>My orders</NavLink></nav><div className="nav-actions"><button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${itemCount} items`}><ShoppingBag size={20}/><span>Cart</span>{itemCount > 0 && <span className="cart-count">{itemCount}</span>}</button><button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button></div></div></header>;
}
