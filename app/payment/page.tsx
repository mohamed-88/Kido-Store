// app/payment/page.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import Image from 'next/image';

// Em ê li vir zanyariyên bankan tomar bikin da ku di pêşerojê de zêdekirin hêsan be
const paymentMethods = [
  {
    id: 'fib',
    name: 'First Iraq Bank (FIB)',
    qrCodeUrl: '/qr-codes/fib-qr.png', // Divê tu QR koda xwe li vir danî
    instructions: 'Ji kerema xwe vê QR kodê bi rêya sepana FIB sken bike da ku peredanê temam bikî.',
  },
  // {
  //   id: 'fastpay',
  //   name: 'FastPay',
  //   qrCodeUrl: '/qr-codes/fastpay-qr.png',
  //   instructions: '...'
  // },
];

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');
  const amount = searchParams.get('amount');

  return (
    <div className="container mx-auto max-w-lg px-4 py-8 text-center">
      <h1 className="text-2xl font-bold mb-2">Peredanê Temam Bike</h1>
      <p className="text-gray-600 mb-6">Gelek spas ji bo daxwaza te. Ji kerema xwe peredanê temam bike.</p>

      <div className="bg-gray-50 p-6 rounded-lg border">
        <p className="text-sm text-gray-500">Hejmara Daxwazê (Order ID)</p>
        <p className="text-lg font-mono font-bold text-indigo-600 mb-4">{orderId}</p>
        <p className="text-sm text-gray-500">Biha</p>
        <p className="text-4xl font-bold mb-6">${parseFloat(amount || '0').toFixed(2)}</p>

        {/* Li vir em ê rêbazên peredanê nîşan bidin */}
        <div className="space-y-6">
          {paymentMethods.map(method => (
            <div key={method.id}>
              <h3 className="text-xl font-semibold">{method.name}</h3>
              <div className="flex justify-center my-4">
                <Image src={method.qrCodeUrl} alt={`${method.name} QR Code`} width={200} height={200} />
              </div>
              <p className="text-gray-600">{method.instructions}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md" role="alert">
          <p className="font-bold">Giring!</p>
          <p>Piştî peredanê, ji kerema xwe Hejmara Daxwazê (Order ID) ya li jor, bi rêya WhatsAppê ji me re bişîne da ku em daxwaza te piştrast bikin.</p>
        </div>
      </div>
    </div>
  );
}
