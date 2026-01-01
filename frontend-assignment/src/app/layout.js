// src/app/layout.js
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "GreenDream Admin",
  description: "Admin Panel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <Navbar />       {/* 🌸 Navbar here */}
        {children}       {/* 👇 Page content here */}
      </body>
    </html>
  );
}
