"use client";
import { use, useEffect, useState } from "react";
import { Container, Typography, Button } from "@mui/material";

export default function UserDetails(props) {
  // 👇 unwrap params Promise with use()
  const { id } = use(props.params);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(`/api/user/${id}`);
      const data = await res.json();
      setUser(data);
    };
    fetchUser();
  }, [id]);

  return (
    <Container sx={{ mt: 5 }}>
      <Button onClick={() => history.back()} sx={{ mb: 2 }}>
        ⬅ Back
      </Button>

      {user && (
        <>
          <Typography variant="h4" fontWeight="bold">
            {user.firstName} {user.lastName}
          </Typography>
          <Typography>Email: {user.email}</Typography>
          <Typography>Phone: {user.phone}</Typography>
          <Typography>Company: {user.company?.name}</Typography>
          <Typography>Age: {user.age}</Typography>
          <Typography>Gender: {user.gender}</Typography>
        </>
      )}
    </Container>
  );
}
