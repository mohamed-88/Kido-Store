// app/components/AddToCartButton.tsx
'use client';

import { useCartStore, CartItem } from '../lib/store';

// Em tenê wan taybetmendiyan werdgirin ku em hewce ne
type AddToCartButtonProps = {
  product: Omit<CartItem, 'quantity'>;
};

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product);
    // Dibe ku em li vir peyamek nîşan bidin (mînak: "Berhem li sebetê hate zêdekirin!")
    alert(`${product.name} li sebetê hate zêdekirin!`);
  };

  return (
    <button
      onClick={handleAddToCart}
      className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    >
      زێدەکرن بۆ سەبەتێ
    </button>
  );
}
