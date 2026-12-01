import { Plus, Star } from 'lucide-react';
import { formatNaira } from '../utils/currency';
import { getRestaurant } from '../data/restaurants';
export default function FoodCard({ food, onSelect }) {
  const restaurant = getRestaurant(food.restaurantId);
  return <article className="food-card"><button className="food-image-button" onClick={() => onSelect(food)} aria-label={`View ${food.name}`}><img src={food.image} alt={food.name} loading="lazy"/>{food.popular && <span className="image-badge">Customer favourite</span>}</button><div className="food-card-body"><div className="food-topline"><span>{restaurant?.name}</span><span className="rating"><Star size={13} fill="currentColor"/>{food.rating}</span></div><h3>{food.name}</h3><p>{food.description}</p><div className="food-card-footer"><strong>{formatNaira(food.price)}</strong><button className="add-food-button" onClick={() => onSelect(food)} aria-label={`Customize and add ${food.name}`}><Plus size={20}/></button></div></div></article>;
}
