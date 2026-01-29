type TableEmptyProps = {
  message?: string
}

export function TableEmpty({
  message = "Nenhum registro encontrado.",
}: TableEmptyProps) {
  return (
    <div className="py-10 text-center text-sm text-gray-500">
      {message}
    </div>
  )
}
