"use client";

import RevealWrapper from "@/components/ui/RevealWrapper";
import Tooltip from "@/components/ui/Tooltip";

const PILLARS = [
  {
    label: "Pagamento seguro",
    body: "Checkout protegido — cartão, MB WAY e mais, processado pela Shopify.",
    tooltip: "Cartão, MB WAY, PayPal — todos os métodos habituais, com encriptação SSL.",
  },
  {
    label: "Envio com seguimento",
    body: "Acompanhas a tua encomenda do clique à porta de casa.",
    tooltip: "Recebes um email com o número de tracking mal o teu pedido saia.",
  },
  {
    label: "Apoio rápido",
    body: "Dúvidas? Resposta no mesmo dia por email e Instagram.",
    tooltip: "Contacta-nos via DM no Instagram ou em apoio@hackit.pt",
  },
];

export default function Trust() {
  return (
    <section
      className="mx-auto w-full max-w-[1180px] px-5"
      style={{ paddingBottom: "clamp(40px,6vw,70px)" }}
      aria-label="Confiança e garantias"
    >
      <RevealWrapper>
        <div className="glass grid gap-8 rounded-3xl sm:grid-cols-3"
          style={{ padding: "clamp(36px,5vw,52px)" }}
        >
          {PILLARS.map((p, i) => (
            <div key={p.label} className="flex flex-col gap-3">
              <span
                className="font-mono text-[12px] uppercase tracking-[.14em]"
                style={{ color: "var(--gold)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <Tooltip content={p.tooltip} side="top">
                <h3 className="font-display text-[18px] font-bold w-fit cursor-default border-b border-dashed border-[rgba(255,255,255,.18)]">
                  {p.label}
                </h3>
              </Tooltip>
              <p className="text-[14px]" style={{ color: "var(--muted)" }}>{p.body}</p>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </section>
  );
}
