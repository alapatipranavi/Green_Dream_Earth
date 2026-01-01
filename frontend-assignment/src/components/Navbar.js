"use client";
import Link from "next/link";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { pink } from "@mui/material/colors";
import useAuthStore from "../store/authStore";

export default function Navbar() {
  const { logout, user, token } = useAuthStore();

  if (!token) return null; // Hide navbar when NOT logged in

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "linear-gradient(90deg, #ffeef8, #e6f7ff)",
        color: "#333",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          🌸 GreenDream Admin
        </Typography>

                <div>
          <Button component={Link} href="/dashboard" sx={{ color: "#333", fontWeight: 600, "&:hover": { transform: "scale(1.05)" } }}>
            Home
          </Button>
          <Button component={Link} href="/users" sx={{ color: "#333", fontWeight: 600, "&:hover": { transform: "scale(1.05)" } }}>
            Users
          </Button>
          <Button component={Link} href="/products" sx={{ color: "#333", fontWeight: 600, "&:hover": { transform: "scale(1.05)" } }}>
            Products
          </Button>
          <Button
            sx={{ color: "#e63946", fontWeight: 700, "&:hover": { transform: "scale(1.1)" } }}
            onClick={() => {
              logout();
              window.location.href = "/login";
            }}
          >
            Logout
          </Button>
        </div>

      </Toolbar>
    </AppBar>
  );
}
