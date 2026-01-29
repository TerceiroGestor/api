import { tableStyle } from "./table.style";
export function TableBody({ children }: { children: React.ReactNode }) {
  return <tbody className={tableStyle.body}>{children}</tbody>;
}
