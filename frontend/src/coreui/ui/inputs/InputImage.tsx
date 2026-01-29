"use client";

import { useRef } from "react";

type Props = {
  value?: string;
  onChange: (file: File) => void;
  onRemove?: () => void;
};

export function InputImage({ value, onChange, onRemove }: Props) {
  const ref = useRef<HTMLInputElement>(null);

  return (
    <div className="flex items-center gap-4">
      <div className="bg-muted flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border">
        {value ? (
          <img src={value} className="h-full w-full object-cover" />
        ) : (
          <span className="text-muted-foreground text-xs">Foto</span>
        )}
      </div>

      <input
        ref={ref}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          if (e.target.files?.[0]) {
            onChange(e.target.files[0]);
          }
        }}
      />

      <div className="flex flex-col gap-2">
        <button className="text-sm underline" onClick={() => ref.current?.click()}>
          Selecionar
        </button>

        {value && onRemove && (
          <button className="text-sm text-red-500" onClick={onRemove}>
            Remover
          </button>
        )}
      </div>
    </div>
  );
}
