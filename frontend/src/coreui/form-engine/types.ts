import { ReactNode } from "react";

/* ======================================================
 * FIELD TYPES
 * ====================================================== */

export type FieldType =
  | "text"
  | "number"
  | "money"
  | "cpf"
  | "boolean"
  | "select"
  | "multiselect"
  | "richtext"
  | "date"
  | "image";

/* ======================================================
 * BASE FIELD
 * ====================================================== */

export interface BaseField<T = any> {
  /** Nome da propriedade no objeto final */
  name: keyof T & string;

  /** Label exibido no formulário */
  label: string;

  /** Tipo do campo */
  type: FieldType;

  /** Campo desabilitado */
  disabled?: boolean;

  /** Valor padrão (usado quando não há initialValues) */
  defaultValue?: any;

  /** Texto auxiliar (hint, help, description) */
  helperText?: string;
}

/* ======================================================
 * SIMPLE INPUTS
 * ====================================================== */

export interface TextField<T = any> extends BaseField<T> {
  type: "text" | "number" | "money" | "cpf";
  placeholder?: string;
}

export interface ImageField<T = any> extends BaseField<T> {
  type: "image";
}

/* ======================================================
 * DATE
 * ====================================================== */

export interface DateField<T = any> extends BaseField<T> {
  type: "date";
}

/* ======================================================
 * BOOLEAN
 * ====================================================== */

export interface BooleanField<T = any> extends BaseField<T> {
  type: "boolean";
  persistAs?: "boolean" | "number";
}

/* ======================================================
 * SELECT / MULTISELECT
 * ====================================================== */

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectField<T = any> extends BaseField<T> {
  type: "select" | "multiselect";
  options: SelectOption[];
}

/* ======================================================
 * RICHTEXT
 * ====================================================== */

export interface RichTextField<T = any> extends BaseField<T> {
  type: "richtext";
}

/* ======================================================
 * FORM FIELD UNION (CORE)
 * ====================================================== */

export type FormField<T = any> =
  | TextField<T>
  | ImageField<T>
  | BooleanField<T>
  | SelectField<T>
  | RichTextField<T>
  | DateField<T>;

/* ======================================================
 * FORM STEPS
 * ====================================================== */

export interface FormStep {
  title: string;
  fields: string[];
  description?: ReactNode;
}

/* ======================================================
 * FORM ENGINE PROPS
 * ====================================================== */

export type FormAction = {
  label?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

export type FormActions = {
  submit?: FormAction;
  cancel?: FormAction;
};

export interface FormEngineProps<T = any> {
  id?: string;
  fields: FormField<T>[];
  steps?: FormStep[];
  initialValues?: Partial<T>;
  onSubmit: (values: T) => void;
  renderFooter?: ReactNode;
  disabled?: boolean;
  actions?: FormActions;
}
