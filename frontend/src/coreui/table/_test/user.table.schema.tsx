import { TableSchema } from "@coreui/table/index";
import { Actions } from "./actions";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

export const userTableSchema: TableSchema<User> = {
  columns: [
    { key: "id", label: "ID", sortable: true, sortType: "number" },
    { key: "name", label: "Nome", sortable: true, sortType: "string" },
    { key: "email", label: "Email", sortable: true, sortType: "string" },
    { key: "role", label: "Perfil", sortable: true, sortType: "string" },
    { key: "monthlyIncome", label: "Renda", sortable: true, sortType: "number" },
    { key: "age", label: "Idade", sortable: true, sortType: "number" },
    { key: "city", label: "Cidade", sortable: true, sortType: "string" },
    { key: "status", label: "Status", sortable: true, sortType: "string" },
    { key: "department", label: "Departamento", sortable: true, sortType: "string" },
    { key: "createdAt", label: "Criado em", sortable: true, sortType: "string" },
    { key: "createdAt1", label: "Criado em", sortable: true, sortType: "string" },
    { key: "createdAt2", label: "Criado em", sortable: true, sortType: "string" },
    { key: "createdAt3", label: "Criado em", sortable: true, sortType: "string" },
  ],

  filters: [
    {
      key: "role",
      label: "Perfil",
      type: "select",
      options: [
        { label: "Admin", value: "Admin" },
        { label: "User", value: "User" },
      ],
    },
  ],

  actions: (user) => (
    <div className="flex justify-end gap-1">
      <Actions />
    </div>
  ),
};
