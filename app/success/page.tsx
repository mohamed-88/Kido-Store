// app/success/page.tsx
'use client';

import { useEffect } from 'react';
import { useCartStore } from '../lib/store';
import Link from 'next/link';

export default function SuccessPage() {
  const clearCart = useCartStore((state) => state.clearCart);

  // Dema ku ev rûpel vedibe, sebetê vala bike
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="container mx-auto px-4 py-8 text-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">Peredan Serkeftî Bû!</h1>
      <p className="text-gray-700 mb-6">Gelek spas ji bo kirîna te. Daxwaza te hate wergirtin.</p>
      <Link href="/" className="bg-indigo-600 text-white py-3 px-6 rounded-md hover:bg-indigo-700">
        Vegere Ser Rûpela Serî
      </Link>
    </div>
  );
}
