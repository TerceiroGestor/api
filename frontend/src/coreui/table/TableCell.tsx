import { tableStyle } from "./table.style";

type TableCellSize = "sm" | "md" | "lg";

type TableCellProps = {
  children: React.ReactNode;
  align?: "left" | "center" | "right";
  header?: boolean;
  width?: number | string;
  className?: string;
  size?: TableCellSize;
  stickyRight?: boolean;
};

export function TableCell({
  children,
  header,
  align = "left",
  stickyRight,
  className,
}: TableCellProps) {
  const Tag = header ? "th" : "td";

  return (
    <Tag
      className={[
        header ? tableStyle.headCell : tableStyle.cell,
        align === "right" && "text-right",
        align === "center" && "text-center",
        stickyRight && tableStyle.stickyRight,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
