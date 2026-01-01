"use client";
import dynamic from "next/dynamic";
import { TextField, Button, Container, Typography } from "@mui/material";
import { useState } from "react";
import useAuthStore from "../../store/authStore";
import { useRouter } from "next/navigation";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const login = useAuthStore((state) => state.login);
  const router = useRouter();

  const handleLogin = async () => {
    const ok = await login(username, password);
    if (ok) router.push("/dashboard");
  };

  return (
    <Container
        maxWidth="sm"
        sx={{
            mt: 12,
            p: 5,
            borderRadius: 4,
            background: "linear-gradient(135deg, #fff0f6, #e8faff)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.08)"
        }}
        >
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
        Login
      </Typography>

      <TextField fullWidth label="Username" value={username}
        onChange={(e)=>setUsername(e.target.value)} sx={{ mb:2 }} />

      <TextField fullWidth label="Password" type="password" value={password}
        onChange={(e)=>setPassword(e.target.value)} sx={{ mb:3 }} />

      <Button
            fullWidth
            variant="contained"
            sx={{
                mt: 2,
                bgcolor: "#ff9ecf",
                "&:hover": {
                bgcolor: "#ff8cc1",
                transform: "scale(1.02)"
                }
            }}
            onClick={handleLogin}
            >
            Login
        </Button>
    </Container>
  );
}

export default dynamic(() => Promise.resolve(LoginPage), { ssr: false });
