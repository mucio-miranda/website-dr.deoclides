export type HeroSlide = {
  src: string;
  alt: string;
  /** Legenda curta exibida sobre a foto. */
  caption: string;
  /** Ponto de foco da foto (CSS object-position). */
  position?: string;
};

const SANITY_CDN = "https://cdn.sanity.io/images/q8hp8cop/production";

/**
 * Fotos do carrossel do topo da página inicial, alternando consultório e
 * centro cirúrgico. As fotos novas estão no CDN do Sanity (fonte: pasta
 * Marketing do Google Drive do Dr. Deoclides, dez/2026).
 * Em fotos de cirurgia, o paciente não pode ser identificado (Res. CFM 2.336/2023).
 */
export const heroSlides: HeroSlide[] = [
  {
    src: `${SANITY_CDN}/a51904c22969b742694010273739f6593d8c51be-1200x1600.jpg`,
    alt: "Dr. Deoclides, neurocirurgião de coluna, em seu consultório em Recife",
    caption: "No consultório",
    position: "50% 25%",
  },
  {
    src: `${SANITY_CDN}/d230d5357dc9d16097db01224a30d0d37c4403e7-1200x1600.jpg`,
    alt: "Dr. Deoclides no centro cirúrgico durante uma cirurgia de coluna",
    caption: "No centro cirúrgico",
    position: "50% 30%",
  },
  {
    src: `${SANITY_CDN}/26ee4b255810e73fdd6914e0bb14aa666517cbdc-1200x1620.jpg`,
    alt: "Dr. Deoclides explicando a anatomia da coluna com um modelo da coluna vertebral",
    caption: "Explicação clara de cada etapa",
  },
  {
    src: `${SANITY_CDN}/a59589c3dff5f90fce082a9a16ccb3a990e9d648-1200x1600.jpg`,
    alt: "Dr. Deoclides operando a coluna com instrumentação cirúrgica",
    caption: "Cirurgia de coluna",
    position: "50% 30%",
  },
  {
    src: "/images/s4-img.png",
    alt: "Dr. Deoclides em consulta com paciente",
    caption: "Consulta e avaliação detalhada",
  },
  {
    src: `${SANITY_CDN}/a3004ba5bf5703abaf2179843f02fb695a2202dc-1200x1600.jpg`,
    alt: "Dr. Deoclides concentrado durante procedimento no centro cirúrgico",
    caption: "Planejamento e precisão",
    position: "50% 30%",
  },
];
