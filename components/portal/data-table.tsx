"use client";

import Link from "next/link";
import { ReactNode, useMemo, useState } from "react";

export type TableColumn<Row extends object> = {
  key: Extract<keyof Row, string>;
  label: string;
};

type DataTableProps<Row extends object> = {
  columns: TableColumn<Row>[];
  rows: Row[];
  searchPlaceholder?: string;
  action?: ReactNode;
  rowHref?:
    | { href: string }
    | { prefix: string; key: Extract<keyof Row, string>; suffix?: string };
};

export function DataTable<Row extends object>({
  columns,
  rows,
  searchPlaceholder = "Search",
  action,
  rowHref,
}: DataTableProps<Row>) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filterKey, setFilterKey] = useState<string>(String(columns[0]?.key ?? ""));
  const [filterValue, setFilterValue] = useState("");
  const [openRowId, setOpenRowId] = useState<string | null>(null);
  const activeColumn = columns.find((column) => String(column.key) === filterKey);
  const filterValues = activeColumn
    ? [...new Set(rows.map((row) => String(row[activeColumn.key])))]
    : [];
  const filteredRows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) =>
      (!needle ||
        columns.some((column) =>
          String(row[column.key]).toLowerCase().includes(needle),
        )) &&
      (!filterValue || (activeColumn && String(row[activeColumn.key]) === filterValue)),
    );
  }, [activeColumn, columns, filterValue, query, rows]);

  function toggleRow(id: string) {
    setSelected((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  }

  function getRowHref(row: Row) {
    if (!rowHref) return undefined;
    return "href" in rowHref
      ? rowHref.href
      : `${rowHref.prefix}${encodeURIComponent(String(row[rowHref.key]))}${rowHref.suffix ?? ""}`;
  }

  return (
    <section className="panel table-panel">
      <div className="table-controls">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
          />
        </label>
        <button
          className="button button-quiet table-filter-button"
          type="button"
          onClick={() => setFiltersOpen((open) => !open)}
          aria-expanded={filtersOpen}
        >
          ☷ Filters
        </button>
        {action && <div className="table-header-action">{action}</div>}
        <span className="result-count">{filteredRows.length} results</span>
      </div>
      {filtersOpen && (
        <div className="table-filter-panel">
          <label>
            Filter by
            <select
              value={filterKey}
              onChange={(event) => {
                setFilterKey(event.target.value);
                setFilterValue("");
              }}
            >
              {columns.map((column) => <option key={column.key} value={column.key}>{column.label}</option>)}
            </select>
          </label>
          <label>
            Value
            <select value={filterValue} onChange={(event) => setFilterValue(event.target.value)}>
              <option value="">All values</option>
              {filterValues.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <button
            className="text-button"
            type="button"
            onClick={() => {
              setFilterValue("");
              setQuery("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th><span className="sr-only">Select</span></th>
              {columns.map((column) => <th key={column.key}>{column.label}</th>)}
              <th><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, index) => {
              const id = String(
                "id" in row
                  ? row.id
                  : `${String(row[columns[0]?.key] ?? "row")}-${index}`,
              );
              const detailsHref = getRowHref(row);
              return (
                <tr key={id}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(id)}
                      onChange={() => toggleRow(id)}
                      aria-label={`Select row ${index + 1}`}
                    />
                  </td>
                  {columns.map((column, columnIndex) => (
                    <td key={column.key}>
                      {columnIndex === 0 && detailsHref ? (
                        <Link
                          className="table-primary-link"
                          href={detailsHref}
                        >
                          {String(row[column.key])}
                        </Link>
                      ) : (
                        <span className={column.key === "status" ? "status-pill success" : undefined}>
                          {String(row[column.key])}
                        </span>
                      )}
                    </td>
                  ))}
                  <td>
                    <button
                      className="row-action"
                      type="button"
                      aria-label={`More actions for row ${index + 1}`}
                      onClick={() => setOpenRowId((current) => current === id ? null : id)}
                      aria-expanded={openRowId === id}
                    >
                      ⋯
                    </button>
                    {openRowId === id && (
                      <div className="row-action-menu" role="dialog" aria-label="Record details">
                        <b>{String(row[columns[0]?.key] ?? "Record")}</b>
                        {columns.slice(1).map((column) => (
                          <span key={column.key}>
                            <small>{column.label}</small>
                            {String(row[column.key])}
                          </span>
                        ))}
                        {detailsHref && (
                          <Link
                            href={detailsHref}
                            onClick={() => setOpenRowId(null)}
                          >
                            Open record →
                          </Link>
                        )}
                        <button type="button" onClick={() => setOpenRowId(null)}>Close</button>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
            {filteredRows.length === 0 && (
              <tr><td className="empty-table" colSpan={columns.length + 2}>No matching records found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>{selected.length ? `${selected.length} selected` : `Showing ${filteredRows.length} records`}</span>
        <div>
          <button type="button" disabled>Previous</button>
          <button type="button" disabled aria-current="page">1</button>
          <button type="button" disabled>Next</button>
        </div>
      </div>
    </section>
  );
}
