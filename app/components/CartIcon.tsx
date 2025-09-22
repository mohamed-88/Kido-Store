// app/components/CartIcon.tsx
'use client';

import { useCartStore } from '../lib/store';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CartIcon() {
  const items = useCartStore((state) => state.items);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const totalItems = isClient ? items.reduce((acc, item) => acc + item.quantity, 0) : 0;

  return (
    <Link href="/cart" className="group -m-2 flex items-center p-2">
      <ShoppingBag className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500" />
      <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">
        {totalItems}
      </span>
    </Link>
  );
}
