// app/cart/page.tsx
'use client';

import { useCartStore } from '../lib/store';
import Image from 'next/image';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import Link from 'next/link';


export default function CartPage() {
  const { items, removeItem, increaseQuantity, decreaseQuantity } = useCartStore();

  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [loading, setLoading] = useState(false);

const handleCheckout = async () => {
  setLoading(true);
  try {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items }),
    });

    const data = await res.json();
    
    if (data.url) {
      window.location.href = data.url;
    } else {
      console.error('Stripe session failed');
      setLoading(false);
    }
  } catch (error) {
    console.error('Checkout error:', error);
    setLoading(false);
  }
};


  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-3xl font-bold mb-4">Sebeta Te Vala Ye</h1>
        <p className="text-gray-600">Wusa dixuye ku te hîn tiştek li sebetê zêde nekiriye.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Sebeta Te ya Kirînê</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center">
                  <Image src={item.imageUrl} alt={item.name} width={80} height={80} className="rounded-md mr-4" />
                  <div>
                    <h2 className="font-semibold">{item.name}</h2>
                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="flex items-center border rounded-md">
                    <button onClick={() => decreaseQuantity(item.id)} className="px-3 py-1">-</button>
                    <span className="px-4">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item.id)} className="px-3 py-1">+</button>
                  </div>
                  <button onClick={() => removeItem(item.id)} className="ml-4 text-red-500 hover:text-red-700">
                    <Trash2 size={20} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gray-100 p-6 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Kurteya Daxwazê</h2>
          <div className="flex justify-between mb-2">
            <span>Bi tevahî</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <Link href="/checkout" className="block text-center w-full bg-indigo-600 text-white py-3 rounded-md mt-4 hover:bg-indigo-700">
            Berdewam bike bo temamkirina daxwazê
          </Link>

        </div>
      </div>
    </div>
  );
}
