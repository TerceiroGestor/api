import { SortDirection } from "./types";

type TableSortLabelProps = {
  label: string;
  active?: boolean;
  direction?: SortDirection;

  /** Posição no multi-sort (0,1,2...) */
  index?: number;
};

export function TableSortLabel({ label, active, direction, index }: TableSortLabelProps) {
  return (
    <span className="inline-flex items-center gap-1">
      <span>{label}</span>

      {active && (
        <>
          <span className="text-xs">{direction === "asc" ? "▲" : "▼"}</span>

          {typeof index === "number" && index > 0 && (
            <span className="text-[10px] text-gray-500">{index + 1}</span>
          )}
        </>
      )}
    </span>
  );
}
