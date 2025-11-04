"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let mounted = true;
    fetchProducts()
      .then((data) => {
        if (mounted) setProducts(data.slice(0, 5));
      })
      .catch((err) => console.error(err))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      <div className="mx-auto max-w-3xl p-6">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Products</h1>
          <input
            aria-label="Search products"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="rounded-md border px-3 py-2 text-sm"
          />
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {filtered.map((product) => (
              <li
                key={product.id}
                className="flex gap-4 rounded-md border bg-white p-4 shadow-sm"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-24 w-24 object-contain"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-medium">{product.title}</h2>
                    <p className="mt-1 text-xs text-zinc-600">
                      ${product.price}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <Link
                      href={`/products/${product.id}`}
                      className="rounded bg-blue-600 px-3 py-1 text-sm text-white"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="col-span-full py-6 text-center text-sm text-zinc-500">
                No products match your search.
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
