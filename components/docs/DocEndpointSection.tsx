import { EndpointBadge } from "./EndpointBadge";
import { CodeBlockWithCopy } from "./CodeBlockWithCopy";

export interface DocEndpointSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  method?: string;
  path?: string;
  description: string;
  code?: string;
  children?: React.ReactNode;
}

export function DocEndpointSection({
  id,
  title,
  subtitle,
  method,
  path,
  description,
  code,
  children,
}: DocEndpointSectionProps) {
  return (
    <section id={id} className="scroll-mt-24 mt-12">
      <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
        <h2 className="text-xl font-bold text-accent-from mb-4">{title}</h2>
        {subtitle && (
          <p className="text-white/90 text-sm mb-3">{subtitle}</p>
        )}
        {method != null && path != null && (
          <EndpointBadge method={method} path={path} />
        )}
        <p className="text-white/70 text-sm mb-3 max-w-2xl">{description}</p>
        {code != null && <CodeBlockWithCopy code={code} />}
        {children}
      </div>
    </section>
  );
}
