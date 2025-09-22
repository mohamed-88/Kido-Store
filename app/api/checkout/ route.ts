// app/api/checkout/route.ts
import { client } from '@/sanity/client';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerPhone, items, totalAmount } = body;

    if (!customerName || !customerPhone || !items || items.length === 0) {
      return NextResponse.json({ message: 'Zanyariyên pêwîst kêm in' }, { status: 400 });
    }

    const newOrder = {
      _type: 'order',
      customerName,
      customerPhone,
      orderItems: items.map((item: any) => ({
        _key: item.id,
        productName: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount,
      orderStatus: 'pending',
      createdAt: new Date().toISOString(),
    };

    const createdOrder = await client.create(newOrder);

    return NextResponse.json({
      message: 'Ferman bi serkeftî hate tomar kirin',
      orderId: createdOrder._id,
    }, { status: 200 });

  } catch (error) {
    console.error('Çewtî di tomarkirina fermanê de:', error);
    return NextResponse.json({ message: 'Çewtiyek navxweyî çêbû', error: (error as Error).message }, { status: 500 });
  }
}
