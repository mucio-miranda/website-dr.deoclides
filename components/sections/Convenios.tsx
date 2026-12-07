import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { CONVENIOS, whatsappUrl } from "@/lib/constants";

const benefits = [
  {
    title: "O mesmo cuidado do particular",
    text: "Consulta sem pressa, análise dos seus exames e um plano de tratamento explicado com clareza, qualquer que seja a forma de atendimento.",
  },
  {
    title: "Da consulta à cirurgia pelo plano",
    text: "Quando a cirurgia é indicada, a equipe orienta sobre a solicitação ao seu plano e os próximos passos.",
  },
  {
    title: "Equipe que ajuda com a autorização",
    text: "Envie o nome do seu plano pelo WhatsApp e a equipe confirma a cobertura antes da consulta.",
  },
];

export default function Convenios() {
  return (
    <section id="convenios" className="bg-surface scroll-mt-24 py-8 lg:py-14">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:px-8">
        <div className="relative hidden aspect-[556/592] overflow-hidden rounded-2xl lg:block">
          <Image
            src="/images/s4-img.png"
            alt="Dr. Deoclides em consulta com paciente em Recife"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/90 p-5 backdrop-blur-md">
            <p className="text-navy font-poppins text-3xl font-medium">13</p>
            <p className="text-slate font-sans text-sm">
              planos de saúde atendidos, além do atendimento particular
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-start">
          <Eyebrow className="!text-ink mx-auto lg:mx-0">Planos de saúde</Eyebrow>

          <h2 className="text-ink font-poppins mt-6 text-center text-[28px] leading-tight font-medium lg:text-left">
            Neurocirurgião de coluna pelo seu plano de saúde em Recife
          </h2>

          <p className="text-slate mt-4 text-center font-sans text-lg leading-relaxed lg:text-left">
            Ter acesso a um especialista em coluna pelo plano faz diferença no
            tratamento. O Dr. Deoclides atende pelos planos abaixo, muitos deles
            de autogestão de servidores e empresas de Pernambuco.
          </p>

          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CONVENIOS.map((name) => (
              <li
                key={name}
                className="border-line flex items-center gap-2 rounded-xl border bg-white px-4 py-3"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#c2a05b"
                  className="shrink-0"
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-navy font-sans text-sm font-medium">
                  {name}
                  {name === "Unafisco Saúde" && (
                    <span className="text-slate block text-xs font-normal">via COPECIR</span>
                  )}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {benefits.map(({ title, text }) => (
              <div key={title} className="border-gold/30 rounded-xl border p-4">
                <h3 className="text-navy font-sans text-sm font-semibold">{title}</h3>
                <p className="text-slate mt-1 font-sans text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-center">
            <a
              href={whatsappUrl(
                "Olá! Gostaria de confirmar se o Dr. Deoclides atende pelo meu plano de saúde. Meu plano é: ",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gold/30 text-ivory inline-flex w-fit items-center gap-3 rounded-xl border bg-[#032c58] px-6 py-4 font-sans text-base font-medium whitespace-nowrap transition-colors hover:bg-[#032c58]/90"
            >
              <Image src="/zap.svg" alt="" width={24} height={24} className="size-6" />
              Confirmar meu plano
            </a>
            <p className="text-slate text-center font-sans text-sm sm:text-left">
              Seu plano não está na lista? Fale com a equipe sobre o
              atendimento particular.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
