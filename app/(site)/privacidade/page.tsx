import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Política de Privacidade e Cookies | Dr. Deoclides" },
  description:
    "Como o site do Dr. Deoclides usa cookies e trata dados pessoais, de acordo com a LGPD.",
  alternates: { canonical: "/privacidade" },
  robots: { index: false, follow: true },
};

export default function PrivacidadePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-16 font-sans text-ink">
      <h1 className="text-navy font-serif text-3xl md:text-4xl">
        Política de Privacidade e Cookies
      </h1>
      <p className="text-slate mt-2 text-sm">Atualizada em dezembro de 2026</p>

      <div className="mt-10 space-y-8 text-base leading-relaxed">
        <section>
          <h2 className="text-navy font-serif text-xl">Quem somos</h2>
          <p className="mt-2">
            Este site é do Dr. Deoclides Junior, neurocirurgião de coluna em
            Recife (CRM-PE 17015 | RQE 1548). Ele é o responsável pelos dados
            pessoais tratados por aqui, conforme a Lei Geral de Proteção de
            Dados (Lei 13.709/2018).
          </p>
        </section>

        <section>
          <h2 className="text-navy font-serif text-xl">Quais dados coletamos</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Dados que você envia pelo formulário de contato, como nome,
              telefone, e-mail e mensagem, usados apenas para responder ao seu
              contato.
            </li>
            <li>
              Dados de navegação coletados por cookies, somente se você
              aceitar, como páginas visitadas, tipo de aparelho e cliques nos
              botões de WhatsApp e telefone.
            </li>
          </ul>
          <p className="mt-2">
            Não pedimos nem guardamos informações sobre a sua saúde neste site.
            Conversas sobre sintomas e exames acontecem no atendimento.
          </p>
        </section>

        <section>
          <h2 className="text-navy font-serif text-xl">Cookies que usamos</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              <strong>Google Analytics:</strong> mede quantas pessoas visitam o
              site e quais conteúdos são mais lidos.
            </li>
            <li>
              <strong>Google Ads e Meta (Facebook e Instagram):</strong> medem
              os resultados dos anúncios e permitem mostrar conteúdos do Dr.
              Deoclides a quem já visitou o site.
            </li>
          </ul>
          <p className="mt-2">
            Esses cookies só são ativados depois que você clica em
            &quot;Aceitar e continuar&quot;. Se recusar, o site funciona
            normalmente, sem eles.
          </p>
        </section>

        <section>
          <h2 className="text-navy font-serif text-xl">
            Como mudar a sua escolha
          </h2>
          <p className="mt-2">
            Você pode apagar os cookies e os dados do site nas configurações
            do seu navegador. Na próxima visita, o aviso aparece de novo para
            você escolher.
          </p>
        </section>

        <section>
          <h2 className="text-navy font-serif text-xl">Seus direitos</h2>
          <p className="mt-2">
            Você pode pedir acesso, correção ou exclusão dos seus dados, e
            tirar dúvidas sobre esta política, pelo WhatsApp{" "}
            <a
              href="https://wa.me/5581984815063"
              className="text-navy underline underline-offset-2"
            >
              (81) 98481-5063
            </a>{" "}
            ou pelo telefone (81) 3221-0605.
          </p>
        </section>
      </div>
    </main>
  );
}
