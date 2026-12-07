export type HeroSlide = {
  src: string;
  alt: string;
  /** Legenda curta exibida sobre a foto. */
  caption: string;
  /** Ponto de foco da foto (CSS object-position). */
  position?: string;
};

/**
 * Fotos do carrossel do topo da página inicial.
 *
 * Para incluir fotos em cirurgia: salve os arquivos em public/images/hero/
 * (JPG, de preferência 1200x1500 px, retrato) e descomente as linhas abaixo.
 * Use fotos em que o paciente não possa ser identificado (Res. CFM 2.336/2023).
 */
export const heroSlides: HeroSlide[] = [
  {
    src: "/images/s2-img.png",
    alt: "Dr. Deoclides, neurocirurgião de coluna, em seu consultório em Recife",
    caption: "No consultório",
    position: "50% 30%",
  },
  {
    src: "/images/s5-img.png",
    alt: "Dr. Deoclides explicando a anatomia da coluna com um modelo da coluna vertebral",
    caption: "Explicação clara de cada etapa",
  },
  {
    src: "/images/s4-img.png",
    alt: "Dr. Deoclides em consulta com paciente",
    caption: "Consulta e avaliação detalhada",
  },
  // {
  //   src: "/images/hero/cirurgia-1.jpg",
  //   alt: "Dr. Deoclides no centro cirúrgico durante uma cirurgia de coluna",
  //   caption: "No centro cirúrgico",
  // },
  // {
  //   src: "/images/hero/cirurgia-2.jpg",
  //   alt: "Dr. Deoclides e equipe em cirurgia de coluna",
  //   caption: "Equipe cirúrgica",
  // },
  {
    src: "/images/hero-mobile.png",
    alt: "Dr. Deoclides, neurocirurgião especialista em coluna em Recife",
    caption: "Neurocirurgia de coluna em Recife",
    position: "50% 20%",
  },
];
