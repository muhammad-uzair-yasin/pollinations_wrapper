import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`}>
      <span
        className="h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shrink-0"
        style={{ background: "linear-gradient(135deg, #5C6DFF 0%, #9B70FF 100%)" }}
      >
        O
      </span>
      <span className="font-semibold text-white text-lg">OmniGenAI</span>
    </Link>
  );
}
