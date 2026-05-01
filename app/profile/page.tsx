import { Avatar, Box, Paper, Typography } from "@mui/material";
import { layoutStyles, profileStyles } from "../designSystem";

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
    <Box sx={layoutStyles.page}>
      <Box sx={layoutStyles.pageHeader}>
        <Typography variant="h5" component="h1" sx={{ fontWeight: 600 }}>
          โปรไฟล์
        </Typography>
      </Box>

      <Paper variant="outlined" sx={profileStyles.card}>
        <Box sx={profileStyles.header}>
          <Avatar sx={profileStyles.avatar}>{profile.initials}</Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {profile.name}
            </Typography>
            <Typography color="text.secondary">{profile.role}</Typography>
          </Box>
        </Box>

        <Box sx={profileStyles.detailGrid}>
          {profileDetails.map((detail) => (
            <Box key={detail.label} sx={profileStyles.detailItem}>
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
