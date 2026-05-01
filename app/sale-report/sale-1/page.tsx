"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Box, Button, Typography } from "@mui/material";
import DataTable from "../../components/DataTable";
import { systemThemes } from "../../designSystem";
import {
  createSaleColumns,
  mockSales,
  type SaleRecord,
  type SaleStatus,
} from "./columns";

export default function SaleOne() {
  const router = useRouter();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sales, setSales] = useState<SaleRecord[]>(mockSales);

  const handleChangeStatus = (id: number, nextStatus: SaleStatus) => {
    setSales((current) =>
      current.map((sale) =>
        sale.id === id ? { ...sale, status: nextStatus } : sale,
      ),
    );
  };

  const handleChangeRowsPerPage = (nextRowsPerPage: number) => {
    setRowsPerPage(nextRowsPerPage);
    setPage(0);
  };

  const saleColumns = createSaleColumns(handleChangeStatus);

  return (
    <Box
      sx={{
        bgcolor: systemThemes.colors.background,
        display: "flex",
        flexDirection: "column",
        minHeight: systemThemes.layout.pageMinHeight,
        width: "100%",
      }}
    >
      <Box
        sx={{
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
          mb: 2,
        }}
      >
        <Typography variant="h5" component="h1" sx={{ fontWeight: 600 }}>
          ใบคำสั่งซื้อ

        </Typography>

        <Button
          component={Link}
          href="/sale-report/sale-1/new"
          variant="contained"
        >
          เพิ่มรายการใหม่
        </Button>
      </Box>

      <DataTable
        ariaLabel="sale table"
        columns={saleColumns}
        getRowId={(sale) => sale.id}
        onPageChange={setPage}
        onRowClick={(sale) => router.push(`/sale-report/sale-1/${sale.id}`)}
        onRowsPerPageChange={handleChangeRowsPerPage}
        page={page}
        rows={sales}
        rowsPerPage={rowsPerPage}
      />
    </Box>
  );
}
