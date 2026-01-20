'use client';

import { Product } from '@/app/types';
import { useCart } from '@/app/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { dispatch } = useCart();

  return (
    <div className="border rounded-lg p-4 hover:shadow-lg transition">
      <img src={product.image} alt={product.title} className="h-48 w-full object-contain mb-4" />
      <h3 className="font-semibold truncate">{product.title}</h3>
      <p className="text-lg font-bold mt-2">${product.price}</p>
      <button
        onClick={() => dispatch({ type: 'ADD_TO_CART', payload: product })}
        className="w-full bg-blue-600 text-white py-2 rounded mt-4 hover:bg-blue-700"
      >
        Add to Cart
      </button>
    </div>
  );
}