import { SortDirection, SortType } from "../types";

export function applySort<T>(
  data: T[],
  key: string,
  direction: SortDirection,
  type: SortType = "string"
) {
  return [...data].sort((a: any, b: any) => {
    let aValue = a[key];
    let bValue = b[key];

    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return 1;
    if (bValue == null) return -1;

    switch (type) {
      case "number":
        aValue = Number(aValue);
        bValue = Number(bValue);
        break;
      case "date":
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
        break;
      default:
        aValue = String(aValue).toLowerCase();
        bValue = String(bValue).toLowerCase();
    }

    if (aValue === bValue) return 0;

    const result = aValue > bValue ? 1 : -1;
    return direction === "asc" ? result : -result;
  });
}
