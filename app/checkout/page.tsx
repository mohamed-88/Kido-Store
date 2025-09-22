// app/checkout/page.tsx
'use client';

import { useState } from 'react';
import { useCartStore } from '../lib/store';
import { useRouter } from 'next/navigation';
import ClientOnly from '../components/ClientOnly'; // Rêya rast li gorî wêneya te

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const router = useRouter();

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConfirmOrder = async () => {
    if (!customerName || !customerPhone) {
      alert('Ji kerema xwe nav û jimara telefona xwe dagirin.');
      return;
    }
    setLoading(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          items,
          totalAmount: total,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        clearCart();
        router.push(`/payment?orderId=${data.orderId}&amount=${total}`);
      } else {
        throw new Error(data.message || 'Tiştek xelet çêbû');
      }
    } catch (error: any) {
      alert(`Çewtî: ${error.message}`);
      setLoading(false);
    }
  };

  return (
    <ClientOnly>
      <div className="container mx-auto max-w-2xl px-4 py-8">
        {items.length === 0 ? (
          <div className="text-center">
            <h1 className="text-2xl font-bold">Sebeta te vala ye ji bo temamkirina daxwazê.</h1>
            <button onClick={() => router.push('/')} className="mt-4 bg-indigo-600 text-white py-2 px-4 rounded">Vegere Ser Rûpela Serî</button>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold mb-6">Temamkirina Daxwazê</h1>
            <div className="bg-gray-100 p-6 rounded-lg">
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Navê Te yê Pûr</label>
                <input
                  type="text"
                  id="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                  required
                />
              </div>
              <div className="mb-6">
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Jimara Telefona Te (WhatsApp)</label>
                <input
                  type="tel"
                  id="phone"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
                  required
                />
              </div>
              <div className="border-t pt-4">
                <h2 className="text-xl font-bold mb-2">Kurteya Daxwazê</h2>
                {items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.name} x {item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="flex justify-between font-bold text-lg mt-4">
                  <span>Bi tevahî</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={handleConfirmOrder}
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-md mt-6 hover:bg-green-700 disabled:bg-gray-400"
              >
                {loading ? '...Daxwaz Tê Tomarkirin' : 'Daxwaza Xwe Piştrast Bike û Ber bi Peredanê ve Biçe'}
              </button>
            </div>
          </>
        )}
      </div>
    </ClientOnly>
  );
}
