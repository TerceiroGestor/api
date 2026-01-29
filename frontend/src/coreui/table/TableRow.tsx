import { tableStyle } from "./table.style";
type TableRowProps = {
  children: React.ReactNode;
  variant?: "head" | "body";
};

export function TableRow({ children, variant }: { children: React.ReactNode; variant?: "head" }) {
  return <tr className={variant === "head" ? undefined : tableStyle.row}>{children}</tr>;
}
