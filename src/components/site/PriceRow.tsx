import { formatPrice } from "@/lib/site";

/** Menu-card style row: name, dotted leader, price. */
export function PriceRow({ name, price }: { name: string; price: number }) {
  return (
    <li className="flex items-baseline gap-3 py-2.5">
      <span className="min-w-0 text-[1.02rem] text-foreground">{name}</span>
      <span
        aria-hidden="true"
        className="min-w-6 flex-1 translate-y-[-0.3em] border-b-2 border-dotted border-primary/25"
      />
      <span className="shrink-0 font-serif text-lg font-medium tabular-nums text-primary">
        {formatPrice(price)}
      </span>
    </li>
  );
}
