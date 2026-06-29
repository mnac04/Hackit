import { reviews } from "@/lib/data";
import RevealWrapper from "@/components/ui/RevealWrapper";

function Stars({ rating }: { rating: number }) {
  return (
    <span
      className="tracking-[2px] text-[15px]"
      style={{ color: "var(--gold)" }}
      aria-label={`${rating} estrelas de 5`}
    >
      {"★".repeat(rating)}{"☆".repeat(5 - rating)}
    </span>
  );
}

export default function Reviews() {
  return (
    <section
      id="reviews"
      className="mx-auto w-full max-w-[1180px] px-5"
      style={{ paddingBottom: "clamp(40px,6vw,70px)" }}
      aria-label="Avaliações de clientes"
    >
      {/* Score bar */}
      <RevealWrapper className="mb-8 flex flex-wrap items-center gap-8">
        <div>
          <p
            className="font-display font-extrabold leading-none tracking-tight"
            style={{ fontSize: "clamp(34px,5vw,52px)", letterSpacing: "-.02em" }}
          >
            4,8
          </p>
          <Stars rating={5} />
        </div>

        <div className="max-w-[36ch]">
          <p
            className="mb-1 font-display font-bold text-[18px]"
          >
            O que dizem os clientes.
          </p>
          <p
            className="text-[15px]"
            style={{ color: "var(--muted)" }}
          >
            A prova social converte tráfego. Estas são avaliações reais — liga ao Shopify para mostrar as tuas.
          </p>
        </div>
      </RevealWrapper>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, i) => (
          <RevealWrapper key={review.id} delay={i * 80}>
            <article
              className="glass flex flex-col gap-5 rounded-[18px] px-7 py-7"
            >
              <Stars rating={review.rating} />

              <blockquote>
                <p
                  className="text-[15px] leading-relaxed"
                  style={{ color: "var(--ink)" }}
                >
                  &ldquo;{review.body}&rdquo;
                </p>
              </blockquote>

              <footer className="mt-auto flex items-center gap-3" style={{ paddingTop: "4px" }}>
                <div
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border font-display text-[15px] font-bold"
                  style={{
                    background: "var(--gold-soft)",
                    borderColor: "var(--edge)",
                    color: "var(--gold)",
                  }}
                  aria-hidden
                >
                  {review.author[0]}
                </div>
                <div>
                  <p className="text-[14px] font-medium">{review.author}</p>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[.1em]"
                    style={{ color: "var(--muted)" }}
                  >
                    {review.productTitle}
                    {review.verified && " · Compra verificada"}
                  </p>
                </div>
              </footer>
            </article>
          </RevealWrapper>
        ))}
      </div>
    </section>
  );
}
