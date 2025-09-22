// sanity/schema.ts
import { type SchemaTypeDefinition } from 'sanity'
import product from './schemas/product'
import category from './schemas/category' // ١. ڤی فایلی ئیمپۆرت بکە
import order from './schemas/order'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [product, category, order], // ٢. ل ڤێرێ زێدە بکە
}
