'use client'; // <-- **GUHERTINA GIRÎNG**

import { client } from "../../../sanity/client";
import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "../../components/AddToCartButton";
import { useEffect, useState } from "react"; // <-- Me ev import kir

// ... (Pênasekirina interface wek xwe ye)
interface Product {
  _id: string; name: string; description: string; price: number; imageUrl: string; sizes: string[]; colors: string[]; slug: { current: string };
}
interface ProductPageData {
  product: Product; relatedProducts: Product[];
}

// ... (Pirsiyar wek xwe ye)
const query = `*[_type == "product" && slug.current == $slug][0] { "product": { _id, name, description, price, "imageUrl": image.asset->url, sizes, colors, slug }, "relatedProducts": *[_type == "product" && category._ref == ^.category._ref && _id != ^._id] | order(_createdAt desc) [0...4] { _id, name, price, "imageUrl": image.asset->url, slug } }`;

// Em ê noke datayan li aliyê client bînin
export default function ProductPage({ params }: { params: { slug: string } }) {
  const [data, setData] = useState<ProductPageData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProductData = async () => {
      setLoading(true);
      const result = await client.fetch(query, { slug: params.slug });
      setData(result);
      setLoading(false);
    };
    getProductData();
  }, [params.slug]);

  if (loading) {
    return <div className="flex items-center justify-center h-screen"><h1 className="text-2xl font-bold">...Daxwaz Tê Kirin</h1></div>;
  }

  if (!data || !data.product) {
    return <div className="flex items-center justify-center h-screen"><h1 className="text-2xl font-bold">Berhem nehat dîtin!</h1></div>;
  }

  const { product, relatedProducts } = data;

  return (
    <div className="bg-white">
      <div className="pt-6">
        <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-2 lg:gap-x-8 lg:px-8">
          <div className="aspect-h-4 aspect-w-3 hidden overflow-hidden rounded-lg lg:block">
            <Image src={product.imageUrl} alt={product.name} width={800} height={1000} className="h-full w-full object-cover object-center" />
          </div>
          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">{product.name}</h1>
            <p className="text-3xl tracking-tight text-gray-900 mt-4">${product.price}</p>
            <div className="mt-10">
              <h3 className="text-sm font-medium text-gray-900">پێناسە</h3>
              <div className="mt-4 space-y-6"><p className="text-base text-gray-900">{product.description}</p></div>
            </div>
            <div className="mt-10">
              {/* Reng */}
              <div>
                <h3 className="text-sm font-medium text-gray-900">ڕەنگ</h3>
                <div className="flex items-center space-x-3 mt-4">
                  {product.colors?.map((color) => (
                    <label key={color} className="relative -m-0.5 flex cursor-pointer items-center justify-center rounded-full p-0.5 focus:outline-none">
                      <input type="radio" name="color-choice" value={color} className="sr-only" />
                      <span style={{ backgroundColor: color.toLowerCase() }} className="h-8 w-8 rounded-full border border-black border-opacity-10"></span>
                    </label>
                  ))}
                </div>
              </div>
              {/* Qiyas */}
              <div className="mt-10">
                <div className="flex items-center justify-between"><h3 className="text-sm font-medium text-gray-900">قیاس</h3></div>
                <div className="grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4 mt-4">
                  {product.sizes?.map((size) => (
                    <label key={size} className="group relative flex items-center justify-center rounded-md border py-3 px-4 text-sm font-medium uppercase hover:bg-gray-50 focus:outline-none sm:flex-1 sm:py-6 cursor-pointer">
                      <input type="radio" name="size-choice" value={size} className="sr-only" />
                      <span>{size}</span>
                    </label>
                  ))}
                </div>
              </div>
              {/* **GUHERTINA DUYEM** */}
              <AddToCartButton product={{ id: product._id, name: product.name, price: product.price, imageUrl: product.imageUrl }} />
            </div>
          </div>
        </div>
        {/* Beşê Berhemên Pêwendîdar */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">کریارێن دی حەز ژ ڤان ژی کر</h2>
            <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
              {relatedProducts.map((relatedProduct) => (
                <div key={relatedProduct._id} className="group relative">
                  <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-lg bg-gray-200 lg:aspect-none group-hover:opacity-75 lg:h-80">
                    <Image src={relatedProduct.imageUrl} alt={relatedProduct.name} width={400} height={500} className="h-full w-full object-cover object-center" />
                  </div>
                  <div className="mt-4 flex justify-between">
                    <div>
                      <h3 className="text-sm text-gray-700"><Link href={`/product/${relatedProduct.slug.current}`}><span aria-hidden="true" className="absolute inset-0" />{relatedProduct.name}</Link></h3>
                    </div>
                    <p className="text-sm font-medium text-gray-900">${relatedProduct.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
