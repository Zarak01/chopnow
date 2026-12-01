import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import Home from './pages/Home';
import RestaurantDetails from './pages/RestaurantDetails';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';
import OrderTracking from './pages/OrderTracking';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 100);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function NotFound() {
  return <main className="container simple-page"><span className="eyebrow">404 — Page not found</span><h1>Oops, this page isn't on the menu.</h1><p>Let's get you back to something delicious.</p><Link className="btn btn-primary" to="/">Back to home</Link></main>;
}

export default function App() {
  return <div className="app-shell"><ScrollToTop/><Navbar/><div className="main-content"><Routes><Route path="/" element={<Home/>}/><Route path="/restaurant/:id" element={<RestaurantDetails/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/orders" element={<Orders/>}/><Route path="/orders/:id" element={<OrderTracking/>}/><Route path="*" element={<NotFound/>}/></Routes></div><Footer/><CartDrawer/></div>;
}
