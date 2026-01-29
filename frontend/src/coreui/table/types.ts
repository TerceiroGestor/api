import React from "react";

export type TableColumn<T> = {
  key: keyof T | string;
  label: string;

  align?: "left" | "center" | "right";
  width?: string;

  sortable?: boolean;
  sortType?: SortType;

  render?: (row: T) => React.ReactNode;
};

export type TableActions<T> = {
  row?: (props: { row: T }) => React.ReactNode;
  toolbar?: () => React.ReactNode;
  bulk?: (rows: T[]) => React.ReactNode;
};

export type TableFilterType = "select" | "boolean";

export type TableFilter<T> = {
  key: keyof T;
  label: string;
  type: TableFilterType;

  options?: {
    label: string;
    value: any;
  }[];
};

export type SortDirection = "asc" | "desc";
export type SortType = "string" | "number" | "date";
export type SortState = {
  key: string;
  direction: SortDirection;
};

export type TableSchema<T> = {
  columns: TableColumn<T>[];

  actions?: TableActions<T>;

  search?: React.ReactNode;

  defaultSort?: SortState;
  sortable?: boolean;

  filters?: TableFilter<T>[];

  emptyMessage?: string;
};
