export function applyFilters<T>(data: T[], filters: Record<string, any>) {
  return data.filter((row) => {
    return Object.entries(filters).every(([key, value]) => {
      if (value === undefined || value === null || value === "") return true;

      return (row as any)[key] === value;
    });
  });
}
