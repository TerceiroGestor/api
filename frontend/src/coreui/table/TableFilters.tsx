type FilterOption = {
  label: string;
  value: any;
};

type TableFilterUIProps = {
  label: string;
  value: any;
  onChange: (value: any) => void;
  options?: FilterOption[];
};

export function TableFilterSelect({ label, value, onChange, options = [] }: TableFilterUIProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-gray-600">{label}</label>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value || undefined)}
        className="h-9 rounded-md border border-gray-300 px-2 text-sm"
      >
        <option value="">Todos</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
