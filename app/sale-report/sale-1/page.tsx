"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Link as MuiLink,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from "@mui/material";
import { designTokens, layoutStyles, tableStyles } from "../../designSystem";

type SaleStatus = "เปิดบิลแล้ว" | "รอวางบิล" | "ยกเลิก";

const statusOptions: SaleStatus[] = ["เปิดบิลแล้ว", "รอวางบิล", "ยกเลิก"];

const statusStyles: Record<
  SaleStatus,
  { color: string; bgcolor: string; borderColor: string }
> = {
  เปิดบิลแล้ว: {
    color: "#2e7d32",
    bgcolor: "#e8f5e9",
    borderColor: "#2e7d32",
  },
  รอวางบิล: {
    color: "#ed6c02",
    bgcolor: "#fff4e5",
    borderColor: "#ed6c02",
  },
  ยกเลิก: {
    color: "#d32f2f",
    bgcolor: "#fdecea",
    borderColor: "#d32f2f",
  },
};

type SaleRecord = {
  id: number;
  date: string;
  documentNo: string;
  customerName: string;
  dueDate: string;
  netTotal: number;
  status: SaleStatus;
};

const mockSales: SaleRecord[] = [
  {
    id: 1,
    date: "01/05/2026",
    documentNo: "SO-26050001",
    customerName: "บริษัท อิลก้า จำกัด",
    dueDate: "15/05/2026",
    netTotal: 12500,
    status: "รอวางบิล",
  },
  {
    id: 2,
    date: "02/05/2026",
    documentNo: "SO-26050002",
    customerName: "บริษัท เจ บี สร้อย จำกัด",
    dueDate: "16/05/2026",
    netTotal: 28400,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 3,
    date: "03/05/2026",
    documentNo: "SO-26050003",
    customerName: "โครงการบ้านสวน",
    dueDate: "17/05/2026",
    netTotal: 7900,
    status: "ยกเลิก",
  },
  {
    id: 4,
    date: "04/05/2026",
    documentNo: "SO-26050004",
    customerName: "บริษัท สมบูรณ์โอชา จำกัด",
    dueDate: "18/05/2026",
    netTotal: 45200,
    status: "รอวางบิล",
  },
  {
    id: 5,
    date: "05/05/2026",
    documentNo: "SO-26050005",
    customerName: "บริษัท คอร์ยศ์ จำกัด",
    dueDate: "19/05/2026",
    netTotal: 3600,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 6,
    date: "06/05/2026",
    documentNo: "SO-26050006",
    customerName: "บริษัท ซีเอเอิบ จำกัด",
    dueDate: "20/05/2026",
    netTotal: 96500,
    status: "รอวางบิล",
  },
  {
    id: 7,
    date: "07/05/2026",
    documentNo: "SO-26050007",
    customerName: "บริษัท ดีดีเอ็กซ์พี จำกัด",
    dueDate: "21/05/2026",
    netTotal: 18250,
    status: "ยกเลิก",
  },
  {
    id: 8,
    date: "08/05/2026",
    documentNo: "SO-26050008",
    customerName: "บริษัท ดีดีเอ็กซ์พี เทคโนโลยี จำกัด",
    dueDate: "22/05/2026",
    netTotal: 21400,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 9,
    date: "09/05/2026",
    documentNo: "SO-26050009",
    customerName: "บริษัท รวยไม่ จำกัด",
    dueDate: "23/05/2026",
    netTotal: 63100,
    status: "รอวางบิล",
  },
];

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
  }).format(value);

export default function SaleOne() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sales, setSales] = useState<SaleRecord[]>(mockSales);

  const visibleRows = sales.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  const handleChangeStatus = (id: number, nextStatus: SaleStatus) => {
    setSales((current) =>
      current.map((sale) =>
        sale.id === id ? { ...sale, status: nextStatus } : sale,
      ),
    );
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  return (
    <Box sx={layoutStyles.page}>
      <Box sx={layoutStyles.pageHeader}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 600 }}>
          ใบสั่งซื้อ
        </Typography>

        <Button variant="contained">เพิ่มรายการใหม่</Button>
      </Box>

      <Paper
        variant="outlined"
        sx={tableStyles.card}
      >
        <TableContainer sx={{ flex: 1, width: "100%" }}>
          <Table size="small" aria-label="sale table" sx={{ width: "100%" }}>
            <TableHead>
              <TableRow>
                <TableCell sx={tableStyles.headerCell}>
                  วันที่
                </TableCell>
                <TableCell sx={tableStyles.headerCell}>
                  เลขที่เอกสาร
                </TableCell>
                <TableCell sx={tableStyles.headerCell}>
                  ชื่อลูกค้า/ชื่อโปรเจ็ค
                </TableCell>
                <TableCell sx={tableStyles.headerCell}>
                  วันครบกำหนด
                </TableCell>
                <TableCell align="right" sx={tableStyles.headerCell}>
                  ยอดรวมสุทธิ
                </TableCell>
                <TableCell align="center" sx={tableStyles.headerCell}>
                  สถานะ
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {visibleRows.map((sale) => (
                <TableRow
                  hover
                  key={sale.id}
                  sx={tableStyles.row}
                >
                  <TableCell sx={tableStyles.bodyCell}>{sale.date}</TableCell>
                  <TableCell sx={tableStyles.bodyCell}>
                    <MuiLink
                      href="#"
                      underline="always"
                      sx={{ color: designTokens.colors.link, fontSize: 13 }}
                    >
                      {sale.documentNo}
                    </MuiLink>
                  </TableCell>
                  <TableCell sx={tableStyles.bodyCell}>
                    {sale.customerName}
                  </TableCell>
                  <TableCell sx={tableStyles.bodyCell}>{sale.dueDate}</TableCell>
                  <TableCell align="right" sx={tableStyles.bodyCell}>
                    {formatCurrency(sale.netTotal)}
                  </TableCell>
                  <TableCell align="center" sx={tableStyles.bodyCell}>
                    <Select
                      value={sale.status}
                      onChange={(event) =>
                        handleChangeStatus(
                          sale.id,
                          event.target.value as SaleStatus,
                        )
                      }
                      size="small"
                      variant="outlined"
                      sx={{
                        fontSize: 13,
                        fontWeight: 600,
                        minWidth: 132,
                        color: statusStyles[sale.status].color,
                        bgcolor: statusStyles[sale.status].bgcolor,
                        borderRadius: 999,
                        ".MuiOutlinedInput-notchedOutline": {
                          borderColor: statusStyles[sale.status].borderColor,
                        },
                        "&:hover .MuiOutlinedInput-notchedOutline": {
                          borderColor: statusStyles[sale.status].borderColor,
                        },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: statusStyles[sale.status].borderColor,
                        },
                        ".MuiSelect-select": {
                          py: 0.5,
                        },
                        ".MuiSvgIcon-root": {
                          color: statusStyles[sale.status].color,
                        },
                      }}
                    >
                      {statusOptions.map((option) => (
                        <MenuItem
                          key={option}
                          value={option}
                          sx={{
                            color: statusStyles[option].color,
                            fontSize: 13,
                            fontWeight: 600,
                          }}
                        >
                          {option}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                </TableRow>
              ))}

              {visibleRows.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} sx={{ py: 4, textAlign: "center" }}>
                    ไม่พบข้อมูล
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={sales.length}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[10, 25, 50, 100]}
          labelRowsPerPage="แสดงแถว"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} จาก ${count}`
          }
          onPageChange={(_, nextPage) => setPage(nextPage)}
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
                    sx: tableStyles.paginationMenuPaper,
                  },
                },
              },
            },
          }}
          sx={tableStyles.pagination}
        />

        <Typography
          sx={tableStyles.recordCount}
        >
          {sales.length} รายการ
        </Typography>
      </Paper>
    </Box>
  );
}
