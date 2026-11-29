import { Link } from "react-router-dom";
import { logoConfig } from "../../data";

export default function Brand({ className = "" }) {
  const LogoIcon = logoConfig.icon;

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 rounded-lg text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${className}`}
      aria-label="RSVP home"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-indigo-300 shadow-sm">
        <LogoIcon size={25} />
      </span>
      <span className="text-2xl font-bold tracking-tight">SoulVents</span>
    </Link>
  );
}
