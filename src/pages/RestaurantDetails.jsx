import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock3, Star, Truck } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import FoodModal from '../components/FoodModal';
import { getRestaurant } from '../data/restaurants';
import { foods } from '../data/foods';
import { formatNaira } from '../utils/currency';

export default function RestaurantDetails() {
  const { id } = useParams();
  const restaurant = getRestaurant(id);
  const [selectedFood, setSelectedFood] = useState(null);
  if (!restaurant) return <main className="container simple-page"><h1>Restaurant not found</h1><p>We couldn't find that restaurant.</p><Link className="btn btn-primary" to="/">Back to home</Link></main>;
  const menu = foods.filter((food) => food.restaurantId === id);
  return <main><section className="restaurant-hero"><div className="container"><Link className="back-link" to="/"><ArrowLeft size={18}/> All restaurants</Link><div className="restaurant-hero-grid"><img src={restaurant.image} alt={`${restaurant.name} restaurant food`}/><div><span className="eyebrow">{restaurant.cuisine}</span><h1>{restaurant.name}<span className="orange-dot">.</span></h1><p>{restaurant.description}</p><div className="restaurant-hero-stats"><span><Star size={18} fill="currentColor"/> {restaurant.rating} rating</span><span><Clock3 size={18}/> {restaurant.deliveryTime}</span><span><Truck size={18}/> {formatNaira(restaurant.deliveryFee)} delivery</span></div><p className="demo-note">Estimated delivery information is illustrative only.</p></div></div></div></section><section className="section"><div className="container"><div className="section-heading"><div><span className="eyebrow">Freshly picked for you</span><h2>Explore the menu<span className="orange-dot">.</span></h2><p>{menu.length} delicious dishes available.</p></div></div><div className="food-grid">{menu.map((food) => <FoodCard key={food.id} food={food} onSelect={setSelectedFood}/>)}</div></div></section><FoodModal key={selectedFood?.id || 'none'} food={selectedFood} onClose={() => setSelectedFood(null)}/></main>;
}
