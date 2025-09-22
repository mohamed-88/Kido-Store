// components/ClientOnly.tsx
'use client';

import { useEffect, useState } from 'react';

interface ClientOnlyProps {
  children: React.ReactNode;
}

const ClientOnly: React.FC<ClientOnlyProps> = ({ children }) => {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return null; // Heta ku rûpel bi tevahî li ser client bar nebe, tiştek nîşan nade
  }

  return <>{children}</>;
};

export default ClientOnly;
