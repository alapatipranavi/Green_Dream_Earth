const users = [
  {
    username: "kminchelle",
    password: "0lelplR",
    token: "token_A_123",
    firstName: "Jeanne",
    lastName: "Doe",
    email: "jeanne@example.com"
  },
  {
    username: "johndoe",
    password: "john123",
    token: "token_B_456",
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com"
  },
  {
    username: "lumi",
    password: "lumi123",
    token: "token_C_789",
    firstName: "Pranavi",
    lastName: "Alapati",
    email: "pranavi@example.com"
  }
];

export async function POST(req) {
  const { username, password } = await req.json();

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return new Response(JSON.stringify({ error: "Invalid credentials" }), {
      status: 400,
    });
  }

  return new Response(JSON.stringify({
    token: user.token,
    user
  }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
