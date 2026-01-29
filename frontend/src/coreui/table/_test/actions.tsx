"use client";
import { useState } from "react";
import { AlertToast } from "@/coreui/ui/alert/AlertToast";
import { Button, DeleteButton } from "@/coreui/ui/button";
import { Edit, Trash } from "lucide-react";

export function Actions() {
  function fakePromise(delay = 1000) {
    return new Promise<void>((resolve) => {
      setTimeout(resolve, delay);
    });
  }

  const [alert, setAlert] = useState<{
    variant: "success" | "error";
    title: string;
    message: string;
  } | null>(null);

  return (
    <>
      {/* ALERT */}
      {alert && (
        <div className="fixed right-6 bottom-6 z-[9999]">
          <AlertToast
            variant={alert.variant}
            title={alert.title}
            message={alert.message}
            onClose={() => setAlert(null)}
          />
        </div>
      )}
      <Button
        icon={<Edit size={16} />}
        variant="ghost"
        size="sm"
        action={{
          type: "callback",
          onClick: () => {
            setAlert({
              variant: "success",
              title: "Edição",
              message: "Edição com sucesso.",
            });
          },
        }}
      />

      <DeleteButton
        onDelete={() => fakePromise(1500)}
        onDeleted={() => {
          setAlert({
            variant: "success",
            title: "Excluir",
            message: "Exclusão com sucesso.",
          });
        }}
        onError={() =>
          setAlert({
            variant: "error",
            title: "Erro",
            message: "Não foi possível excluir a tarefa.",
          })
        }
      />
    </>
  );
}
