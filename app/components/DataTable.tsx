"use client";

import type { ChangeEvent, Key, ReactNode } from "react";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import type { TableCellProps } from "@mui/material";
import { systemThemes } from "../designSystem";

export type DataTableColumn<Row> = {
  key: string;
  header: ReactNode;
  align?: TableCellProps["align"];
  render: (row: Row) => ReactNode;
};

type DataTableProps<Row> = {
  ariaLabel: string;
  columns: DataTableColumn<Row>[];
  emptyMessage?: string;
  getRowId: (row: Row) => Key;
  onPageChange: (page: number) => void;
  onRowClick?: (row: Row) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  page: number;
  recordCountLabel?: (count: number) => ReactNode;
  rows: Row[];
  rowsPerPage: number;
  rowsPerPageOptions?: number[];
};

export default function DataTable<Row>({
  ariaLabel,
  columns,
  emptyMessage = "ไม่พบข้อมูล",
  getRowId,
  onPageChange,
  onRowClick,
  onRowsPerPageChange,
  page,
  recordCountLabel = (count) => `${count} รายการ`,
  rows,
  rowsPerPage,
  rowsPerPageOptions = [10, 25, 50, 100],
}: Readonly<DataTableProps<Row>>) {
  const visibleRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleChangeRowsPerPage = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    onRowsPerPageChange(Number(event.target.value));
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        borderColor: systemThemes.colors.border,
        borderRadius: systemThemes.radius.md,
        bgcolor: "#ffffff",
        boxShadow: systemThemes.shadow.card,
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minHeight: 0,
        overflow: "hidden",
        position: "relative",
        width: "100%",
      }}
    >
      <TableContainer sx={{ flex: 1, width: "100%" }}>
        <Table size="small" aria-label={ariaLabel} sx={{ width: "100%" }}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  align={column.align}
                  key={column.key}
                  sx={{
                    bgcolor: "#d1d5db",
                    color: systemThemes.colors.text.heading,
                    fontSize: 13,
                    fontWeight: 600,
                    py: 1.25,
                  }}
                >
                  {column.header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleRows.map((row) => (
              <TableRow
                hover
                key={getRowId(row)}
                onClick={() => onRowClick?.(row)}
                sx={{
                  cursor: onRowClick ? "pointer" : "default",
                  "&:last-child td": { borderBottom: 0 },
                  "&:hover": { bgcolor: systemThemes.colors.tableHover },
                }}
              >
                {columns.map((column) => (
                  <TableCell
                    align={column.align}
                    key={column.key}
                    sx={{
                      color: systemThemes.colors.text.secondary,
                      fontSize: 13,
                      py: 1.25,
                    }}
                  >
                    {column.render(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))}

            {visibleRows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  sx={{ py: 4, textAlign: "center" }}
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={rows.length}
        page={page}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={rowsPerPageOptions}
        labelRowsPerPage="แสดงแถว"
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} จาก ${count}`}
        onPageChange={(_, nextPage) => onPageChange(nextPage)}
        onRowsPerPageChange={handleChangeRowsPerPage}
        slotProps={{
          select: {
            MenuProps: {
              anchorOrigin: {
                horizontal: "left",
                vertical: "top",
              },
              transformOrigin: {
                horizontal: "left",
                vertical: "bottom",
              },
              slotProps: {
                paper: {
                  sx: {
                    border: `1px solid ${systemThemes.colors.border}`,
                    boxShadow: "0 4px 12px rgba(45, 31, 25, 0.12)",
                  },
                },
              },
            },
          },
        }}
        sx={{
          borderTop: `1px solid ${systemThemes.colors.border}`,
          color: systemThemes.colors.text.secondary,
          flexShrink: 0,
          ".MuiTablePagination-displayedRows": {
            mx: 2,
          },
          ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows": {
            fontSize: 13,
          },
        }}
      />

      <Typography
        sx={{
          bottom: 16,
          color: systemThemes.colors.text.secondary,
          fontSize: 13,
          left: 16,
          position: "absolute",
        }}
      >
        {recordCountLabel(rows.length)}
      </Typography>
    </Paper>
  );
}
