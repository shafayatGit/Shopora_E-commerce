
export async function GET() {
  try {
    return Response.json({ message: "DB Connected!!!" });
  } catch (err) {
    return Response.json({ ok: false, error: err.message });
  }
}