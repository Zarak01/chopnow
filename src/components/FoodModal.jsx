import { useEffect, useRef, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { extras } from '../data/foods';
import { formatNaira } from '../utils/currency';
import { useCart } from '../context/CartContext';

export default function FoodModal({ food, onClose }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [instructions, setInstructions] = useState('');
  const { addToCart } = useCart();
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; }, [onClose]);

  useEffect(() => {
    if (!food) return;
    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    dialog?.querySelector('button')?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current();
      if (event.key === 'Tab' && dialog) {
        const controls = [...dialog.querySelectorAll('button, input:not([disabled]), textarea, select, a[href]')].filter((element) => element.getClientRects().length);
        if (!controls.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.(); };
  }, [food, onClose]);

  if (!food) return null;
  const extraCost = selectedExtras.reduce((sum, item) => sum + item.price, 0);
  const total = (food.price + extraCost) * quantity;
  const toggleExtra = (extra) => setSelectedExtras((previous) => previous.some((item) => item.id === extra.id) ? previous.filter((item) => item.id !== extra.id) : [...previous, extra]);
  const handleAdd = () => { addToCart(food, { quantity, extras: selectedExtras, instructions }); onClose(); };

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><section ref={dialogRef} className="food-modal" role="dialog" aria-modal="true" aria-label={`Customize ${food.name}`}><button className="modal-close" onClick={onClose} aria-label="Close"><X size={21}/></button><img className="modal-food-image" src={food.image} alt={food.name}/><div className="modal-content"><span className="eyebrow">Made just for you</span><h2>{food.name}</h2><p>{food.description}</p><strong className="modal-base-price">{formatNaira(food.price)}</strong><div className="modal-divider"/><h3>Make it yours <small>Optional extras</small></h3><div className="extras-list">{extras.map((extra) => { const checked = selectedExtras.some((item) => item.id === extra.id); return <label className="extra-option" key={extra.id}><input type="checkbox" checked={checked} onChange={() => toggleExtra(extra)}/><span className={`extra-checkbox ${checked ? 'checked' : ''}`}>{checked && <Check size={13}/>}</span><span>{extra.name}</span><strong>+{formatNaira(extra.price)}</strong></label>; })}</div><label className="instruction-label" htmlFor="food-instructions">Special instructions</label><textarea id="food-instructions" maxLength={240} placeholder="Anything you'd like us to know?" value={instructions} onChange={(event) => setInstructions(event.target.value)}/><div className="modal-bottom"><div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus size={17}/></button><span>{quantity}</span><button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus size={17}/></button></div><button className="btn btn-primary modal-add" onClick={handleAdd}>Add to cart · {formatNaira(total)}</button></div></div></section></div>;
}
