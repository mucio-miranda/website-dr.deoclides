import Image from "next/image";
import HeroSlider from "@/components/sections/HeroSlider";
import { whatsappUrl } from "@/lib/constants";
import { heroSlides } from "@/lib/hero-slides";

const proofPoints = [
  { value: "14 anos", label: "de experiência" },
  { value: "UCL", label: "fellowship em Londres" },
  { value: "13", label: "planos de saúde" },
];

export default function Hero() {
  return (
    <section className="relative -mt-24 overflow-hidden bg-[#04192D] pt-28 pb-14 lg:min-h-screen lg:pt-36 lg:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(194,160,91,0.18),transparent_55%)]"
      />

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <div className="border-gold/40 bg-gold/10 text-ivory mb-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border px-4 py-1.5 font-sans text-[12px] tracking-wide uppercase lg:justify-start lg:text-sm">
            <span>Neurocirurgião</span>
            <span className="bg-ivory/40 size-1 rounded-full" aria-hidden />
            <span>Especialista em coluna</span>
            <span className="bg-ivory/40 size-1 rounded-full" aria-hidden />
            <span>Recife</span>
          </div>

          <h1 className="text-ivory font-poppins text-[32px] leading-tight font-normal sm:text-[40px] lg:text-[48px]">
            Neurocirurgião de coluna em Recife:{" "}
            <span className="text-gold-soft">
              escoliose, hérnia de disco e casos complexos.
            </span>
          </h1>

          <p className="text-ivory/80 mx-auto mt-6 max-w-xl font-sans text-lg leading-relaxed lg:mx-0">
            Por trás de cada coluna existe uma história única. Avaliação
            criteriosa, explicação clara do seu caso e indicação de cirurgia só
            quando ela é, de fato, o melhor caminho.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href={whatsappUrl(
                "Olá! Vim pelo site e gostaria de agendar uma consulta com o Dr. Deoclides.",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-navy-deep hover:bg-gold-soft inline-flex items-center gap-3 rounded-xl px-6 py-4 font-sans text-base font-semibold whitespace-nowrap transition-colors"
            >
              <Image
                src="/zap.svg"
                alt=""
                width={24}
                height={24}
                className="size-6 brightness-0"
              />
              Agendar consulta
            </a>
            <a
              href="#convenios"
              className="text-ivory border-ivory/30 hover:border-ivory/60 inline-flex items-center rounded-xl border px-6 py-4 font-sans text-base font-medium whitespace-nowrap transition-colors"
            >
              Ver planos atendidos
            </a>
          </div>

          <dl className="border-ivory/15 mt-10 grid grid-cols-3 gap-4 border-t pt-8">
            {proofPoints.map(({ value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-ivory font-poppins text-2xl font-medium sm:text-3xl">
                  {value}
                </dd>
                <dd className="text-ivory/60 mt-1 font-sans text-xs sm:text-sm">
                  {label}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-ivory/40 mt-6 font-sans text-xs">
            Dr. Deoclides Lima Bezerra Júnior · CRM-PE 17015 · RQE 1548
          </p>
        </div>

        <div className="order-1 mx-auto w-full max-w-[420px] lg:order-2 lg:max-w-[520px]">
          <HeroSlider slides={heroSlides} />
        </div>
      </div>
    </section>
  );
}
