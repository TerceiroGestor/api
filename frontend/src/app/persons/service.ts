import { Person } from "./types";

const api = process.env.NEXT_PUBLIC_API_URL;

if (!api) {
  throw new Error("NEXT_PUBLIC_API_URL não definida");
}

export async function list(): Promise<Person[]> {
  const res = await fetch(`${api}/person`, { cache: "no-store" });
  if (!res.ok) throw new Error("Erro ao buscar pessoas");
  return res.json();
}

export async function create(data: Partial<Person>) {
  const res = await fetch(`${api}/person`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Erro ao criar pessoa");
  return res.json();
}

export async function update(id: string, data: Partial<Person>) {
  const res = await fetch(`${api}/person/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Erro ao atualizar pessoa");
  return res.json();
}

export async function destroy(id: string) {
  const res = await fetch(`${api}/person/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Erro ao excluir pessoa");
}
