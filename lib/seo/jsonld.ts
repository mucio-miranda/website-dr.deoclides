const BASE_URL = "https://drdeoclides.com.br";
const WHATSAPP_NUMBER = "5581984815063";
const INSTAGRAM_URL = "https://www.instagram.com/drdeoclides/";
const YOUTUBE_URL = "https://www.youtube.com/channel/UCBRGfYOmo7-K9SE1-di3jyg";
const CONVENIOS = [
  "Assefaz Saúde", "BC Saúde", "CAMPE", "Camed Saúde", "Capesaúde",
  "Compesa Saúde", "Fachesf", "Fisco Saúde", "Mediservice", "Postal Saúde",
  "Saúde Caixa", "Saúde Petrobras", "Unafisco Saúde",
];

export function physicianJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${BASE_URL}/#physician`,
    name: "Dr. Deoclides",
    alternateName: ["Deoclides Lima Bezerra Júnior", "Dr. Deoclides Junior"],
    image: `${BASE_URL}/images/s2-img.png`,
    identifier: [
      { "@type": "PropertyValue", name: "CRM", value: "PE 17015" },
      { "@type": "PropertyValue", name: "RQE", value: "1548" },
    ],
    medicalSpecialty: [
      "https://schema.org/Surgical",
      "https://schema.org/Neurologic",
    ],
    description:
      "Neurocirurgião especialista em coluna vertebral em Recife (PE), com 14 anos de experiência, fellowship na UCL (Londres), treinamento na Alemanha e preceptoria de neurocirurgia no Hospital da Restauração. Trata escoliose, hérnia de disco, estenose do canal e casos complexos da coluna.",
    knowsAbout: [
      "Escoliose",
      "Hérnia de disco",
      "Estenose do canal vertebral",
      "Cirurgia de coluna",
      "Dor crônica na coluna",
      "Neurocirurgia",
    ],
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "Fellowship", recognizedBy: { "@type": "CollegeOrUniversity", name: "University College London (UCL)" } },
    ],
    areaServed: { "@type": "City", name: "Recife" },
    isAcceptingNewPatients: true,
    paymentAccepted: "Particular e planos de saúde",
    healthPlanNetworkId: CONVENIOS.join(", "),
    url: BASE_URL,
    telephone: `+${WHATSAPP_NUMBER}`,
    sameAs: [
      "https://www.doctoralia.com.br/deoclides-lima-bezerra-junior/neurocirurgiao/recife",
      INSTAGRAM_URL,
      YOUTUBE_URL,
    ],
    worksFor: [
      {
        "@type": "Hospital",
        name: "Hospital Memorial São José",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Recife",
          addressRegion: "PE",
          addressCountry: "BR",
        },
      },
      {
        "@type": "Hospital",
        name: "Hospital Esperança",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Recife",
          addressRegion: "PE",
          addressCountry: "BR",
        },
      },
    ],
  };
}

export function medicalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${BASE_URL}/#consultorio`,
    name: "Dr. Deoclides — Neurocirurgião",
    url: BASE_URL,
    medicalSpecialty: [
      "https://schema.org/Surgical",
      "https://schema.org/Neurologic",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Av. República do Líbano, 251, Pina, Torre 4, sala 2202",
      addressLocality: "Recife",
      addressRegion: "PE",
      addressCountry: "BR",
      description: "RioMar Trade Center — Esmere Cowork",
    },
    physician: { "@id": `${BASE_URL}/#physician` },
    telephone: `+${WHATSAPP_NUMBER}`,
    priceRange: "Particular e planos de saúde",
  };
}
