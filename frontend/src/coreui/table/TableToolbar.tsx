type TableToolbarProps = {
  left?: React.ReactNode;
  right?: React.ReactNode;
};

export function TableToolbar({ left, right }: TableToolbarProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pb-2">
      <div className="flex flex-wrap items-center gap-3">{left}</div>
      <div className="flex flex-wrap items-center gap-3">{right}</div>
    </div>
  );
}
