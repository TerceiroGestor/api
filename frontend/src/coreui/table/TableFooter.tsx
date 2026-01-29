type TableFooterProps = {
  children: React.ReactNode;
};

export function TableFooter({ children }: TableFooterProps) {
  return <tfoot className="sticky bottom-0 z-10 border-t bg-gray-50 text-sm">{children}</tfoot>;
}
