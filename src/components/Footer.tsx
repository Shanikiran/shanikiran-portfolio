import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#070709] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="font-mono text-xs text-zinc-500">
          © {new Date().getFullYear()} {portfolio.profile.name} · Built with
          Next.js &amp; Tailwind CSS
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-white/[0.16] hover:text-zinc-100"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
