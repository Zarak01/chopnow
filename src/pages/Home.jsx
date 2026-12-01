import { useMemo, useState } from 'react';
import { ArrowRight, Search, SlidersHorizontal, UtensilsCrossed } from 'lucide-react';
import Hero from '../components/Hero';
import CategoryFilter from '../components/CategoryFilter';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import FoodModal from '../components/FoodModal';
import { restaurants } from '../data/restaurants';
import { foods } from '../data/foods';

export default function Home() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [sort, setSort] = useState('featured');
  const filteredFoods = useMemo(() => {
    const term = query.trim().toLowerCase();
    const results = foods.filter((food) => (category === 'All' || food.category === category) && (!term || [food.name, food.description, food.category, restaurants.find((restaurant) => restaurant.id === food.restaurantId)?.name].some((value) => value?.toLowerCase().includes(term))));
    if (sort === 'price-low') results.sort((a, b) => a.price - b.price);
    if (sort === 'price-high') results.sort((a, b) => b.price - a.price);
    if (sort === 'rating') results.sort((a, b) => b.rating - a.rating);
    return results;
  }, [category, query, sort]);
  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
  return <><Hero onExplore={scrollToMenu}/><section className="section section-restaurants" id="restaurants"><div className="container"><div className="section-heading"><div><span className="eyebrow">Discover something delicious</span><h2>Restaurants you'll love<span className="orange-dot">.</span></h2><p>Great food from a variety of kitchens, all in one place.</p></div><a className="text-link" href="#menu">Explore dishes <ArrowRight size={17}/></a></div><div className="restaurant-grid">{restaurants.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant}/>)}</div></div></section><section className="section menu-section" id="menu"><div className="container"><div className="section-heading"><div><span className="eyebrow">What are you craving?</span><h2>Explore our menu<span className="orange-dot">.</span></h2><p>Something tasty for every mood and every moment.</p></div></div><CategoryFilter value={category} onChange={setCategory}/><div className="menu-toolbar"><label className="search-box"><Search size={19}/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search meals or restaurants..." aria-label="Search meals or restaurants"/></label><label className="sort-box"><SlidersHorizontal size={17}/><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort meals"><option value="featured">Featured</option><option value="rating">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select></label></div><div className="results-count">Showing {filteredFoods.length} delicious {filteredFoods.length === 1 ? 'dish' : 'dishes'}</div>{filteredFoods.length ? <div className="food-grid">{filteredFoods.map((food) => <FoodCard key={food.id} food={food} onSelect={setSelectedFood}/>)}</div> : <div className="empty-results"><UtensilsCrossed size={36}/><h3>No meals found</h3><p>Try another search or explore a different category.</p><button className="btn btn-outline" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}</div></section><section className="bottom-cta"><div className="container bottom-cta-inner"><div><span className="eyebrow">Hungry already?</span><h2>Your next favourite meal is waiting.</h2><p>Pick something delicious and make it yours.</p></div><button className="btn btn-light" onClick={scrollToMenu}>Find your food <ArrowRight size={19}/></button></div></section><FoodModal key={selectedFood?.id || 'none'} food={selectedFood} onClose={() => setSelectedFood(null)}/></>;
}
