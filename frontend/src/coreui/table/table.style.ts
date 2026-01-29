export const tableStyle = {
  container: `
    relative
    w-full
    rounded-xl
    border border-gray-200
    bg-white
    overflow-hidden
  `,

  scroll: `
    relative
    w-full
    overflow-x-auto
    overflow-y-auto
  `,

  table: `
    min-w-max
    max-w-full 
    border-separate
    border-spacing-0
    text-sm
  `,

  head: `
    sticky
    top-0
    z-20
    bg-white
    border-b border-gray-100
  `,

  body: `
    divide-y
    divide-gray-100
  `,

  row: `
    hover:bg-gray-50
    transition-colors
  `,

  cell: `
    px-4
    py-3
    text-gray-700
    whitespace-nowrap
  `,

  headCell: `
    px-5
    py-3
    text-xs
    font-medium
    text-gray-500
    bg-white
  `,

  stickyRight: `
    sticky
    right-0
    z-10
    bg-white
    border-l
    border-gray-200
  `,
};
