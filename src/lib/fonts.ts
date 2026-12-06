import { Inter, JetBrains_Mono, Montserrat, Plus_Jakarta_Sans } from "next/font/google";

/**
 * Font SEMENTARA — Brand Identity tidak menyebut nama font (dokumen 00 §10, 04 §3).
 * Ganti di file ini saja begitu font resmi dikonfirmasi (gunakan next/font/local bila font berlisensi).
 * next/font meng-host font sendiri saat build → tidak ada request ke Google saat runtime.
 */
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const fontVariables = [montserrat, jakarta, inter, jetbrains]
  .map((f) => f.variable)
  .join(" ");
