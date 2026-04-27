type SpecItem = {
  label: string;
  value: string;
};

type SpecTableProps = {
  items: readonly SpecItem[];
};

export function SpecTable({ items }: SpecTableProps) {
  return (
    <div className="overflow-hidden rounded-[28px] border border-border/80 bg-surface shadow-[0_18px_48px_-28px_rgba(18,48,71,0.24)]">
      <table className="min-w-full divide-y divide-border/80">
        <tbody className="divide-y divide-border/80">
          {items.map((item) => (
            <tr key={item.label} className="align-top">
              <th className="w-full bg-surface-alt/60 px-6 py-4 text-left text-sm font-semibold text-foreground sm:w-1/3">
                {item.label}
              </th>
              <td className="px-6 py-4 text-sm leading-7 text-muted sm:text-base">{item.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
