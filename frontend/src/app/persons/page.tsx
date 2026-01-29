"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { TableEngine } from "@coreui/table";
import { TableContainer, TableSearch } from "@/coreui/table";
import { Button } from "@/coreui/ui/button";
import { AlertToast } from "@/coreui/ui/alert/AlertToast";
import { PlusIcon } from "lucide-react";

import { Person } from "./types";
import * as PersonService from "./service";
import { personTableSchema } from "./person.table.schema";
import { PersonActions } from "./actions";
import { PersonModal } from "./modal";
import { ConfirmDialog } from "@/coreui/ui/dialog/ConfirmDialog";

export default function PersonListPage() {
  const router = useRouter();

  const [data, setData] = useState<Person[]>([]);
  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Person | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Person | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [alert, setAlert] = useState<any>(null);

  const reload = useCallback(async () => {
    const result = await PersonService.list();
    setData(result);
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const filtered = useMemo(() => {
    if (!search) return data;
    return data.filter((p) =>
      Object.values(p).some((v) => String(v).toLowerCase().includes(search.toLowerCase()))
    );
  }, [data, search]);

  const schema = useMemo(() => {
    return {
      ...personTableSchema,
      search: <TableSearch value={search} onChange={setSearch} placeholder="Buscar pessoa..." />,
      actions: {
        row: ({ row }: { row: Person }) => (
          <PersonActions
            row={row}
            onView={(p) => router.push(`/persons/${p.id}`)}
            onEdit={(p) => {
              setSelected(p);
              setOpen(true);
            }}
            onRequestDelete={(p) => setDeleteTarget(p)}
          />
        ),
      },
    };
  }, [search, router]);

  async function confirmDelete() {
    if (!deleteTarget) return;

    setDeleting(true);
    try {
      await PersonService.destroy(deleteTarget.id);
      await reload();
      setAlert({
        variant: "success",
        title: "Exclusão",
        message: "Pessoa excluída com sucesso.",
      });
    } catch {
      setAlert({
        variant: "error",
        title: "Erro",
        message: "Erro ao excluir pessoa.",
      });
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  }

  return (
    <div className="max-w-full">
      <header className="my-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">Pessoas</h1>

        <Button
          label="Novo"
          icon={<PlusIcon />}
          action={{
            type: "callback",
            onClick: () => {
              setSelected(null);
              setOpen(true);
            },
          }}
        />
      </header>

      <TableContainer>
        <TableEngine data={filtered} schema={schema} />
      </TableContainer>

      <PersonModal
        open={open}
        data={selected}
        onClose={() => setOpen(false)}
        onSuccess={(action) => {
          reload();
          setAlert({
            variant: "success",
            title: "Sucesso",
            message:
              action === "create" ? "Pessoa criada com sucesso." : "Pessoa atualizada com sucesso.",
          });
          setOpen(false);
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Excluir pessoa"
        description={`Deseja realmente excluir "${deleteTarget?.name}"?`}
        loading={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />

      {alert && (
        <div className="fixed right-6 bottom-6 z-[9999]">
          <AlertToast {...alert} onClose={() => setAlert(null)} />
        </div>
      )}
    </div>
  );
}
