import { ChevronDown, ExternalLink, ShieldCheck } from "lucide-react";
import { formatDate } from "@/lib/format";
import { FIVE_W_ONE_H } from "@/lib/report-draft";
import type { OfficialChannel } from "@/types";

/**
 * Komponen area /lapor — HANYA elemen native (details/summary), tanpa Radix & tanpa atribut
 * style inline, agar lolos CSP ketat berbasis nonce (ADR-010).
 */

export function OfficialChannelCard({ channel: c }: { channel: OfficialChannel }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-lg border border-neutral-200 p-5">
      <p className="text-xs font-semibold text-red uppercase">{c.channelName}</p>
      <h3 className="font-extrabold">{c.institution}</h3>
      <p className="flex-1 text-sm text-neutral-800">{c.scope}</p>
      {c.otherContacts?.length ? (
        <ul className="text-sm text-neutral-500">
          {c.otherContacts.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      ) : null}
      <a
        href={c.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-navy px-4 text-sm font-semibold text-white hover:bg-navy-700"
      >
        Buka situs resmi <ExternalLink aria-hidden="true" className="size-4" />
      </a>
      <p className="text-xs text-neutral-500">Tautan diverifikasi {formatDate(c.lastVerifiedAt)}</p>
    </article>
  );
}

const DECISIONS = [
  {
    when: "Dugaan suap, gratifikasi, penggelapan, atau penyalahgunaan wewenang yang merugikan negara",
    to: "KPK",
  },
  {
    when: "Pelayanan publik buruk atau pungutan liar saat mengurus layanan",
    to: "LAPOR! SP4N atau Ombudsman RI",
  },
  {
    when: "Penundaan berlarut, penyimpangan prosedur, atau permintaan imbalan oleh penyelenggara layanan",
    to: "Ombudsman RI",
  },
  { when: "Anda merasa terancam karena melapor atau menjadi saksi", to: "LPSK" },
];

export function DecisionTree() {
  return (
    <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200">
      {DECISIONS.map((d) => (
        <li
          key={d.when}
          className="grid gap-1 p-4 md:grid-cols-[1fr_auto] md:items-center md:gap-6"
        >
          <p className="text-neutral-800">{d.when}</p>
          <p className="font-bold text-red md:text-right">→ {d.to}</p>
        </li>
      ))}
    </ul>
  );
}

export function FiveWOneHGuide() {
  return (
    <div className="space-y-3">
      {FIVE_W_ONE_H.map((f) => (
        <details
          key={f.key}
          className="group rounded-lg border border-neutral-200 open:border-navy"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 font-bold">
            <span>
              {f.label} <span className="font-normal text-neutral-500">— {f.question}</span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="grid gap-3 border-t border-neutral-200 p-4 text-sm md:grid-cols-3">
            <div>
              <p className="font-semibold text-success">Contoh baik</p>
              <p className="text-neutral-800">{f.example}</p>
            </div>
            <div>
              <p className="font-semibold text-red">Kurang membantu</p>
              <p className="text-neutral-800">{f.badExample}</p>
            </div>
            <div>
              <p className="font-semibold">Bukti pendukung</p>
              <p className="text-neutral-800">{f.evidence}</p>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}

const TIPS: {
  group: string;
  items: { level: "Wajib" | "Disarankan"; title: string; body: string }[];
}[] = [
  {
    group: "Perangkat & jaringan",
    items: [
      {
        level: "Wajib",
        title: "Gunakan perangkat pribadi",
        body: "Jangan memakai komputer atau ponsel kantor — perangkat kantor dapat dipantau.",
      },
      {
        level: "Wajib",
        title: "Hindari jaringan kantor",
        body: "Gunakan jaringan pribadi, bukan Wi-Fi kantor atau instansi.",
      },
      {
        level: "Disarankan",
        title: "Gunakan mode privat atau Tor Browser",
        body: "Mode privat mencegah riwayat tersimpan di perangkat; Tor Browser menyamarkan asal koneksi.",
      },
    ],
  },
  {
    group: "Identitas & komunikasi",
    items: [
      {
        level: "Wajib",
        title: "Jangan pakai email kantor",
        body: "Buat email khusus tanpa nama asli bila Anda ingin menjaga identitas.",
      },
      {
        level: "Disarankan",
        title: "Batasi siapa yang tahu",
        body: "Jangan menceritakan rencana melapor kepada rekan kerja.",
      },
    ],
  },
  {
    group: "Dokumen & bukti",
    items: [
      {
        level: "Wajib",
        title: "Hapus metadata",
        body: "Foto menyimpan lokasi dan jenis perangkat; dokumen menyimpan nama penulis. Hapus informasi ini sebelum mengirim.",
      },
      {
        level: "Disarankan",
        title: "Waspadai penanda tersembunyi",
        body: "Tangkapan layar bisa memuat nama akun atau penanda. Periksa ulang sebelum dibagikan.",
      },
      {
        level: "Wajib",
        title: "Peroleh bukti secara sah",
        body: "Jangan mengambil bukti dengan cara yang melanggar hukum.",
      },
    ],
  },
  {
    group: "Setelah melapor",
    items: [
      {
        level: "Wajib",
        title: "Simpan nomor registrasi dengan aman",
        body: "Catat nomor laporan dari kanal resmi di tempat yang aman, bukan di perangkat kantor.",
      },
      {
        level: "Disarankan",
        title: "Bersihkan riwayat browser",
        body: "Terutama bila memakai perangkat bersama.",
      },
      {
        level: "Disarankan",
        title: "Kenali tombol Keluar Cepat",
        body: "Tombol di kiri atas (atau tekan Esc dua kali) langsung membawa Anda ke halaman lain.",
      },
    ],
  },
];

export function SecurityTips() {
  return (
    <div className="space-y-10">
      {TIPS.map((g) => (
        <section key={g.group} aria-label={g.group}>
          <h2 className="mb-4 text-xl font-extrabold uppercase">{g.group}</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {g.items.map((t) => (
              <li key={t.title} className="flex gap-3 rounded-lg border border-neutral-200 p-4">
                <ShieldCheck
                  aria-hidden="true"
                  className={
                    t.level === "Wajib"
                      ? "size-5 shrink-0 text-red"
                      : "size-5 shrink-0 text-gold-600"
                  }
                />
                <div>
                  <p className="font-bold">
                    {t.title}{" "}
                    <span className="ml-1 rounded-full bg-neutral-50 px-2 py-0.5 text-xs font-semibold text-neutral-500">
                      {t.level}
                    </span>
                  </p>
                  <p className="text-sm text-neutral-800">{t.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
