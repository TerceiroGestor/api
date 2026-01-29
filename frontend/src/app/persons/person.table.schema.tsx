import { TableSchema } from "@coreui/table";
import { Person } from "./types";

export const personTableSchema: TableSchema<Person> = {
  columns: [
    { key: "name", label: "Nome" },
    { key: "type", label: "Tipo" },
    { key: "birth_date", label: "Nascimentos" },
    {
      key: "active",
      label: "Status",
      render: (row) => (row.active ? "Ativo" : "Inativo"),
    },
    { key: "created_at", label: "Criado em" },
  ],
};
