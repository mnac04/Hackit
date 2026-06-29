"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  const specRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const spec = specRef.current;
    if (!card || !spec) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFinePinter = window.matchMedia("(pointer:fine)").matches;
    if (prefersReduced || !hasFinePinter) return;

    function onMove(e: PointerEvent) {
      const r = card!.getBoundingClientRect();
      spec!.style.left = `${e.clientX - r.left}px`;
      spec!.style.top = `${e.clientY - r.top}px`;
      spec!.style.opacity = "1";
    }
    function onLeave() {
      spec!.style.opacity = "0";
    }

    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section
      className="mx-auto w-full max-w-[1180px] px-5"
      style={{ paddingTop: "clamp(34px, 6vw, 64px)", paddingBottom: "clamp(30px, 5vw, 52px)" }}
      aria-label="Início"
    >
      <div
        ref={cardRef}
        className="glass relative overflow-hidden rounded-[28px]"
        style={{ padding: "clamp(36px, 5vw, 60px)" }}
      >
        {/* Specular highlight — follows pointer */}
        <div
          ref={specRef}
          aria-hidden
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-300"
          style={{
            width: 520,
            height: 520,
            background: "radial-gradient(circle, rgba(255,255,255,.10), transparent 60%)",
          }}
        />

        <div
          className="relative z-10 grid items-center gap-[clamp(26px,4vw,48px)]"
          style={{ gridTemplateColumns: "1.1fr .9fr" }}
        >
          {/* Copy */}
          <div>
            <p
              className="rise font-mono text-[12px] uppercase tracking-[.14em] mb-5"
              style={{ color: "var(--gold)", animationDelay: ".15s" }}
            >
              Curadoria viral
            </p>

            <h1
              className="rise font-display font-extrabold leading-none tracking-tight mb-[22px]"
              style={{
                fontSize: "clamp(38px, 6.4vw, 66px)",
                letterSpacing: "-.028em",
                animationDelay: ".25s",
                textWrap: "balance",
              }}
            >
              Um <span className="hl">hack</span> para cada chatice do dia.
            </h1>

            <p
              className="rise mb-8 max-w-[32ch]"
              style={{
                fontSize: "clamp(16px, 1.5vw, 18px)",
                color: "var(--muted)",
                animationDelay: ".4s",
              }}
            >
              Produtos que resolvem os pequenos problemas do dia a dia — em casa, no treino, na cozinha e com os teus animais. Escolhidos a dedo.
            </p>

            <div
              className="rise flex flex-wrap gap-3"
              style={{ animationDelay: ".5s" }}
            >
              <a
                href="#virais"
                className="btn-gold inline-block rounded-full px-6 py-3.5 text-[15px] font-semibold transition-[box-shadow,transform] duration-200 active:scale-[.97]"
                style={{
                  background: "var(--gold)",
                  color: "#221a06",
                  border: "1px solid var(--gold)",
                  boxShadow: "0 10px 30px -12px rgba(231,194,119,.6)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 14px 36px -10px rgba(231,194,119,.8)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow =
                    "0 10px 30px -12px rgba(231,194,119,.6)")
                }
              >
                Ver os mais virais
              </a>

              <a
                href="#categorias"
                className="inline-block rounded-full px-6 py-3.5 text-[15px] font-semibold transition-[border-color,transform] duration-200 active:scale-[.97]"
                style={{
                  background: "var(--glass-2)",
                  color: "var(--ink)",
                  border: "1px solid var(--edge)",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "var(--edge-hi)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "var(--edge)")
                }
              >
                Explorar categorias
              </a>
            </div>
          </div>

          {/* Collage */}
          <HeroCollage />
        </div>
      </div>
    </section>
  );
}

function HeroCollage() {
  const frames = [
    {
      src: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/648f618e90cba5593f8fc1e9.jpg?v=1782701720",
      alt: "Fonte de água para gatos",
      label: "Pets",
      span: true,
      priority: true,
    },
    {
      src: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/d3b5896b6c28919e44b7f89534ab3ea0.jpg?v=1782701749",
      alt: "Mini pistola de massagem",
      label: "Fitness",
      span: false,
    },
    {
      src: "https://cdn.shopify.com/s/files/1/0979/6147/6429/files/AceologyIceGlobeFacialMassager-02_1024x1024_fc8ecdaa-583c-4e1c-9311-5d6141741132.jpg?v=1782701843",
      alt: "Globos de gelo para rosto",
      label: "Beleza",
      span: false,
    },
  ];

  return (
    <div
      className="rise hidden md:grid gap-3.5"
      style={{
        gridTemplateColumns: "1fr 1fr",
        animationDelay: ".45s",
      }}
    >
      {frames.map((f) => (
        <div
          key={f.label}
          className="glass relative rounded-[18px] p-2.5"
          style={f.span ? { gridRow: "span 2" } : {}}
        >
          <div
            className="relative overflow-hidden rounded-xl bg-[var(--tile)]"
            style={f.span ? { height: "100%" } : { aspectRatio: "1" }}
          >
            <Image
              src={f.src}
              alt={f.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1180px) 25vw, 280px"
              priority={"priority" in f ? f.priority : false}
            />
          </div>
          <span
            className="absolute bottom-4 left-4 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[.12em]"
            style={{
              background: "rgba(13,14,17,.55)",
              backdropFilter: "blur(6px)",
              borderColor: "var(--edge)",
            }}
          >
            {f.label}
          </span>
        </div>
      ))}
    </div>
  );
}
