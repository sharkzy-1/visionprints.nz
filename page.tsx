import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatNZD } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main>
      <p className="muted">CUSTOM PRINTS · NEW ZEALAND</p>
      <h1>Make your ideas<br />a reality.</h1>
      <p className="muted">Discover custom prints and personalised products from VisionPrints.</p>
      <h2>Featured products</h2>
      {products.length === 0 ? (
        <p className="muted">Products will appear here when you add them in the admin dashboard.</p>
      ) : (
        <div className="grid">
          {products.map((product) => (
            <article className="card" key={product.id}>
              <div className="product-image">
                {product.imageUrl ? <img src={product.imageUrl} alt={product.name} /> : "VisionPrints"}
              </div>
              <h3>{product.name}</h3>
              <p className="muted">{product.description}</p>
              <p className="price">{formatNZD(product.priceCents)}</p>
              <p className="muted">{product.stock > 0 ? "In stock" : "Out of stock"}</p>
              <Link className="button" href={`/products/${product.slug}`}>View product</Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
