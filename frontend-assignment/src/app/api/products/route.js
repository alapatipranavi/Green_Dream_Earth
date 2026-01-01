export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const limit = searchParams.get("limit") || 10;
  const skip = searchParams.get("skip") || 0;

  const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
  const data = await res.json();
  return Response.json(data);
}
