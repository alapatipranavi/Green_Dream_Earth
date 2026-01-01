export async function GET(req, context) {
  const { id } = await context.params; // 👈 unwrap Promise

  const res = await fetch(`https://dummyjson.com/users/${id}`);

  if (!res.ok) {
    return new Response(
      JSON.stringify({ error: "User not found or blocked" }),
      { status: res.status }
    );
  }

  const data = await res.json();

  return new Response(JSON.stringify(data), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}