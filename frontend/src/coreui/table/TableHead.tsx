import { tableStyle } from "./table.style";

export function TableHead({ children }: { children: React.ReactNode }) {
  return <thead className={tableStyle.head}>{children}</thead>;
}
