import React from 'react'

export default function DataTable<T>({
  columns,
  data,
}: {
  columns: { key: string; header: string; render?: (row: T) => React.ReactNode }[]
  data: T[]
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="text-sm text-slate-500 text-left">
            {columns.map(c => (
              <th key={c.key} className="px-3 py-2 border-b">{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="px-3 py-6 text-center text-slate-500">No results</td>
            </tr>
          )}
          {data.map((row, idx) => (
            <tr key={idx} className="align-top odd:bg-white even:bg-slate-50">
              {columns.map(c => (
                <td key={c.key} className="px-3 py-3 align-top border-b">
                  {c.render ? c.render(row) : // @ts-ignore
                    // default: show property
                    (row as any)[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
