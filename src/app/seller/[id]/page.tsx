import { notFound } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { LookCard } from "@/components/LookCard";
import { fetchProductsBySeller, fetchLooksBySeller, fetchSeller } from "@/lib/queries";

export default async function SellerPage({
  params,
}: {
  params: { id: string };
}) {
  const seller = await fetchSeller(params.id);
  if (!seller) notFound();

  const [sellerProducts, sellerLooks] = await Promise.all([
    fetchProductsBySeller(seller.id),
    fetchLooksBySeller(seller.id),
  ]);

  return (
    <div className="container-x py-14">
      <p className="label">Closet</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">
        @{seller.handle}
      </h1>
      {seller.bio && (
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          {seller.bio}
        </p>
      )}
      {seller.tiktok && (
        <a
          href={seller.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline mt-5 px-4 py-2"
        >
          TikTok
        </a>
      )}

      {sellerLooks.length > 0 && (
        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight">Looks</h2>
          <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {sellerLooks.map((look) => (
              <LookCard key={look.id} look={look} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-14">
        <h2 className="text-xl font-semibold tracking-tight">Items</h2>
        <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {sellerProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
