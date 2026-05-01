import { Link as MuiLink, MenuItem, Select } from "@mui/material";
import type { SelectChangeEvent } from "@mui/material";
import type { DataTableColumn } from "../../components/DataTable";
import { systemThemes } from "../../designSystem";
import { formatDate } from "../../../utils/utils";

export type SaleStatus = "เปิดบิลแล้ว" | "รอวางบิล" | "ยกเลิก";

export type SaleRecord = {
  id: number;
  createdAt: string;
  documentNo: string;
  customerName: string;
  dueDate: string;
  netTotal: number;
  status: SaleStatus;
};

export const saleStatusOptions: SaleStatus[] = [
  "เปิดบิลแล้ว",
  "รอวางบิล",
  "ยกเลิก",
];

export const saleStatusStyles: Record<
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

export const mockSales: SaleRecord[] = [
  {
    id: 1,
    createdAt: "2026-05-01T10:27:35.000Z", // 10:27:35 AM
    documentNo: "SO-26050001",
    customerName: "สมชาย แสงทอง",
    dueDate: "15/05/2026",
    netTotal: 12500,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 2,
    createdAt: "2026-05-02T14:59:52.000Z", // 2:59:52 PM
    documentNo: "SO-26050002",
    customerName: "วิภาวดี พรหมสุข",
    dueDate: "16/05/2026",
    netTotal: 28400,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 3,
    createdAt: "2026-05-03T09:13:15.000Z", // 09:13:15 AM
    documentNo: "SO-26050003",
    customerName: "จิตติพงษ์ วงศ์ภักดี",
    dueDate: "17/05/2026",
    netTotal: 7900,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 4,
    createdAt: "2026-05-04T17:41:48.000Z", // 5:41:48 PM
    documentNo: "SO-26050004",
    customerName: "ณัฐชนนท์ หาญกล้า",
    dueDate: "18/05/2026",
    netTotal: 45200,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 5,
    createdAt: "2026-05-05T08:23:06.000Z", // 08:23:06 AM
    documentNo: "SO-26050005",
    customerName: "จิราภา รัตนมณี",
    dueDate: "19/05/2026",
    netTotal: 3600,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 6,
    createdAt: "2026-05-06T19:05:41.000Z", // 7:05:41 PM
    documentNo: "SO-26050006",
    customerName: "อนันต์ ศรีสวัสดิ์",
    dueDate: "20/05/2026",
    netTotal: 96500,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 7,
    createdAt: "2026-05-07T11:56:12.000Z", // 11:56:12 AM
    documentNo: "SO-26050007",
    customerName: "วรินทร พูลทรัพย์",
    dueDate: "21/05/2026",
    netTotal: 18250,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 8,
    createdAt: "2026-05-08T13:34:21.000Z", // 1:34:21 PM
    documentNo: "SO-26050008",
    customerName: "พงษ์ศักดิ์ ศิริชัย",
    dueDate: "22/05/2026",
    netTotal: 21400,
    status: "เปิดบิลแล้ว",
  },
  {
    id: 9,
    createdAt: "2026-05-09T15:16:57.000Z", // 3:16:57 PM
    documentNo: "SO-26050009",
    customerName: "ประกายเพชร ขันทอง",
    dueDate: "23/05/2026",
    netTotal: 63100,
    status: "เปิดบิลแล้ว",
  },
];


export const createSaleColumns = (
  onStatusChange: (id: number, status: SaleStatus) => void,
): DataTableColumn<SaleRecord>[] => [
    {
      key: "createdAt",
      header: "วันที่",
      render: (sale) => formatDate(sale.createdAt),
    },
    {
      key: "documentNo",
      header: "เลขที่เอกสาร",
      render: (sale) => (
        <MuiLink
        href={`/sale-report/sale-1/${sale.id}`}
        onClick={(event) => event.stopPropagation()}
          underline="always"
          sx={{ color: systemThemes.colors.link, fontSize: 13 }}
        >
          {sale.documentNo}
        </MuiLink>
      ),
    },
    {
      key: "customerName",
      header: "ชื่อลูกค้า/ชื่อโปรเจ็ค",
      render: (sale) => sale.customerName,
    },
    {
      key: "dueDate",
      header: "วันครบกำหนด",
      render: (sale) => sale.dueDate,
    },
    {
      align: "right",
      key: "netTotal",
      header: "ยอดรวมสุทธิ",
      render: (sale) => sale.netTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),

    },
    {
      align: "center",
      key: "status",
      header: "สถานะ",
      render: (sale) => {
        const currentStatusStyle = saleStatusStyles[sale.status];

        return (
          <Select
            value={sale.status}
          onClick={(event) => event.stopPropagation()}
            onChange={(event: SelectChangeEvent<SaleStatus>) =>
              onStatusChange(sale.id, event.target.value as SaleStatus)
            }
            size="small"
            variant="outlined"
            sx={{
              fontSize: 13,
              fontWeight: 600,
              minWidth: 132,
              color: currentStatusStyle.color,
              bgcolor: currentStatusStyle.bgcolor,
              borderRadius: 999,
              ".MuiOutlinedInput-notchedOutline": {
                borderColor: currentStatusStyle.borderColor,
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: currentStatusStyle.borderColor,
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: currentStatusStyle.borderColor,
              },
              ".MuiSelect-select": {
                py: 0.5,
              },
              ".MuiSvgIcon-root": {
                color: currentStatusStyle.color,
              },
            }}
          >
            {saleStatusOptions.map((option) => (
              <MenuItem
                key={option}
                value={option}
                sx={{
                  color: saleStatusStyles[option].color,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {option}
              </MenuItem>
            ))}
          </Select>
        );
      },
    },
  ];
