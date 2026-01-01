"use client";
import { useEffect, useState } from "react";
import {
  Container, TextField, Button, Table, TableHead,
  TableBody, TableCell, TableRow, Typography
} from "@mui/material";
import Link from "next/link";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [skip, setSkip] = useState(0);
  const [search, setSearch] = useState("");

  const LIMIT = 10;

  const fetchUsers = async () => {
    const url = search
      ? `https://dummyjson.com/users/search?q=${search}`
      : `https://dummyjson.com/users?limit=${LIMIT}&skip=${skip}`;

    const res = await fetch(url);
    const data = await res.json();
    setUsers(data.users);
  };

  useEffect(() => {
    fetchUsers();
  }, [skip, search]);

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4" sx={{ mb: 3 }} fontWeight="bold">
        Users List
      </Typography>

      {/* Search Bar */}
      <TextField
        fullWidth
        label="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 3 }}
      />

      {/* Users Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Email</b></TableCell>
            <TableCell><b>Phone</b></TableCell>
            <TableCell><b>Company</b></TableCell>
            <TableCell><b>Action</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users?.map((u) => (
            <TableRow
                key={u.id}
                sx={{
                    "&:hover": {
                    background: "rgba(255,192,203,0.15)",
                    cursor: "pointer",
                    transform: "scale(1.01)"
                    },
                    transition: "0.2s"
                }}
                >
              <TableCell>{u.firstName} {u.lastName}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.phone}</TableCell>
              <TableCell>{u.company?.name}</TableCell>
              <TableCell>
                <Link href={`/users/${u.id}`} style={{ color: "blue" }}>
                  View
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* Pagination buttons */}
      <Button sx={{ mt: 2, mr: 2 }} onClick={() => skip > 0 && setSkip(skip - LIMIT)}>
        Prev
      </Button>
      <Button sx={{ mt: 2 }} onClick={() => setSkip(skip + LIMIT)}>
        Next
      </Button>
    </Container>
  );
}
