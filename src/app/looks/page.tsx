import { LookCard } from "@/components/LookCard";
import { fetchLooks } from "@/lib/queries";

export default async function LooksPage() {
  const looks = await fetchLooks();

  return (
    <div className="container-x py-14">
      <p className="label">Looks</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tightest">
        コーデを丸ごと
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
        動画のコーデをそのまま。複数アイテムを一度のチェックアウトで購入できます。
      </p>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {looks.map((look) => (
          <LookCard key={look.id} look={look} />
        ))}
      </div>
    </div>
  );
}
