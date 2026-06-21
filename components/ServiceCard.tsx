import type { ServiceItem } from "@/lib/site-config";

type ServiceCardProps = {
  service: ServiceItem;
  index: number;
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-[6px] border border-slate-300/70 bg-white p-8 transition-all duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)] hover:-translate-y-1.5 hover:border-slate-500/50 hover:shadow-[0_28px_50px_-30px_rgba(58,68,76,0.55)]">
      <span className="font-serif text-sm italic text-slate-500">
        {String(index + 1).padStart(2, "0")}
      </span>

      <h3 className="mt-3 font-serif text-2xl font-medium leading-snug tracking-tight text-slate-900">
        {service.title}
      </h3>

      {/* hairline que cresce no hover */}
      <span className="mt-4 mb-4 block h-px w-8 bg-slate-300 transition-all duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:w-16 group-hover:bg-slate-500" />

      <p className="font-sans text-sm font-light leading-relaxed text-slate-700 text-pretty">
        {service.description}
      </p>
    </article>
  );
}
