"use client";

import { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { systemThemes } from "../designSystem";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <Box
      sx={{
        alignItems: "center",
        bgcolor: systemThemes.colors.surfaceMuted,
        display: "flex",
        justifyContent: "center",
        minHeight: "100vh",
        p: 3,
      }}
    >
      <Paper
        component="section"
        variant="outlined"
        sx={{
          borderColor: systemThemes.colors.border,
          borderRadius: systemThemes.radius.md,
          boxShadow: "none",
          maxWidth: 420,
          p: 4,
          width: "100%",
        }}
      >
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          Login
        </Typography>

        <Typography color="text.secondary" sx={{ mt: 1 }}>
          เข้าสู่ระบบ Backoffice
        </Typography>

        <Box
          component="form"
          onSubmit={(event) => {
            event.preventDefault();
          }}
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            mt: 3,
          }}
        >
          <TextField
            fullWidth
            label="Username"
            name="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={rememberMe}
                onChange={(event) => setRememberMe(event.target.checked)}
              />
            }
            label="จดจำฉัน"
          />

          <Button fullWidth size="large" type="submit" variant="contained">
            เข้าสู่ระบบ
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
