import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadStorage, saveStorage } from '../utils/storage';
import { getRestaurant } from '../data/restaurants';

const CartContext = createContext(null);
const CART_KEY = 'chopnow-cart-v1';
const ORDERS_KEY = 'chopnow-orders-v1';

const createCartKey = (foodId, extras, instructions) => JSON.stringify({ foodId, extras: [...extras].map((item) => item.id).sort(), instructions: (instructions || '').trim() });

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => loadStorage(CART_KEY, []));
  const [orders, setOrders] = useState(() => loadStorage(ORDERS_KEY, []));
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => saveStorage(CART_KEY, cart), [cart]);
  useEffect(() => saveStorage(ORDERS_KEY, orders), [orders]);

  function addToCart(food, { quantity = 1, extras = [], instructions = '' } = {}) {
    const count = Math.max(1, Math.floor(Number(quantity) || 1));
    const key = createCartKey(food.id, extras, instructions);
    setCart((previous) => {
      const existing = previous.find((item) => item.key === key);
      if (existing) return previous.map((item) => item.key === key ? { ...item, quantity: item.quantity + count } : item);
      return [...previous, { key, foodId: food.id, restaurantId: food.restaurantId, name: food.name, image: food.image, price: food.price, extras, instructions: instructions.trim(), quantity: count }];
    });
    setCartOpen(true);
  }

  function updateQuantity(key, quantity) {
    const count = Math.floor(Number(quantity));
    if (!Number.isFinite(count)) return;
    setCart((previous) => count <= 0 ? previous.filter((item) => item.key !== key) : previous.map((item) => item.key === key ? { ...item, quantity: count } : item));
  }

  function removeFromCart(key) { setCart((previous) => previous.filter((item) => item.key !== key)); }
  function clearCart() { setCart([]); }

  const itemCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + (item.price + item.extras.reduce((extraTotal, extra) => extraTotal + extra.price, 0)) * item.quantity, 0), [cart]);
  const deliveryFee = useMemo(() => [...new Set(cart.map((item) => item.restaurantId))].reduce((sum, id) => sum + (getRestaurant(id)?.deliveryFee || 0), 0), [cart]);
  const total = subtotal + deliveryFee;

  function placeOrder(customer) {
    if (!cart.length) return null;
    const order = { id: `CN-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, createdAt: new Date().toISOString(), statusIndex: 0, customer, items: cart.map((item) => ({ ...item, extras: item.extras.map((extra) => ({ ...extra })) })), subtotal, deliveryFee, total, demo: true };
    setOrders((previous) => [order, ...previous]);
    clearCart();
    setCartOpen(false);
    return order;
  }

  function advanceOrder(id) { setOrders((previous) => previous.map((order) => order.id === id ? { ...order, statusIndex: Math.min(4, order.statusIndex + 1) } : order)); }

  return <CartContext.Provider value={{ cart, orders, cartOpen, setCartOpen, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, subtotal, deliveryFee, total, placeOrder, advanceOrder }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
