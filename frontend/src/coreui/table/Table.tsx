import { tableStyle } from "./table.style";

type TableProps = {
  children: React.ReactNode;
  maxHeight?: number | string;
};

export function Table({
  children,
  maxHeight = "50vh",
}: {
  children: React.ReactNode;
  maxHeight?: number | string;
}) {
  return (
    <div className={tableStyle.container}>
      <div className={tableStyle.scroll} style={{ maxHeight }}>
        {/* 👇 ESTE é o limite visual da tabela */}
        <div className="relative min-w-full">
          <table className={tableStyle.table}>{children}</table>
        </div>
      </div>
    </div>
  );
}
