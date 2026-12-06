import { statSync } from "node:fs";
import path from "node:path";
import jsQR from "jsqr";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { siteSettings } from "@/data/site";

/**
 * Pengaman QRIS donasi: gambar di public/ harus benar-benar milik ATTACK.
 * Bila gambar diganti (sengaja atau tidak), isi QR (EMVCo/QRIS) harus tetap cocok dengan
 * nama merchant & NMID yang ditampilkan sebagai teks verifikasi di /gabung#donasi.
 */
const d = siteSettings.donation;

/** Parse TLV EMVCo: 2 digit tag, 2 digit panjang, nilai */
function tlv(payload: string): Map<string, string> {
  const out = new Map<string, string>();
  for (let i = 0; i < payload.length;) {
    const tag = payload.slice(i, i + 2);
    const len = Number(payload.slice(i + 2, i + 4));
    out.set(tag, payload.slice(i + 4, i + 4 + len));
    i += 4 + len;
  }
  return out;
}

/** CRC-16/CCITT-FALSE (poly 0x1021, init 0xFFFF) — tag 63 QRIS */
function crc16(s: string): string {
  let crc = 0xffff;
  for (const ch of Buffer.from(s, "utf8")) {
    crc ^= ch << 8;
    for (let b = 0; b < 8; b++)
      crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

describe.runIf(d.status === "active")("QRIS donasi", async () => {
  const file = path.resolve("public", d.qris!.src.replace(/^\//, ""));
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const qr = jsQR(new Uint8ClampedArray(data), info.width, info.height);

  it("gambar dapat dipindai", () => {
    expect(qr).not.toBeNull();
  });

  const payload = qr?.data ?? "";
  const top = tlv(payload);

  it("CRC valid (payload tidak rusak/diubah)", () => {
    const crc = top.get("63");
    expect(crc).toBeDefined();
    expect(crc16(payload.slice(0, -4))).toBe(crc);
  });

  it("QRIS statis, Rupiah, Indonesia", () => {
    expect(top.get("01")).toBe("11");
    expect(top.get("53")).toBe("360");
    expect(top.get("58")).toBe("ID");
    expect(top.has("54")).toBe(false); // tanpa nominal tetap
  });

  it("nama merchant & NMID cocok dengan teks di halaman", () => {
    expect(top.get("59")).toBe(d.merchantName);
    const national = tlv(top.get("51") ?? "");
    expect(national.get("00")).toBe("ID.CO.QRIS.WWW");
    expect(national.get("02")).toBe(d.nmid);
  });

  it("dimensi & ukuran berkas sesuai data", () => {
    expect([info.width, info.height]).toEqual([d.qris!.width, d.qris!.height]);
    expect(statSync(path.resolve("public", d.download!.url.replace(/^\//, ""))).size).toBe(
      d.download!.sizeBytes,
    );
  });
});
