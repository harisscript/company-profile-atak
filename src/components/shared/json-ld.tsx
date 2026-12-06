/**
 * JSON-LD aman: escape "<" agar tidak bisa menutup tag <script> (dokumen 05 §4.3).
 * Di area /lapor, teruskan nonce dari header x-nonce.
 */
export function JsonLd({ data, nonce }: { data: Record<string, unknown>; nonce?: string }) {
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
