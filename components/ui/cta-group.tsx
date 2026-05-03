import { brand } from "@/lib/site-data";

type CtaGroupProps = {
  centered?: boolean;
};

export function CtaGroup({ centered = false }: CtaGroupProps) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row ${centered ? "justify-center" : ""}`}
    >
      <a className="cta-primary" href={brand.strategyCallLink}>
        Book Free Strategy Call
      </a>
      <a
        className="cta-secondary"
        href={brand.whatsappLink}
        target="_blank"
        rel="noreferrer"
      >
        WhatsApp Chat
      </a>
    </div>
  );
}
