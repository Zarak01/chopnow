import { categories } from '../data/foods';
const emojis = { All: '✨', Rice: '🍚', Burgers: '🍔', Pizza: '🍕', Chicken: '🍗', Shawarma: '🌯', Pasta: '🍝', Drinks: '🥤', Desserts: '🍰' };
export default function CategoryFilter({ value, onChange }) {
  return <div className="category-scroll" role="group" aria-label="Filter meals by category">{categories.map((category) => <button key={category} type="button" className={`category-pill ${value === category ? 'active' : ''}`} onClick={() => onChange(category)} aria-pressed={value === category}><span>{emojis[category]}</span>{category}</button>)}</div>;
}
