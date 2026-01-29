"use client";

import { Person } from "./types";
import { Button } from "@/coreui/ui/button";
import { Edit, Trash, Eye } from "lucide-react";

type Props = {
  row: Person;
  onView: (person: Person) => void;
  onEdit: (person: Person) => void;
  onRequestDelete: (person: Person) => void;
};

export function PersonActions({ row, onView, onEdit, onRequestDelete }: Props) {
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        icon={<Eye size={16} />}
        action={{
          type: "callback",
          onClick: () => onView(row),
        }}
      />

      <Button
        variant="ghost"
        size="sm"
        icon={<Edit size={16} />}
        action={{
          type: "callback",
          onClick: () => onEdit(row),
        }}
      />

      <Button
        variant="ghost"
        size="sm"
        icon={<Trash size={16} />}
        action={{
          type: "callback",
          onClick: () => onRequestDelete(row),
        }}
      />
    </>
  );
}
