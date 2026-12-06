import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { asset } from "@/lib/site";

/**
 * Renderer RichText (Markdown, fase 1). Raw HTML TIDAK dirender (default react-markdown) →
 * aman dari injeksi. Saat migrasi CMS, hanya komponen ini yang diganti (Portable Text/Lexical).
 */

export function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/** Daftar isi dari heading level-2 */
export function extractToc(markdown: string) {
  return [...markdown.matchAll(/^##\s+(.+)$/gm)].map((m) => ({
    text: m[1]!.trim(),
    id: slugifyHeading(m[1]!),
  }));
}

function textOf(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(textOf).join("");
  return "";
}

const components: Components = {
  h2: ({ children }) => (
    <h2
      id={slugifyHeading(textOf(children))}
      className="mt-10 scroll-mt-28 text-2xl font-extrabold text-navy"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => <h3 className="mt-8 text-xl font-bold text-navy">{children}</h3>,
  p: ({ children }) => <p className="mt-4 leading-[1.8]">{children}</p>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6">{children}</ol>,
  blockquote: ({ children }) => (
    <blockquote className="mt-6 border-l-4 border-red bg-neutral-50 px-5 py-3 font-semibold text-navy">
      {children}
    </blockquote>
  ),
  a: ({ href, children }) => {
    const external = href?.startsWith("http");
    return (
      <a
        href={href}
        className="font-semibold text-red underline underline-offset-2"
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  },
  // Hanya gambar lokal (/images/...) — CSP img-src 'self'
  img: ({ src, alt }) =>
    typeof src === "string" && src.startsWith("/") ? (
      // eslint-disable-next-line @next/next/no-img-element -- gambar konten lokal
      <img src={asset(src)} alt={alt ?? ""} className="mt-6 rounded-lg" loading="lazy" />
    ) : null,
  table: ({ children }) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-neutral-200 px-3 py-2 font-semibold">{children}</th>
  ),
  td: ({ children }) => <td className="border-b border-neutral-200 px-3 py-2">{children}</td>,
};

export function Markdown({ children, className }: { children: string; className?: string }) {
  return (
    <div className={cn("text-lg text-neutral-800", className)}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
