import { Avatar, Box, Paper, Typography } from "@mui/material";
import { systemThemes } from "../designSystem";

const profile = {
  name: "Admin User",
  role: "ผู้ดูแลระบบ",
  username: "admin",
  email: "admin@example.com",
  phone: "0812345678",
  department: "Backoffice",
  initials: "AU",
};

const profileDetails = [
  {
    label: "Username",
    value: profile.username,
  },
  {
    label: "อีเมล",
    value: profile.email,
  },
  {
    label: "เบอร์ติดต่อ",
    value: profile.phone,
  },
  {
    label: "แผนก",
    value: profile.department,
  },
];

export default function ProfilePage() {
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
          โปรไฟล์
        </Typography>
      </Box>

      <Paper
        variant="outlined"
        sx={{
          borderColor: systemThemes.colors.border,
          borderRadius: systemThemes.radius.md,
          boxShadow: systemThemes.shadow.card,
          maxWidth: 720,
          p: 3,
        }}
      >
        <Box
          sx={{
            alignItems: "center",
            display: "flex",
            gap: 2,
            mb: 3,
          }}
        >
          <Avatar
            sx={{
              bgcolor: systemThemes.colors.primary,
              color: systemThemes.colors.text.inverse,
              fontSize: 24,
              fontWeight: 700,
              height: 72,
              width: 72,
            }}
          >
            {profile.initials}
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {profile.name}
            </Typography>
            <Typography color="text.secondary">{profile.role}</Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          }}
        >
          {profileDetails.map((detail) => (
            <Box
              key={detail.label}
              sx={{
                border: `1px solid ${systemThemes.colors.border}`,
                borderRadius: systemThemes.radius.sm,
                p: 2,
              }}
            >
              <Typography color="text.secondary" sx={{ fontSize: 13 }}>
                {detail.label}
              </Typography>
              <Typography sx={{ fontWeight: 600, mt: 0.5 }}>
                {detail.value}
              </Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}
