"use client";
import { Container, Typography, Box } from "@mui/material";
import useAuthStore from "../../store/authStore";

export default function Dashboard() {
  const { user } = useAuthStore();

  return (
    <Container
      sx={{
        mt: 8,
        p: 5,
        background: "linear-gradient(135deg, #fff0f6, #f0fbff)",
        borderRadius: "20px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.05)"
      }}
    >
    <Typography variant="h4" fontWeight="700" sx={{ mb: 2 }}>
    🌸 Welcome, {user?.firstName || "User"} 🌸
    </Typography>

      <Typography sx={{ opacity: 0.7 }}>
        Nice to see you again! Explore the Users and Products from the navbar above 💖
      </Typography>
    </Container>
  );
}
