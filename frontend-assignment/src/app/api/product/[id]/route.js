export async function GET(req, context) {
  const { id } = await context.params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const data = await res.json();
  return Response.json(data);
}
