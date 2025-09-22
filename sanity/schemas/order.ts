// sanity/schemas/order.ts
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'order',
  title: 'Order',
  type: 'document',
  fields: [
    defineField({
      name: 'orderId',
      title: 'Order ID',
      type: 'string',
      readOnly: true, // Tenê ji bo xwendinê ye
    }),
    defineField({
      name: 'customerName',
      title: 'Customer Name',
      type: 'string',
    }),
    defineField({
      name: 'customerPhone',
      title: 'Customer Phone',
      type: 'string',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'name', type: 'string', title: 'Product Name'},
            {name: 'quantity', type: 'number', title: 'Quantity'},
            {name: 'price', type: 'number', title: 'Price'},
          ],
        },
      ],
    }),
    defineField({
      name: 'totalAmount',
      title: 'Total Amount',
      type: 'number',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Waiting for Payment', value: 'pending'},
          {title: 'Payment Confirmed', value: 'confirmed'},
          {title: 'Shipped', value: 'shipped'},
          {title: 'Completed', value: 'completed'},
          {title: 'Cancelled', value: 'cancelled'},
        ],
      },
      initialValue: 'pending',
    }),
  ],
  preview: {
    select: {
      title: 'orderId',
      subtitle: 'customerName',
      status: 'status',
    },
    prepare({title, subtitle, status}) {
      return {
        title: `Order: ${title}`,
        subtitle: `By: ${subtitle} - Status: ${status}`,
      }
    },
  },
})
