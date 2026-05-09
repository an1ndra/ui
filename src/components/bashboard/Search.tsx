import React from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

export default function Search() {
  const data = React.useMemo(
    () => [
      { id: 1, name: "John Doe", age: 28, role: "Developer" },
      { id: 2, name: "Jane Smith", age: 34, role: "Designer" },
      { id: 3, name: "Mike Johnson", age: 41, role: "Manager" },
      { id: 4, name: "Sara Lee", age: 25, role: "Developer" },
    ],
    [],
  );

  const columns = React.useMemo(
    () => [
      {
        accessorKey: "id",
        header: "ID",
      },
      {
        accessorKey: "title",
        header: "Title",
      },
      {
        accessorKey: "pr-link",
        header: "PR Link",
      },
      {
        accessorKey: "author",
        header: "Author",
      },
      {
        accessorKey: "createdAt",
        header: "Created At",
      },
      {
        accessorKey: "respondedAt",
        header: "Responded At",
      },
      {
        accessorKey: "respondedByHumanAt",
        header: "Responded By Human At",
      },
      {
        accessorKey: "tag",
        header: "Tag",
      },
      {
        accessorKey: "authorProfileCreatedAt",
        header: "Author Profile Created At",
      },
      { accessorKey: "noAiPr", header: "No AI PR" },
      { accessorKey: "vaulnerability", header: "Vaulnerability" },
    ],
    [],
  );

  const [sorting, setSorting] = React.useState([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>TanStack Table Demo</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
        }}
      >
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  style={{
                    border: "1px solid #ddd",
                    padding: "10px",
                    cursor: "pointer",
                    background: "#f4f4f4",
                  }}
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}

                  {{
                    asc: " 🔼",
                    desc: " 🔽",
                  }[header.column.getIsSorted()] ?? null}
                </th>
              ))}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  style={{
                    border: "1px solid #ddd",
                    padding: "10px",
                  }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
