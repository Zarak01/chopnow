import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, Clock3 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatNaira, ORDER_STAGES } from '../utils/currency';
export default function Orders() {
  const { orders } = useCart();
  return <main className="container orders-page"><div className="page-heading"><span className="eyebrow">Your food journey</span><h1>My orders<span className="orange-dot">.</span></h1><p>See your previous demo orders and follow their progress.</p></div>{orders.length ? <div className="orders-list">{orders.map((order) => <article className="order-list-card" key={order.id}><div><span className="order-id">{order.id}</span><h2>{order.items.map((item) => item.name).slice(0, 2).join(', ')}{order.items.length > 2 ? ` +${order.items.length - 2} more` : ''}</h2><p><Clock3 size={15}/> {new Date(order.createdAt).toLocaleString('en-NG')}</p></div><div className="order-list-side"><span className="status-pill">{ORDER_STAGES[order.statusIndex]}</span><strong>{formatNaira(order.total)}</strong><Link className="text-link" to={`/orders/${order.id}`}>Track order <ArrowRight size={17}/></Link></div></article>)}</div> : <div className="empty-results"><ClipboardList size={44}/><h2>No orders yet</h2><p>Once you place a demo order, you'll find it here.</p><Link className="btn btn-primary" to="/">Explore restaurants</Link></div>}</main>;
}
