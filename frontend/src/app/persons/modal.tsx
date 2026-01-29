"use client";

import { Modal } from "@/coreui/ui/modal/Modal";
import { FormEngine } from "@/coreui/form-engine";

import { fields, steps, InitialValues } from "./form";
import { create, update } from "./service";
import { Person } from "./types";

type ModalProps = {
  open: boolean;
  data?: Person | null;
  onClose: () => void;
  onSuccess: (action: "create" | "update") => void;
};

export function PersonModal({ open, data, onClose, onSuccess }: ModalProps) {
  async function handleSubmit(values: any) {
    if (data) {
      await update(data.id, values);
      onSuccess("update");
    } else {
      await create(values);
      onSuccess("create");
    }
    onClose();
  }

  return (
    <Modal size="lg" isOpen={open} onClose={onClose} title={data ? "Editar" : "Criar"}>
      <FormEngine
        fields={fields}
        steps={steps}
        initialValues={data ?? InitialValues}
        onSubmit={handleSubmit}
        actions={{
          cancel: {
            label: "Cancelar",
            onClick: onClose,
          },
          submit: {
            label: "Salvar",
          },
        }}
      />
    </Modal>
  );
}
