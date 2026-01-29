import { FormField, FormStep } from "@/coreui/form-engine";

export const fields: FormField[] = [
  {
    name: "photo",
    label: "Foto",
    type: "image",
  },
  { name: "name", label: "Nome", placeholder: "Nome", type: "text" },
  { name: "type", label: "Tipo", placeholder: "Tipo", type: "text" },
  { name: "active", label: "Ativo", type: "boolean", persistAs: "number" },
  { name: "document", label: "Descrição", type: "richtext" },
  { name: "cpf", label: "CPF", placeholder: "CPF", type: "cpf" },
  { name: "birth_date", label: "Data", type: "date" },
];

export const steps: FormStep[] = [
  {
    title: "Principal",
    fields: ["photo", "name", "type", "document", "active"],
  },
  {
    title: "Documentos",
    fields: ["cpf", "birth_date"],
  },
];

export const InitialValues = {
  photo: "",
  name: "",
  document: "",
  cpf: "",
  birth_date: "",
  type: "",
  active: true,
};
