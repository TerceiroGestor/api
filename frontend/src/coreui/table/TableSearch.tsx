type TableSearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export function TableSearch({ value, onChange, placeholder = "Buscar..." }: TableSearchProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="h-9 w-full max-w-xs rounded-md border border-gray-300 px-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
    />
  );
}
