import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3, Star } from 'lucide-react';
import { formatNaira } from '../utils/currency';
export default function RestaurantCard({ restaurant }) {
  return <Link to={`/restaurant/${restaurant.id}`} className="restaurant-card"><div className="restaurant-image-wrap"><img src={restaurant.image} alt={`${restaurant.name} food`} loading="lazy"/>{restaurant.featured && <span className="image-badge">Popular choice</span>}</div><div className="restaurant-card-body"><div className="restaurant-title-row"><h3>{restaurant.name}</h3><span className="rating"><Star size={14} fill="currentColor"/>{restaurant.rating}</span></div><p>{restaurant.cuisine}</p><div className="restaurant-meta"><span><Clock3 size={15}/>{restaurant.deliveryTime}</span><span>{formatNaira(restaurant.deliveryFee)} delivery</span><ArrowUpRight className="restaurant-arrow" size={18}/></div></div></Link>;
}
