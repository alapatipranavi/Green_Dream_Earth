export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  const res = await fetch(`https://dummyjson.com/products/search?q=${q}`);
  const data = await res.json();
  return Response.json(data);
}
