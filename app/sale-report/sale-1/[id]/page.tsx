"use client";

import { useMemo, type ChangeEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Add, DeleteOutlined, Download, Print, Save } from "@mui/icons-material";
import { FieldArray, Form, Formik } from "formik";
import {
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  IconButton,
  Link as MuiLink,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  systemThemes,
} from "../../../designSystem";
import { mockSales, type SaleRecord } from "../columns";

type LineItem = {
  id: number;
  productName: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  discount: number;
  withholdingTax: string;
};

type SaleFormValues = {
  firstName: string;
  lastName: string;
  customerContact: string;
  address: string;
  postalCode: string;
  taxId: string;
  documentDate: string;
  creditDays: string;
  dueDate: string;
  salesperson: string;
  currency: string;
  project: string;
  referenceNo: string;
  detail: string;
  items: LineItem[];
  useSignature: boolean;
  note: string;
};

const createLineItem = (id: number): LineItem => ({
  id,
  productName: "",
  description: "",
  quantity: 1,
  unit: "",
  unitPrice: 0,
  discount: 0,
  withholdingTax: "ไม่หัก",
});

const initialValues: SaleFormValues = {
  firstName: "",
  lastName: "",
  customerContact: "",
  address: "",
  postalCode: "",
  taxId: "",
  documentDate: "2026-05-01",
  creditDays: "0",
  dueDate: "2026-05-01",
  salesperson: "ประกายเพชร ขันทอง",
  currency: "THB",
  project: "",
  referenceNo: "",
  detail: "",
  items: [createLineItem(1)],
  useSignature: true,
  note: "",
};

const toDateInputValue = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "2026-05-01";
  }

  return date.toISOString().slice(0, 10);
};

const toDateInputValueFromThaiDate = (value: string) => {
  const [day, month, year] = value.split("/");

  if (!day || !month || !year) {
    return "2026-05-01";
  }

  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
};

const createInitialValues = (sale?: SaleRecord): SaleFormValues => {
  if (!sale) {
    return initialValues;
  }

  const [firstName = "", ...lastNameParts] = sale.customerName.split(" ");

  return {
    ...initialValues,
    firstName,
    lastName: lastNameParts.join(" "),
    customerContact: sale.customerName,
    documentDate: toDateInputValue(sale.createdAt),
    dueDate: toDateInputValueFromThaiDate(sale.dueDate),
    referenceNo: sale.documentNo,
    detail: `ข้อมูล mock จากเอกสาร ${sale.documentNo}`,
    items: [
      {
        ...createLineItem(1),
        productName: "รายการสินค้า mock",
        description: "รายละเอียดสินค้า mock",
        unitPrice: sale.netTotal,
      },
      {
        ...createLineItem(1),
        productName: "รายการสินค้า mock",
        description: "รายละเอียดสินค้า mock",
        unitPrice: sale.netTotal,
      },
    ],
  };
};

const formStyles = {
  actionGroup: {
    alignItems: "center",
    display: "flex",
    gap: 1,
  },
  amountLabel: {
    color: systemThemes.colors.text.secondary,
    fontWeight: 600,
  },
  amountValue: {
    color: systemThemes.colors.primary,
    fontSize: 28,
    fontWeight: 700,
  },
  card: {
    bgcolor: "#ffffff",
    borderColor: systemThemes.colors.border,
    borderRadius: systemThemes.radius.md,
    boxShadow: systemThemes.shadow.card,
    p: 2.5,
  },
  compactInput: {
    "& .MuiInputLabel-root": {
      fontSize: 14,
    },
    "& .MuiInputBase-root": {
      borderRadius: 1,
    },
    "& .MuiInputBase-input": {
      color: "#6b7280",
      fontSize: 14,
    },
    "& .MuiInputBase-input:not(textarea)": {
      py: 1.1,
    },
    "& textarea.MuiInputBase-input": {
      lineHeight: 1.6,
    },
  },
  formGrid: {
    display: "grid",
    gap: 3,
    gridTemplateColumns: "minmax(0, 1.8fr) minmax(280px, 0.8fr)",
  },
  lineItemsTable: {
    "& .MuiTableCell-root": {
      borderColor: systemThemes.colors.border,
      fontSize: 13,
      py: 0.75,
    },
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: 1.25,
    border: `1px solid ${systemThemes.colors.border}`,
    borderRadius: systemThemes.radius.md,
    p: 2.5,
  },
  summaryGrid: {
    display: "grid",
    gap: 1,
    gridTemplateColumns: "1fr 1fr",
  },
  totalDivider: {
    borderColor: systemThemes.colors.border,
    my: 1.5,
  },
  totalLabel: {
    color: systemThemes.colors.text.primary,
    fontSize: 16,
    fontWeight: 600,
  },
  totalRow: {
    alignItems: "center",
    display: "flex",
    justifyContent: "space-between",
    py: 0.75,
  },
  totalValue: {
    color: systemThemes.colors.text.primary,
    fontSize: 16,
    fontWeight: 700,
    minWidth: 112,
    textAlign: "right",
  },
} as const;

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("th-TH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

type NumberTextFieldProps = {
  name: string;
  setFieldValue: (field: string, value: number) => void;
  step: number;
  value: number;
};

function NumberTextField({
  name,
  setFieldValue,
  step,
  value,
}: Readonly<NumberTextFieldProps>) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setFieldValue(name, Number(event.target.value));
  };

  return (
    <TextField
      name={name}
      onChange={handleChange}
      size="small"
      slotProps={{ htmlInput: { min: 0, step } }}
      type="number"
      sx={{ ...formStyles.compactInput, width: "100%" }}
      value={value}
    />
  );
}

type DeleteLineItemButtonProps = {
  disabled: boolean;
  index: number;
  remove: (index: number) => void;
};

function DeleteLineItemButton({
  disabled,
  index,
  remove,
}: Readonly<DeleteLineItemButtonProps>) {
  const handleClick = () => {
    remove(index);
  };

  return (
    <IconButton
      aria-label={`ลบรายการที่ ${index + 1}`}
      disabled={disabled}
      onClick={handleClick}
      size="small"
      sx={{
        color: systemThemes.colors.text.secondary,
        "&:hover": {
          bgcolor: "rgba(239, 68, 68, 0.08)",
          color: "#dc2626",
        },
      }}
    >
      <DeleteOutlined fontSize="small" />
    </IconButton>
  );
}

export default function SaleDetailPage() {
  const params = useParams<{ id: string }>();
  const saleId = params.id;
  const sale = useMemo(
    () => mockSales.find((item) => String(item.id) === saleId),
    [saleId],
  );
  const formInitialValues = useMemo(() => createInitialValues(sale), [sale]);
  const breadcrumbLabel = sale ? sale.documentNo : "สร้างใบคำสั่งซื้อ";
  const pageTitle = sale ? `ใบคำสั่งซื้อ ${sale.documentNo}` : "สร้างใบคำสั่งซื้อ";

  return (
    <Formik<SaleFormValues>
      enableReinitialize
      initialValues={formInitialValues}
      onSubmit={(values) => {
        console.log("submit sale form", values);
      }}
    >
      {({ handleChange, setFieldValue, values }) => {
        const grossTotal = values.items.reduce(
          (total, item) => total + item.quantity * item.unitPrice,
          0,
        );
        const discountTotal = values.items.reduce(
          (total, item) => total + item.discount,
          0,
        );
        const netTotal = grossTotal - discountTotal;
        const withholdingTaxTotal = 0;
        const paymentTotal = netTotal - withholdingTaxTotal;

        return (
          <Box
            component={Form}
            sx={{
              bgcolor: systemThemes.colors.background,
              display: "flex",
              flexDirection: "column",
              minHeight: systemThemes.layout.pageMinHeight,
              width: "100%",
            }}
          >
            <Breadcrumbs
              aria-label="breadcrumb"
              sx={{
                color: systemThemes.colors.text.secondary,
                fontSize: 13,
                mb: 1,
              }}
            >
              <MuiLink
                component={Link}
                href="/sale-report/sale-1"
                underline="hover"
                sx={{ color: systemThemes.colors.link, fontSize: 13 }}
              >
                ใบคำสั่งซื้อ
              </MuiLink>
              <Typography sx={{ color: systemThemes.colors.text.secondary, fontSize: 13 }}>
                {breadcrumbLabel}
              </Typography>
            </Breadcrumbs>

            <Box
              sx={{
                alignItems: "center",
                display: "flex",
                justifyContent: "space-between",
                mb: 2,
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 24 }}>
                  {pageTitle}
                </Typography>
              </Box>

              <Box sx={formStyles.actionGroup}>
                <Button
                  component={Link}
                  href="/sale-report/sale-1"
                  variant="outlined"
                >
                  ยกเลิก
                </Button>
                <Button
                  endIcon={<Save />}
                  type="submit"
                  variant="contained"
                >
                  บันทึกเอกสาร
                </Button>
              </Box>
            </Box>

            <Paper variant="outlined" sx={formStyles.card}>
              <Box sx={formStyles.formGrid}>
                <Box sx={formStyles.section}>
                  <Typography variant="body2">ข้อมูลลูกค้า</Typography>
                  <Box
                    sx={{
                      display: "grid",
                      gap: 1,
                      gridTemplateColumns: "1fr 1fr",
                    }}
                  >
                    <TextField
                      fullWidth
                      label="ชื่อ"
                      name="firstName"
                      onChange={handleChange}
                      placeholder="กรอกชื่อ"
                      size="small"
                      sx={formStyles.compactInput}
                      value={values.firstName}
                      variant="outlined"
                    />
                    <TextField
                      fullWidth
                      label="นามสกุล"
                      name="lastName"
                      onChange={handleChange}
                      placeholder="กรอกนามสกุล"
                      size="small"
                      sx={formStyles.compactInput}
                      value={values.lastName}
                      variant="outlined"
                    />
                  </Box>
                  <TextField
                    fullWidth
                    label="ที่อยู่"
                    multiline
                    minRows={4}
                    name="address"
                    onChange={handleChange}
                    placeholder="รายละเอียดที่อยู่"
                    size="small"
                    sx={formStyles.compactInput}
                    value={values.address}
                    variant="outlined"
                  />

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 1,
                    }}
                  >
                    <TextField
                      label="รหัสไปรษณีย์"
                      name="postalCode"
                      onChange={handleChange}
                      placeholder="รหัสไปรษณีย์"
                      size="small"
                      sx={formStyles.compactInput}
                      value={values.postalCode}
                      variant="outlined"
                    />
                    <TextField
                      label="เลขประจำตัวผู้เสียภาษี"
                      name="taxId"
                      onChange={handleChange}
                      placeholder="เลขประจำตัวผู้เสียภาษี"
                      size="small"
                      sx={formStyles.compactInput}
                      value={values.taxId}
                      variant="outlined"
                    />
                  </Box>
                </Box>

                <Box sx={formStyles.section}>

                  <Box sx={formStyles.summaryGrid}>
                    <Typography variant="body2">วันที่:</Typography>
                    <TextField
                      name="documentDate"
                      onChange={handleChange}
                      size="small"
                      type="date"
                      sx={formStyles.compactInput}
                      value={values.documentDate}
                    />
                    <Typography variant="body2">พนักงานขาย:</Typography>
                    <Select
                      name="salesperson"
                      onChange={handleChange}
                      size="small"
                      sx={formStyles.compactInput}
                      value={values.salesperson}
                    >
                      <MenuItem value="ประกายเพชร ขันทอง">
                        ประกายเพชร ขันทอง
                      </MenuItem>
                      <MenuItem value="สมชาย แสงทอง">สมชาย แสงทอง</MenuItem>
                    </Select>
                    <Typography
                      variant="body2"
                      sx={{ ...formStyles.amountLabel, fontSize: 16, pt: 3 }}
                    >
                      รวมทั้งสิ้น
                    </Typography>
                    <Typography
                      sx={{ ...formStyles.amountValue, fontSize: 24, pt: 2 }}
                    >
                      {formatCurrency(netTotal)} บาท
                    </Typography>
                  </Box>
                  <Box sx={{ display: "flex", gap: 1, width: "100%", justifyContent: "center", pt: 4 }}>
                    <Button startIcon={<Print />} variant="outlined" size="small" sx={{ minWidth: { xs: "100%", sm: "auto" } }}>
                      พิมพ์
                    </Button>
                    <Button startIcon={<Download />} variant="outlined" size="small" sx={{ minWidth: { xs: "100%", sm: "auto" } }}>
                      ดาวน์โหลด PDF
                    </Button>
                  </Box>
                </Box>
              </Box>
              <Box sx={{ ...formStyles.section, mt: 2 }}>
                <Typography variant="body2">รายละเอียดคำสั่งซื้อ</Typography>
                <Box
                  sx={{
                    display: "grid",
                    gap: 1.5,
                    gridTemplateColumns: sale ? "1fr 160px" : "1fr",
                  }}
                >
                  <TextField
                    label="โปรเจ็ค"
                    name="project"
                    onChange={handleChange}
                    size="small"
                    sx={formStyles.compactInput}
                    value={values.project}
                  />
                  {sale && (
                    <TextField
                      label="เลขที่อ้างอิง"
                      name="referenceNo"
                      onChange={handleChange}
                      size="small"
                      sx={formStyles.compactInput}
                      value={values.referenceNo}
                    />
                  )}
                </Box>

                <TextField
                  fullWidth
                  label="รายละเอียด"
                  multiline
                  minRows={3}
                  name="detail"
                  onChange={handleChange}
                  size="small"
                  sx={{ ...formStyles.compactInput, mt: 1.5 }}
                  value={values.detail}
                />
              </Box>

              <FieldArray name="items">
                {({ push, remove }) => (
                  <>
                    <Table
                      size="small"
                      sx={{ ...formStyles.lineItemsTable, mt: 2 }}
                    >
                      <TableHead>
                        <TableRow>
                          <TableCell
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                              width: 120,
                            }}
                          >
                            ลำดับ
                          </TableCell>
                          <TableCell
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                              width: "34%",
                            }}
                          >
                            สินค้า
                          </TableCell>
                          <TableCell
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                              width: 120,
                            }}
                          >
                            จำนวน
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                            }}
                          >
                            ราคาต่อหน่วย
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                            }}
                          >
                            ส่วนลด
                          </TableCell>
                          <TableCell
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                            }}
                          >
                            หัก ณ ที่จ่าย
                          </TableCell>
                          <TableCell
                            align="right"
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                            }}
                          >
                            ราคารวม
                          </TableCell>
                          <TableCell
                            align="center"
                            sx={{
                              bgcolor: "#d1d5db",
                              color: systemThemes.colors.text.heading,
                              fontSize: 13,
                              fontWeight: 600,
                              py: 1.25,
                              width: 48,
                            }}
                          />
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {values.items.map((item, index) => {
                          const lineTotal =
                            item.quantity * item.unitPrice - item.discount;
                          const itemName = `items.${index}`;

                          return (
                            <TableRow key={item.id}>
                              <TableCell>{index + 1}</TableCell>
                              <TableCell sx={{ width: "34%" }}>
                                <TextField
                                  fullWidth
                                  name={`${itemName}.productName`}
                                  onChange={handleChange}
                                  placeholder="ชื่อสินค้า"
                                  size="small"
                                  sx={formStyles.compactInput}
                                  value={item.productName}
                                />
                                <TextField
                                  fullWidth
                                  multiline
                                  minRows={2}
                                  name={`${itemName}.description`}
                                  onChange={handleChange}
                                  placeholder="รายละเอียด"
                                  size="small"
                                  sx={{ ...formStyles.compactInput, mt: 0.75 }}
                                  value={item.description}
                                />
                              </TableCell>
                              <TableCell align="right" sx={{ width: 120 }}>
                                <NumberTextField
                                  name={`${itemName}.quantity`}
                                  setFieldValue={setFieldValue}
                                  step={1}
                                  value={item.quantity}
                                />
                              </TableCell>
                              <TableCell align="right" sx={{ width: 140 }}>
                                <NumberTextField
                                  name={`${itemName}.unitPrice`}
                                  setFieldValue={setFieldValue}
                                  step={0.01}
                                  value={item.unitPrice}
                                />
                              </TableCell>
                              <TableCell align="right" sx={{ width: 120 }}>
                                <NumberTextField
                                  name={`${itemName}.discount`}
                                  setFieldValue={setFieldValue}
                                  step={0.01}
                                  value={item.discount}
                                />
                              </TableCell>
                              <TableCell>
                                <Select
                                  fullWidth
                                  name={`${itemName}.withholdingTax`}
                                  onChange={handleChange}
                                  size="small"
                                  sx={formStyles.compactInput}
                                  value={item.withholdingTax}
                                >
                                  <MenuItem value="ไม่หัก">ไม่หัก</MenuItem>
                                  <MenuItem value="1%">1%</MenuItem>
                                  <MenuItem value="3%">3%</MenuItem>
                                </Select>
                              </TableCell>
                              <TableCell align="right">
                                {formatCurrency(lineTotal)}
                              </TableCell>
                              <TableCell align="center">
                                <DeleteLineItemButton
                                  disabled={values.items.length === 1}
                                  index={index}
                                  remove={remove}
                                />
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>

                    <Button
                      startIcon={<Add />}
                      variant="outlined"
                      size="small"
                      onClick={() => push(createLineItem(values.items.length + 1))}
                      sx={{ mt: 1.5 }}
                    >
                      เพิ่มแถวรายการ
                    </Button>
                  </>
                )}
              </FieldArray>

              <Box
                sx={{
                  display: "grid",
                  gap: 3,
                  gridTemplateColumns: "1fr minmax(360px, 0.7fr)",
                  mt: 3,
                }}
              >
                <Box sx={formStyles.section}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={values.useSignature}
                        name="useSignature"
                        onChange={(event) =>
                          setFieldValue("useSignature", event.target.checked)
                        }
                        size="small"
                      />
                    }
                    label="ลายเซ็นอิเล็กทรอนิกส์และตรายาง"
                  />
                  <TextField
                    fullWidth
                    label="หมายเหตุ"
                    multiline
                    minRows={3}
                    name="note"
                    onChange={handleChange}
                    size="small"
                    sx={formStyles.compactInput}
                    value={values.note}
                  />
                </Box>

                <Box>
                  <Box sx={formStyles.totalRow}>
                    <Typography sx={formStyles.totalLabel}>รวมเป็นเงิน</Typography>
                    <Typography sx={formStyles.totalValue}>
                      {formatCurrency(grossTotal)}
                    </Typography>
                  </Box>
                  <Box sx={formStyles.totalRow}>
                    <Typography sx={formStyles.totalLabel}>ส่วนลดรวม</Typography>
                    <Typography sx={formStyles.totalValue}>
                      {formatCurrency(discountTotal)}
                    </Typography>
                  </Box>
                  <Box sx={formStyles.totalRow}>
                    <Typography sx={formStyles.totalLabel}>
                      ราคาหลังหักส่วนลด
                    </Typography>
                    <Typography sx={formStyles.totalValue}>
                      {formatCurrency(netTotal)}
                    </Typography>
                  </Box>
                  <Box sx={formStyles.totalRow}>
                    <Typography sx={formStyles.totalLabel}>
                      จำนวนเงินรวมทั้งสิ้น
                    </Typography>
                    <Typography sx={formStyles.totalValue}>
                      {formatCurrency(netTotal)}
                    </Typography>
                  </Box>
                  <Divider sx={formStyles.totalDivider} />
                  <Box sx={formStyles.totalRow}>
                    <Typography sx={formStyles.totalLabel}>
                      หัก ณ ที่จ่ายทั้งสิ้น
                    </Typography>
                    <Box sx={{ alignItems: "center", display: "flex", gap: 2 }}>
                      <Typography sx={formStyles.totalValue}>
                        {formatCurrency(withholdingTaxTotal)}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={formStyles.totalRow}>
                    <Typography sx={formStyles.totalLabel}>ยอดชำระ</Typography>
                    <Typography sx={formStyles.totalValue}>
                      {formatCurrency(paymentTotal)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Paper>
          </Box>
        );
      }}
    </Formik>
  );
}
