import Image from "next/image";
import { Accordion } from "@/components/ui/Accordion";
import { WHATSAPP_URL } from "@/lib/constants";

export const faqItems = [
  {
    question: "Toda dor na coluna precisa de cirurgia?",
    answer:
      "Não. A maioria dos casos de dor na coluna é tratada sem cirurgia, com medicação, fisioterapia e mudanças na rotina. A cirurgia é indicada apenas quando há compressão importante dos nervos, perda de força ou dor que não melhora com o tratamento adequado.",
  },
  {
    question: "Quando procurar um especialista em escoliose?",
    answer:
      "Ao notar ombros ou quadris desalinhados, uma escápula mais saliente ou a coluna torta ao se curvar para a frente. Em crianças e adolescentes, a avaliação no período de crescimento é importante, porque é quando a curva pode progredir.",
  },
  {
    question: "Escoliose tem tratamento sem cirurgia?",
    answer:
      "Na maioria dos casos, sim. Curvas leves costumam ser apenas acompanhadas com exames periódicos, e algumas curvas em crescimento são tratadas com colete. A cirurgia fica reservada para curvas maiores ou que continuam progredindo.",
  },
  {
    question: "Tenho medo de fazer cirurgia na coluna. É seguro?",
    answer:
      "É natural ter receio. Por isso cada caso é avaliado com profundidade e a cirurgia só é indicada quando realmente necessária, com planejamento detalhado e toda a tecnologia disponível para proteger os nervos e a medula. Na consulta, os riscos e benefícios do seu caso são explicados com clareza.",
  },
  {
    question: "Como é a recuperação?",
    answer:
      "Varia conforme o caso e o tipo de procedimento. Na avaliação, você recebe uma explicação clara sobre o que esperar em cada etapa.",
  },
  {
    question: "O Dr. Deoclides atende por plano de saúde?",
    answer:
      "Sim. Ele atende pelos planos Assefaz Saúde, BC Saúde, CAMPE, Camed Saúde, Capesaúde, Compesa Saúde, Fachesf, Fisco Saúde, Mediservice, Postal Saúde, Saúde Caixa, Saúde Petrobras e Unafisco Saúde (via COPECIR), além do atendimento particular. A equipe confirma a cobertura pelo WhatsApp antes da consulta.",
  },
  {
    question: "Onde são feitas as consultas e cirurgias?",
    answer:
      "Consultas em Recife, na Esmere (RioMar Trade Center, Av. República do Líbano, 251, Pina, Torre 4, sala 2202) e na Clínica Neuron (Rua das Fronteiras, 127, 8º andar, Boa Vista). As cirurgias são realizadas no Hospital Memorial São José e no Hospital Esperança.",
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export default function Faq() {
  return (
    <section id="faq" className="bg-surface scroll-mt-24 py-8 lg:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
      />
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="border-line grid grid-cols-1 gap-10 rounded-2xl border bg-white px-6 py-8 text-center sm:p-12 lg:grid-cols-[35fr_65fr] lg:p-20 lg:text-left">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="text-navy font-sans text-sm font-semibold tracking-wide">
              FAQ
            </p>

            <h2 className="text-ink font-poppins mt-4 text-[28px] leading-tight font-medium">
              As perguntas mais frequentes no consultório
            </h2>
          </div>

          <Accordion
            items={faqItems}
            className="lg:col-start-2 lg:row-span-2 lg:row-start-1"
          />

          <div className="lg:col-start-1 lg:row-start-2">
            <p className="text-slate font-sans leading-relaxed">
              Não encontrou a resposta? Nossa equipe está pronta para esclarecer
              suas dúvidas.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gold/30 text-ivory mt-6 inline-flex w-fit items-center gap-3 rounded-xl border bg-[#032c58] p-5 font-sans text-base font-medium whitespace-nowrap backdrop-blur-md transition-colors hover:bg-[#032c58]/90"
            >
              <Image
                src="/zap.svg"
                alt=""
                width={24}
                height={24}
                className="size-6"
              />
              Envie uma mensagem
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
