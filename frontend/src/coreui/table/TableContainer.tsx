type TableContainerProps = {
  children: React.ReactNode;
};

export function TableContainer({ children }: { children: React.ReactNode }) {
  return <div className="mt-5 max-w-full rounded-xl border border-gray-200 p-2">{children}</div>;
}
