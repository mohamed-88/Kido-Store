// Em ê rêya rasterast bikar bînin ji bo importkirinê, bêyî pêdivî bi tsconfig.json
import { client } from "../sanity/client"; 
import CartIcon from "./components/CartIcon";


// Pênasekirina şêweyê datayên ku dê bên, bi awayekî rasttir
interface Product {
  _id: string;
  name: string;
  slug: {
    current: string;
  };
  price: number;
  imageUrl: string; // <-- Me ev guhert bo "imageUrl"
  categoryName: string; // <-- Me ev guhert bo "categoryName"
}

// Nivisîna pirsiyarê bi awayekî rasttir
const query = `*[_type == "product"] {
  _id,
  name,
  slug,
  price,
  "imageUrl": image.asset->url, // Em ê navê "image" biguherînin bo "imageUrl"
  "categoryName": category->name
}`;

async function getProducts(): Promise<Product[]> {
  const products = await client.fetch(query);
  return products;
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="bg-white">
      {/* Header (wek xwe ye) */}
      <header className="relative bg-white">
        <nav aria-label="Top" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-gray-200">
            <div className="flex h-16 items-center">
              <a href="#">
                <img src="/logo.svg" alt="Kido Store Logo" className="h-8 w-auto" />
              </a>
              <div className="hidden lg:ml-8 lg:block lg:self-stretch">
                <div className="flex h-full space-x-8">
                  <a href="#" className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800">کچان</a>
                  <a href="#" className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800">کوڕان</a>
                  <a href="#" className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-800">ساوایان</a>
                </div>
              </div>
              <div className="ml-auto flex items-center">
                <div className="flex lg:ml-6">
                  <a href="#" className="p-2 text-gray-400 hover:text-gray-500">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" /></svg>
                  </a>
                </div>
                <div className="ml-4 flow-root lg:ml-6">
                    <CartIcon />
                  </div>

                {/* <div className="ml-4 flow-root lg:ml-6">
                  <a href="#" className="group -m-2 flex items-center p-2">
                    <svg className="h-6 w-6 flex-shrink-0 text-gray-400 group-hover:text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0z" /></svg>
                    <span className="ml-2 text-sm font-medium text-gray-700 group-hover:text-gray-800">0</span>
                  </a>
                </div> */}
              </div>
            </div>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero section (wek xwe ye) */}
        <div className="relative overflow-hidden bg-white">
          <div className="pb-80 pt-16 sm:pb-40 sm:pt-24 lg:pb-48 lg:pt-40">
            <div className="relative mx-auto max-w-7xl px-4 sm:static sm:px-6 lg:px-8">
              <div className="sm:max-w-lg">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">جوانترین ستایلێن زارۆکان</h1>
                <p className="mt-4 text-xl text-gray-500">ئەم سال، با زارۆکێن تە ب جلوبەرگێن مە یێن نوو و کوالێتی بەرز جیاواز بن.</p>
              </div>
              <div>
                <div className="mt-10">
                  <a href="#" className="inline-block rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-center font-medium text-white hover:bg-indigo-700">نۆکە بەرهەمان ببینە</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beşê berhemên rastîn */}
        <section aria-labelledby="trending-heading" className="bg-white">
          <div className="py-16 sm:py-24 lg:mx-auto lg:max-w-7xl lg:px-8 lg:py-32">
            <div className="flex items-center justify-between px-4 sm:px-6 lg:px-0">
              <h2 id="trending-heading" className="text-2xl font-bold tracking-tight text-gray-900">بەرهەمێن مە</h2>
              <a href="#" className="hidden text-sm font-semibold text-indigo-600 hover:text-indigo-500 sm:block">هەموویان ببینە<span aria-hidden="true"> &rarr;</span></a>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-4 xl:gap-x-8">
              {products.map((product) => (
                <div key={product._id} className="group relative">
                  <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                    {/* Rêza çakkirî 1 */}
                    <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover object-center lg:h-full lg:w-full" />
                  </div>
                  <div className="mt-4 flex justify-between">
                    <div>
                      <h3 className="text-sm text-gray-700"><a href={`/product/${product.slug.current}`}><span aria-hidden="true" className="absolute inset-0" />{product.name}</a></h3>
                      {/* Rêza çakkirî 2 */}
                      <p className="mt-1 text-sm text-gray-500">{product.categoryName}</p>
                    </div>
                    <p className="text-sm font-medium text-gray-900">${product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer (wek xwe ye) */}
      <footer aria-labelledby="footer-heading" className="bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-t border-gray-200 py-20"></div>
          <div className="border-t border-gray-100 py-10 text-center">
            <p className="text-sm text-gray-500">&copy; 2025 Kido Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
