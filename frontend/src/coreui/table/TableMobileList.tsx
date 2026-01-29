import { TableSchema } from "./types";

type TableMobileListProps<T> = {
  data: T[];
  schema: TableSchema<T>;
};

export function TableMobileList<T>({ data, schema }: TableMobileListProps<T>) {
  return (
    <div className="space-y-3">
      {data.map((row, index) => (
        <div key={index} className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="space-y-2">
            {schema.columns.map((col) => (
              <div key={String(col.key)} className="flex justify-between gap-2">
                <span className="text-xs text-gray-500">{col.label}</span>
                <span className="text-right text-sm text-gray-800">
                  {col.render ? col.render(row) : String((row as any)[col.key])}
                </span>
              </div>
            ))}
          </div>

          {schema.actions && (
            <div className="mt-3 flex justify-end gap-2">{schema.actions(row)}</div>
          )}
        </div>
      ))}
    </div>
  );
}
