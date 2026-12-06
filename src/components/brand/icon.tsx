import {
  ArrowUpRight,
  Atom,
  BookOpen,
  Brain,
  CirclePlay,
  FileText,
  GraduationCap,
  Heart,
  Mail,
  Megaphone,
  Mic,
  Scale,
  Search,
  SearchCheck,
  Shield,
  ShieldCheck,
  Siren,
  Star,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Peta nama ikon (dipakai di src/data) → komponen lucide. Tambah di sini bila perlu ikon baru. */
const ICONS: Record<string, LucideIcon> = {
  "arrow-up-right": ArrowUpRight,
  atom: Atom,
  "book-open": BookOpen,
  brain: Brain,
  "play-circle": CirclePlay,
  "file-text": FileText,
  "graduation-cap": GraduationCap,
  heart: Heart,
  mail: Mail,
  megaphone: Megaphone,
  mic: Mic,
  scale: Scale,
  search: Search,
  "search-check": SearchCheck,
  shield: Shield,
  "shield-check": ShieldCheck,
  siren: Siren,
  star: Star,
  "user-check": UserCheck,
  users: Users,
};

/** Nama ikon yang tersedia untuk data (featureCards, program) — ditampilkan di /_styleguide */
export const ICON_NAMES = Object.keys(ICONS);

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICONS[name] ?? Shield;
  return <Cmp aria-hidden="true" strokeWidth={1.75} className={className} />;
}

/** Ikon garis di dalam lingkaran (pola deck Brand Identity) */
export function IconCircle({
  name,
  tone = "gold",
  className,
}: {
  name: string;
  tone?: "gold" | "red";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex size-12 shrink-0 items-center justify-center rounded-full border",
        tone === "gold" ? "border-gold/60 text-gold" : "border-red/70 text-red",
        className,
      )}
    >
      <Icon name={name} className="size-6" />
    </span>
  );
}
