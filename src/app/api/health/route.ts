/**
 * Healthcheck untuk Docker (dokumen 07 §4). Tidak membaca header & tidak menulis log.
 * Nginx memblokir path ini dari publik.
 */
export const dynamic = "force-dynamic";

export function GET() {
  return new Response("ok", {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
