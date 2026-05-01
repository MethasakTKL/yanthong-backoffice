import { Box, Paper, Typography } from "@mui/material";
import { systemThemes } from "./designSystem";

const statusSummary = [
  {
    label: "เปิดบิลแล้ว",
    count: 12,
    color: "#2e7d32",
    bgcolor: "#e8f5e9",
    borderColor: "#2e7d32",
  },
  {
    label: "รอวางบิล",
    count: 8,
    color: "#ed6c02",
    bgcolor: "#fff4e5",
    borderColor: "#ed6c02",
  },
  {
    label: "ยกเลิก",
    count: 3,
    color: "#d32f2f",
    bgcolor: "#fdecea",
    borderColor: "#d32f2f",
  },
];

export default function Home() {
  const total = statusSummary.reduce((sum, item) => sum + item.count, 0);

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
        <Box>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 600 }}>
            สรุปรายการสั่งซื้อ
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            ทั้งหมด {total} รายการ
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
        }}
      >
        {statusSummary.map((item) => (
          <Paper
            key={item.label}
            variant="outlined"
            sx={{
              bgcolor: item.bgcolor,
              borderColor: item.borderColor,
              borderRadius: 2,
              p: 3,
            }}
          >
            <Typography sx={{ color: item.color, fontWeight: 600 }}>
              {item.label}
            </Typography>
            <Typography
              sx={{
                color: item.color,
                fontSize: 40,
                fontWeight: 700,
                mt: 1,
              }}
            >
              {item.count}
            </Typography>
            <Typography sx={{ color: item.color, fontSize: 13 }}>
              รายการ
            </Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
