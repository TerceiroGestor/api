"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/coreui/ui/button";
import { AlertToast } from "@/coreui/ui/alert/AlertToast";
import { ArrowLeft, Edit } from "lucide-react";

import { Tabs } from "@/coreui/ui/tabs/Tabs";
import { Person } from "../types";
import * as PersonService from "../service";
import { PersonModal } from "../modal";

export default function PersonDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [person, setPerson] = useState<Person | null>(null);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [alert, setAlert] = useState<any>(null);
  const [tab, setTab] = useState("general");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const list = await PersonService.list();
        const found = list.find((p) => p.id === id);
        if (active) setPerson(found ?? null);
      } finally {
        if (active) setLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <div className="p-6">Carregando...</div>;
  }

  if (!person) {
    return (
      <div className="space-y-4 p-6">
        <p>Pessoa não encontrada.</p>
        <Button
          label="Voltar"
          icon={<ArrowLeft />}
          action={{ type: "callback", onClick: () => router.back() }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      {/* HEADER */}
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            icon={<ArrowLeft />}
            action={{ type: "callback", onClick: () => router.back() }}
          />
          <h1 className="text-2xl font-semibold">{person.name}</h1>
        </div>

        <Button
          label="Editar"
          icon={<Edit />}
          action={{
            type: "callback",
            onClick: () => setOpen(true),
          }}
        />
      </header>

      {/* TABS */}
      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "general", label: "Geral" },
          { id: "documents", label: "Documentos" },
          { id: "status", label: "Status" },
        ]}
      />

      {/* TAB CONTENT */}
      {tab === "general" && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InfoCard label="Nome" value={person.name} />
          <InfoCard label="Tipo" value={person.type} />
          <InfoCard label="Data de nascimento" value={person.birth_date} />
          <InfoCard label="Criado em" value={person.created_at} />
        </section>
      )}

      {tab === "documents" && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InfoCard label="Documento" value={person.document} />
          <InfoCard label="CPF" value={person.cpf} />
        </section>
      )}

      {tab === "status" && (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InfoCard label="Status" value={person.active ? "Ativo" : "Inativo"} />
          <InfoCard label="Atualizado em" value={person.updated_at} />
        </section>
      )}

      {/* MODAL EDIT */}
      <PersonModal
        open={open}
        data={person}
        onClose={() => setOpen(false)}
        onSuccess={() => {
          setAlert({
            variant: "success",
            title: "Atualizado",
            message: "Pessoa atualizada com sucesso.",
          });
          setOpen(false);
        }}
      />

      {/* ALERT */}
      {alert && (
        <div className="fixed right-6 bottom-6 z-[9999]">
          <AlertToast {...alert} onClose={() => setAlert(null)} />
        </div>
      )}
    </div>
  );
}

/* ===============================
   LOCAL COMPONENT
=============================== */

function InfoCard({ label, value }: { label: string; value?: string | null }) {
  return (
    <div className="rounded border p-4">
      <div className="text-muted-foreground text-xs">{label}</div>
      <div className="text-sm font-medium">{value || "-"}</div>
    </div>
  );
}
