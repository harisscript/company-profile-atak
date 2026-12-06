# public/brand

File di folder ini **dihasilkan** dari aset resmi ATTACK (`docs/referensi/LOGO & VEKTOR`, tidak di-commit)
oleh skrip:

```bash
node scripts/build-brand-assets.mjs
```

Jangan mengedit file di sini secara manual. Bila Brand Guardian mengirim revisi logo, ganti file sumber
lalu jalankan ulang skrip (dimensi untuk komponen ikut diperbarui di `src/lib/brand-assets.generated.ts`).

| File | Isi |
|---|---|
| `logo-{horizontal,stacked,symbol}-on-dark[@2x].png` | Logo warna untuk latar navy/gelap (dipakai situs) |
| `logo-{horizontal,stacked,symbol}-on-light[@2x].png` | Logo warna untuk latar terang |
| `kv-arrow-{768,1536}.webp` | Key visual panah merah-emas resmi |
| `download/*.png` | PNG transparan 2000px untuk media kit (warna & monokrom) + `*-preview.png` |

Favicon & app icon (`src/app/icon.png`, `src/app/apple-icon.png`) juga dihasilkan skrip yang sama.

Catatan dari file sumber: nama "terang/gelap" tidak konsisten antar file — pemetaan di skrip berdasarkan
isi gambar. File logogram untuk latar terang memiliki titik kecil di sisi kanan (dari file asli; tidak diubah).
