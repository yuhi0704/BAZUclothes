import Link from "next/link";
import type { LookWithItems } from "@/lib/types";
import { yen } from "@/lib/format";

export function LookCard({ look }: { look: LookWithItems }) {
  return (
    <Link href={`/look/${look.id}`} className="group block">
      <div className="grid grid-cols-3 gap-1 border border-line p-1">
        {look.items.slice(0, 3).map((p) => (
          <div
            key={p.id}
            className="aspect-square"
            style={{ backgroundColor: p.swatch }}
          />
        ))}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm tracking-tight">{look.title}</div>
          <div className="mt-1 truncate text-xs text-muted">
            @{look.sellerHandle} · {look.items.length}点セット
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className="text-sm tabular-nums">{yen(look.total)}</div>
          <div className="text-xs text-muted">丸ごと</div>
        </div>
      </div>
    </Link>
  );
}
