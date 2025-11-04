import Link from "next/link";
import ProductFavorite from "../../components/ProductFavorite";

type Params = {
 params: Promise<{ slug: string }>
};

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

async function fetchProduct(id: string): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!res.ok) throw new Error("Product fetch failed");
  return res.json();
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  let product: Product | null = null;
  try {
    product = await fetchProduct(slug);
  } catch {
    return (
      <div>
        <p>Product not found.</p>
        <Link href="/">Back home</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <Link href="/" className="text-sm text-blue-600">
          Back
        </Link>
      </div>

      <div className="rounded border bg-white p-6 shadow-sm">
        <div className="flex gap-6">
          <img
            src={product.image}
            alt={product.title}
            className="h-48 w-48 object-contain"
          />
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <p className="mb-2 text-sm text-zinc-600">{product.category}</p>
              <p className="mb-4 text-lg font-medium">${product.price}</p>
              <p className="text-sm text-zinc-700">{product.description}</p>
            </div>
            <div className="mt-4">
              <ProductFavorite productId={product.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
