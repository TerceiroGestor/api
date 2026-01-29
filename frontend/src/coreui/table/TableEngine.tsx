import { useMemo, useState } from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableEmpty,
  TableToolbar,
  TableFilterSelect,
  TableSortLabel,
} from "@/coreui/table";

import { TableSchema, SortState } from "./types";
import { applyFilters } from "./processors/filter";
import { applySort } from "./processors/sort";
import { TableMobileList } from "./TableMobileList";

type TableEngineProps<T> = {
  data: T[];
  schema: TableSchema<T>;
};

export function TableEngine<T>({ data, schema }: TableEngineProps<T>) {
  /* ===============================
     FILTER STATE
  =============================== */
  const [filters, setFilters] = useState<Record<string, any>>({});

  /* ===============================
     SORT STATE (SIMPLES)
  =============================== */
  const [sort, setSort] = useState<SortState | null>(schema.defaultSort ?? null);

  /* ===============================
     DATA PIPELINE
  =============================== */
  const processedData = useMemo(() => {
    let result = data;

    if (schema.filters?.length) {
      result = applyFilters(result, filters);
    }

    if (sort) {
      const column = schema.columns.find((c) => String(c.key) === sort.key);

      result = applySort(result, sort.key, sort.direction, column?.sortType);
    }

    return result;
  }, [data, filters, sort, schema]);

  /* ===============================
     TOOLBAR
  =============================== */
  const toolbar = (schema.search || schema.filters?.length) && (
    <TableToolbar
      left={schema.search}
      right={schema.filters?.map((filter) => (
        <TableFilterSelect
          key={String(filter.key)}
          label={filter.label}
          value={filters[filter.key as string]}
          options={filter.options}
          onChange={(value) =>
            setFilters((prev) => ({
              ...prev,
              [filter.key]: value,
            }))
          }
        />
      ))}
    />
  );

  /* ===============================
     EMPTY STATE
  =============================== */
  if (processedData.length === 0) {
    return (
      <>
        {toolbar}
        <TableEmpty message={schema.emptyMessage} />
      </>
    );
  }

  /* ===============================
     RENDER
  =============================== */
  return (
    <>
      {toolbar}
      <div className="hidden md:block">
        <Table maxHeight="50vh">
          <TableHead>
            <TableRow variant="head">
              {schema.columns.map((col) => {
                const isActive = sort?.key === String(col.key);
                return (
                  <TableCell
                    key={String(col.key)}
                    header
                    align={col.align}
                    size="lg"
                    className="px-5 py-3 text-xs font-medium text-gray-500"
                  >
                    {col.sortable ? (
                      <button
                        onClick={() =>
                          setSort((prev) => {
                            if (!prev || prev.key !== col.key) {
                              return {
                                key: String(col.key),
                                direction: "asc",
                              };
                            }

                            if (prev.direction === "asc") {
                              return {
                                key: String(col.key),
                                direction: "desc",
                              };
                            }

                            return null;
                          })
                        }
                        className="flex items-center gap-1 hover:text-blue-800"
                      >
                        <TableSortLabel
                          label={col.label}
                          active={isActive}
                          direction={sort?.direction}
                        />
                      </button>
                    ) : (
                      col.label
                    )}
                  </TableCell>
                );
              })}

              {schema.actions && (
                <TableCell header align="center" className="px-4 py-3" stickyRight>
                  <span className="font-medium text-gray-800"> Ações</span>
                </TableCell>
              )}
            </TableRow>
          </TableHead>

          <tbody className="divide-y divide-gray-100">
            {processedData.map((row, index) => (
              <TableRow key={index}>
                {schema.columns.map((col) => (
                  <TableCell key={String(col.key)} align={col.align}>
                    {col.render ? col.render(row) : String((row as any)[col.key])}
                  </TableCell>
                ))}

                {schema.actions && (
                  <TableCell align="right" stickyRight>
                    {schema.actions(row)}
                  </TableCell>
                )}
              </TableRow>
            ))}
          </tbody>
        </Table>
      </div>
      <div className="block md:hidden">
        <TableMobileList data={processedData} schema={schema} />
      </div>
    </>
  );
}
