export function GET() {
  return Response.json({
    status: "ok",
    product: "KeiWay",
    mode: "illustrative-alpha",
    timestamp: new Date().toISOString(),
  });
}
