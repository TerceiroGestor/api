"use client";

import { useMemo, useState } from "react";
import { TableEngine } from "@coreui/table/index";
import { TableToolbar, TableSearch } from "@/coreui/table";
import { userTableSchema } from "./user.table.schema";
import { TableContainer } from "../TableContainer";

const users = [
  {
    id: "1",
    name: "Alice Santos",
    email: "alice.santos@email.com",
    role: "Admin",
    monthlyIncome: 8500,
    age: 34,
    city: "São Paulo",
    status: "Active",
    department: "Finance",
    createdAt: "2024-01-15",
    createdAt1: "2024-01-15",
    createdAt2: "2024-01-15",
    createdAt3: "2024-01-15",
  },
  {
    id: "2",
    name: "Aline Santos",
    email: "aline.santos@email.com",
    role: "User",
    monthlyIncome: 3200,
    age: 28,
    city: "São Paulo",
    status: "Active",
    department: "Support",
    createdAt: "2024-02-10",
  },
  {
    id: "3",
    name: "Amanda da Silva",
    email: "amanda.silva@email.com",
    role: "User",
    monthlyIncome: 4100,
    age: 26,
    city: "Campinas",
    status: "Active",
    department: "HR",
    createdAt: "2024-03-02",
  },
  {
    id: "4",
    name: "Amada da Costa",
    email: "amada.costa@email.com",
    role: "User",
    monthlyIncome: 3900,
    age: 27,
    city: "Campinas",
    status: "Pending",
    department: "HR",
    createdAt: "2024-03-05",
  },
  {
    id: "5",
    name: "Eduardo Lima",
    email: "eduardo.lima@email.com",
    role: "Admin",
    monthlyIncome: 12000,
    age: 41,
    city: "Ribeirão Preto",
    status: "Active",
    department: "Management",
    createdAt: "2023-11-20",
  },
  {
    id: "6",
    name: "Fernanda Rocha",
    email: "fernanda.rocha@email.com",
    role: "User",
    monthlyIncome: 2800,
    age: 24,
    city: "Ribeirão Preto",
    status: "Inactive",
    department: "Support",
    createdAt: "2023-10-18",
  },
  {
    id: "7",
    name: "Gabriel Alves",
    email: "gabriel.alves@email.com",
    role: "User",
    monthlyIncome: 4600,
    age: 30,
    city: "Franca",
    status: "Active",
    department: "IT",
    createdAt: "2024-01-08",
  },
  {
    id: "8",
    name: "Gabriela Alves",
    email: "gabriela.alves@email.com",
    role: "User",
    monthlyIncome: 4500,
    age: 29,
    city: "Franca",
    status: "Active",
    department: "IT",
    createdAt: "2024-01-12",
  },
  {
    id: "9",
    name: "Marcos Teixeira",
    email: "marcos.teixeira@email.com",
    role: "User",
    monthlyIncome: 5200,
    age: 36,
    city: "São Carlos",
    status: "Pending",
    department: "Engineering",
    createdAt: "2024-02-22",
  },
  {
    id: "10",
    name: "Marco Teixeira",
    email: "marco.teixeira@email.com",
    role: "User",
    monthlyIncome: 5000,
    age: 35,
    city: "São Carlos",
    status: "Active",
    department: "Engineering",
    createdAt: "2024-02-20",
  },
  {
    id: "11",
    name: "Patrícia Pacheco",
    email: "patricia.pacheco@email.com",
    role: "User",
    monthlyIncome: 6100,
    age: 38,
    city: "Araraquara",
    status: "Active",
    department: "Marketing",
    createdAt: "2023-12-05",
  },
  {
    id: "12",
    name: "Patricia Pacheco Silva",
    email: "patricia.silva@email.com",
    role: "Admin",
    monthlyIncome: 9800,
    age: 39,
    city: "Araraquara",
    status: "Active",
    department: "Marketing",
    createdAt: "2023-12-01",
  },
];

export default function TablePlayground() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search) return users;
    return users.filter((user) =>
      Object.values(user).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  return (
    <div className="max-w-full">
      <TableContainer>
        <TableEngine
          data={filtered}
          schema={{
            ...userTableSchema,
            search: <TableSearch value={search} onChange={setSearch} />,
          }}
        />
      </TableContainer>
    </div>
  );
}
